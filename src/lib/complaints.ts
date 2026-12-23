import { z } from "zod";

export const COMPLAINT_CATEGORIES = [
  "membership",
  "loan",
  "insurance",
  "scheme",
  "service",
  "other",
] as const;

export type ComplaintCategory = (typeof COMPLAINT_CATEGORIES)[number];
export type ComplaintField = "name" | "mobile" | "category" | "description";

const complaintSchema = z.object({
  name: z.string().trim().min(2).max(100),
  // Indian mobile number: 10 digits starting with 6, 7, 8 or 9.
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/),
  category: z.enum(COMPLAINT_CATEGORIES),
  description: z.string().trim().min(10).max(1000),
});

// Complaints saved before the mobile field existed have no mobile number.
const storedSchema = z.array(
  complaintSchema.extend({
    mobile: z.string().max(15).optional(),
    id: z.string().max(40),
    createdAt: z.string().max(40),
  }),
);

export type Complaint = z.infer<typeof storedSchema>[number];

export type ComplaintInput = {
  name: string;
  mobile: string;
  category: string;
  description: string;
};

export type ValidationResult =
  | { ok: true; data: z.infer<typeof complaintSchema> }
  | { ok: false; invalid: ComplaintField[] };

const FIELDS: readonly ComplaintField[] = ["name", "mobile", "category", "description"];

/** Checks the form: name 2–100 characters, 10-digit mobile, a known category, description 10–1000 characters. */
export function validateComplaint(input: ComplaintInput): ValidationResult {
  const result = complaintSchema.safeParse(input);
  if (result.success) return { ok: true, data: result.data };
  const failed = new Set(result.error.issues.map((issue) => issue.path[0]));
  return { ok: false, invalid: FIELDS.filter((field) => failed.has(field)) };
}

export const COMPLAINT_STAGES = ["received", "review", "resolved"] as const;
export type ComplaintStage = (typeof COMPLAINT_STAGES)[number];

/** Demo tracking: received at once, under review after 1 minute, resolved after 3 minutes. */
export function complaintStage(createdAt: string, now: number): ComplaintStage {
  const age = now - new Date(createdAt).getTime();
  if (!(age >= 60_000)) return "received";
  return age >= 180_000 ? "resolved" : "review";
}

const STORAGE_KEY = "sahkar-saathi-complaints";

export function loadComplaints(): Complaint[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = storedSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

export function saveComplaints(complaints: Complaint[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
}
