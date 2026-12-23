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
export type ComplaintField = "name" | "category" | "description";

export interface Complaint {
  id: string;
  name: string;
  category: ComplaintCategory;
  description: string;
  createdAt: string;
}

const complaintSchema = z.object({
  name: z.string().trim().min(2).max(100),
  category: z.enum(COMPLAINT_CATEGORIES),
  description: z.string().trim().min(10).max(1000),
});

const storedSchema = z.array(
  complaintSchema.extend({ id: z.string().max(40), createdAt: z.string().max(40) }),
);

export type ComplaintInput = { name: string; category: string; description: string };

export type ValidationResult =
  | { ok: true; data: z.infer<typeof complaintSchema> }
  | { ok: false; invalid: ComplaintField[] };

/** Checks the form: name 2–100 characters, a known category, description 10–1000 characters. */
export function validateComplaint(input: ComplaintInput): ValidationResult {
  const result = complaintSchema.safeParse(input);
  if (result.success) return { ok: true, data: result.data };
  const invalid = new Set<ComplaintField>();
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (field === "name" || field === "category" || field === "description") invalid.add(field);
  }
  return { ok: false, invalid: [...invalid] };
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
