import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Info, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { PageHeading } from "@/components/PageHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  COMPLAINT_CATEGORIES,
  loadComplaints,
  saveComplaints,
  validateComplaint,
} from "@/lib/complaints";
import type { Complaint, ComplaintField } from "@/lib/complaints";

export const Route = createFileRoute("/grievance")({
  head: () => ({
    meta: [
      { title: "Grievance Redressal | Sahkar Saathi" },
      {
        name: "description",
        content:
          "Record a demo complaint about your cooperative society, loan, insurance or a scheme.",
      },
      { property: "og:title", content: "Grievance Redressal | Sahkar Saathi" },
      {
        property: "og:description",
        content: "A simple complaint form in Gujarati, Hindi and English.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: GrievancePage,
});

function GrievancePage() {
  const { t } = useLanguage();
  const g = t.grievance;
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [invalid, setInvalid] = useState<ComplaintField[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    setComplaints(loadComplaints());
  }, []);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const result = validateComplaint({ name, category, description });
    if (!result.ok) {
      setInvalid(result.invalid);
      setSubmittedId(null);
      return;
    }
    const complaint: Complaint = {
      ...result.data,
      id: `SS-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
    };
    const next = [complaint, ...complaints];
    setComplaints(next);
    saveComplaints(next);
    setSubmittedId(complaint.id);
    setInvalid([]);
    setName("");
    setCategory("");
    setDescription("");
  }

  function clearAll() {
    setComplaints([]);
    saveComplaints([]);
    setSubmittedId(null);
  }

  const has = (field: ComplaintField) => invalid.includes(field);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <PageHeading title={g.title} intro={g.intro} />

      <p className="mb-4 flex gap-2 rounded-md border border-border bg-secondary p-3 text-sm text-secondary-foreground">
        <Info className="mt-0.5 size-4 shrink-0" />
        <span>{g.demoNote}</span>
      </p>

      {submittedId && (
        <div
          role="status"
          className="mb-4 flex gap-3 rounded-lg border border-primary bg-accent p-4 text-accent-foreground"
        >
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <p className="font-semibold">{g.successTitle}</p>
            <p className="text-sm">{g.success}</p>
            <p className="mt-1 text-sm">
              {g.reference}: <span className="font-mono font-semibold">{submittedId}</span>
            </p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-lg border border-border bg-card p-6"
      >
        <div className="space-y-1.5">
          <Label htmlFor="complaint-name">{g.name}</Label>
          <Input
            id="complaint-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={g.namePlaceholder}
            maxLength={100}
            autoComplete="name"
            aria-invalid={has("name")}
            aria-describedby={has("name") ? "complaint-name-error" : undefined}
            className="h-11 text-base"
          />
          {has("name") && (
            <p id="complaint-name-error" className="text-sm text-destructive">
              {g.errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="complaint-category">{g.category}</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger
              id="complaint-category"
              aria-invalid={has("category")}
              aria-describedby={has("category") ? "complaint-category-error" : undefined}
              className="h-11 text-base"
            >
              <SelectValue placeholder={g.categoryPlaceholder} />
            </SelectTrigger>
            <SelectContent>
              {COMPLAINT_CATEGORIES.map((option) => (
                <SelectItem key={option} value={option}>
                  {g.categories[option]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {has("category") && (
            <p id="complaint-category-error" className="text-sm text-destructive">
              {g.errors.category}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="complaint-description">{g.description}</Label>
          <Textarea
            id="complaint-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder={g.descriptionPlaceholder}
            maxLength={1000}
            rows={5}
            aria-invalid={has("description")}
            aria-describedby={has("description") ? "complaint-description-error" : undefined}
            className="text-base"
          />
          {has("description") && (
            <p id="complaint-description-error" className="text-sm text-destructive">
              {g.errors.description}
            </p>
          )}
        </div>

        <Button type="submit" className="h-11 px-6 text-base">
          {g.submit}
        </Button>
      </form>

      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold">
            {g.savedTitle} ({complaints.length})
          </h2>
          {complaints.length > 0 && (
            <Button variant="outline" size="sm" onClick={clearAll}>
              <Trash2 />
              {g.clearAll}
            </Button>
          )}
        </div>
        {complaints.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">{g.empty}</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {complaints.map((complaint) => (
              <li key={complaint.id} className="rounded-lg border border-border bg-card p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-semibold">{complaint.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">{complaint.id}</span>
                </div>
                <p className="mt-1 inline-block rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                  {g.categories[complaint.category]}
                </p>
                <p className="mt-2 whitespace-pre-wrap break-words text-sm text-muted-foreground">
                  {complaint.description}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
