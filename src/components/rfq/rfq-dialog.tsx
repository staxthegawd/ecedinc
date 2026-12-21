"use client";

import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileSpreadsheet,
  Loader2,
  Mail,
  Phone,
  Plus,
  RotateCcw,
  Send,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { useId, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { COMPANY_INFO } from "@/data/eced";
import { BulkImportPanel } from "./bulk-import-panel";
import {
  downloadRfqExcelCopy,
  type ParsedPartRow,
  type RfqConfirmationSnapshot,
  type RfqContactFields,
  type RfqLineItem,
} from "./rfq-utils";

export interface RfqDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lineItems: RfqLineItem[];
  notes: string;
  onNotesChange: (notes: string) => void;
  onAddLineItem: () => void;
  onUpdateLineItem: (
    id: string,
    field: "partNumber" | "description" | "quantity",
    value: string
  ) => void;
  onRemoveLineItem: (id: string) => void;
  onBulkImportParts: (parts: ParsedPartRow[]) => void;
  onResetQuote: () => void;
  prefillMessage: string | null;
  onDismissPrefillMessage: () => void;
}

interface ValidationErrors {
  fullName?: string;
  email?: string;
}

interface RfqApiSuccessResponse {
  ok: true;
  referenceId: string;
  deliveryMode: string;
  customerEmailSent: boolean;
  submittedAt: string;
}

interface RfqApiErrorResponse {
  ok: false;
  error?: string;
  fieldErrors?: ValidationErrors;
}

const INITIAL_CONTACT: Omit<RfqContactFields, "notes"> = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RfqDialog({
  open,
  onOpenChange,
  lineItems,
  notes,
  onNotesChange,
  onAddLineItem,
  onUpdateLineItem,
  onRemoveLineItem,
  onBulkImportParts,
  onResetQuote,
  prefillMessage,
  onDismissPrefillMessage,
}: RfqDialogProps) {
  const idPrefix = useId();
  const [activeTab, setActiveTab] = useState<"quote" | "bulk">("quote");
  const [contact, setContact] = useState(INITIAL_CONTACT);
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [statusAnnouncement, setStatusAnnouncement] = useState<string | null>(
    null
  );
  const [clearAnnouncement, setClearAnnouncement] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSnapshot, setSubmittedSnapshot] =
    useState<RfqConfirmationSnapshot | null>(null);
  const [copiedRefId, setCopiedRefId] = useState(false);

  const filledPartsCount = lineItems.filter(
    (item) => item.partNumber.trim() !== ""
  ).length;

  const hasFormContent =
    contact.fullName.trim() !== "" ||
    contact.companyName.trim() !== "" ||
    contact.email.trim() !== "" ||
    contact.phone.trim() !== "" ||
    notes.trim() !== "" ||
    honeypot.trim() !== "" ||
    lineItems.length > 1 ||
    lineItems.some(
      (item) =>
        item.partNumber.trim() !== "" ||
        item.description.trim() !== "" ||
        item.quantity.trim() !== ""
    ) ||
    Object.keys(fieldErrors).length > 0 ||
    submitError !== null;

  function validateForm(): ValidationErrors {
    const errors: ValidationErrors = {};
    if (!contact.fullName.trim()) {
      errors.fullName = "Please enter your full name.";
    }
    if (!contact.email.trim()) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(contact.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    return errors;
  }

  function handleContactChange(
    field: keyof typeof INITIAL_CONTACT,
    value: string
  ) {
    setContact((prev) => ({ ...prev, [field]: value }));
    if (field === "fullName" && fieldErrors.fullName) {
      setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
    }
    if (field === "email" && fieldErrors.email) {
      setFieldErrors((prev) => ({ ...prev, email: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
    if (clearAnnouncement) {
      setClearAnnouncement("");
    }
  }

  function handleClearForm() {
    setContact(INITIAL_CONTACT);
    setHoneypot("");
    setFieldErrors({});
    setSubmitError(null);
    setStatusAnnouncement(null);
    onResetQuote();
    onDismissPrefillMessage();
    setClearAnnouncement("Quote form cleared.");
  }

  function handleBulkImport(parts: ParsedPartRow[]) {
    onBulkImportParts(parts);
    setActiveTab("quote");
    setSubmitError(null);
    setStatusAnnouncement(
      `Imported ${parts.length} ${
        parts.length === 1 ? "part" : "parts"
      } into your quote request.`
    );
  }

  async function handleCopyReferenceId(refId: string) {
    try {
      await navigator.clipboard.writeText(refId);
      setCopiedRefId(true);
      window.setTimeout(() => setCopiedRefId(false), 2500);
    } catch {
      setCopiedRefId(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);
    setStatusAnnouncement(null);

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError("Please complete the required contact fields below.");
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    const cleanedParts: ParsedPartRow[] = lineItems
      .map((item) => ({
        partNumber: item.partNumber.trim(),
        description: item.description.trim(),
        quantity: item.quantity.trim(),
      }))
      .filter((item) => item.partNumber !== "");

    const requestBody = {
      name: contact.fullName.trim(),
      company: contact.companyName.trim(),
      email: contact.email.trim(),
      phone: contact.phone.trim(),
      notes: notes.trim(),
      parts: cleanedParts,
      website: honeypot,
    };

    try {
      const response = await fetch("/api/rfq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const data = (await response.json().catch(() => null)) as
        | RfqApiSuccessResponse
        | RfqApiErrorResponse
        | null;

      if (response.ok && data && data.ok) {
        setSubmittedSnapshot({
          referenceId: data.referenceId,
          submittedAt: data.submittedAt,
          name: requestBody.name,
          company: requestBody.company,
          email: requestBody.email,
          phone: requestBody.phone,
          notes: requestBody.notes,
          parts: cleanedParts,
          customerEmailSent: Boolean(data.customerEmailSent),
          deliveryMode: data.deliveryMode,
        });
        setContact(INITIAL_CONTACT);
        setHoneypot("");
        setCopiedRefId(false);
        onResetQuote();
        onDismissPrefillMessage();
        setActiveTab("quote");
      } else {
        if (data && !data.ok && data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          (data && !data.ok && data.error) ||
            `There was a problem submitting your quote request. Please try again or email ${COMPANY_INFO.email}.`
        );
      }
    } catch {
      setSubmitError(
        "Unable to reach the quote submission service. Please check your internet connection or call 570-992-1111."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleDialogOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      setActiveTab("quote");
      setFieldErrors({});
      setSubmitError(null);
      setStatusAnnouncement(null);
      setClearAnnouncement("");
      setCopiedRefId(false);
      if (submittedSnapshot) {
        setSubmittedSnapshot(null);
      }
    }
    onOpenChange(nextOpen);
  }

  function handleStartAnotherQuote() {
    setSubmittedSnapshot(null);
    setSubmitError(null);
    setFieldErrors({});
    setStatusAnnouncement(null);
    setCopiedRefId(false);
    setActiveTab("quote");
  }

  const previewParts = submittedSnapshot
    ? submittedSnapshot.parts.slice(0, 4)
    : [];
  const remainingPartsCount = submittedSnapshot
    ? Math.max(0, submittedSnapshot.parts.length - previewParts.length)
    : 0;

  return (
    <Dialog open={open} onOpenChange={handleDialogOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex max-w-4xl flex-col gap-0 overflow-hidden p-0"
      >
        {/* Authoritative Aerospace Modal Header */}
        <div className="relative shrink-0 border-b border-border bg-surface-navy px-6 py-5 text-surface-navy-foreground">
          <DialogClose
            aria-label="Close"
            className="absolute right-4 top-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-surface-navy-foreground/80 transition-colors hover:bg-surface-navy-foreground/15 hover:text-surface-navy-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky"
          >
            <X className="size-4" aria-hidden="true" />
            <span className="sr-only">Close</span>
          </DialogClose>
          <DialogHeader className="gap-2 pr-10">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="navy"
                className="border-accent-sky/40 bg-primary/40 font-mono text-xs text-surface-navy-foreground"
              >
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                AS9120B / ISO 9001:2015
              </Badge>
              <span className="font-mono text-xs text-surface-navy-foreground/75">
                {COMPANY_INFO.phone} · {COMPANY_INFO.email}
              </span>
            </div>
            <DialogTitle className="font-display text-2xl font-bold text-surface-navy-foreground">
              {submittedSnapshot
                ? "Quote Request Confirmed"
                : "Request a Quote"}
            </DialogTitle>
            <DialogDescription className="text-sm text-surface-navy-foreground/80">
              {submittedSnapshot
                ? "Your RFQ has been logged and transmitted to ECED Inc.'s Brodheadsville, PA sales team."
                : "Submit individual part numbers or bulk-import an Excel/CSV bill of materials for prompt military, aerospace, and commercial quoting."}
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Scrollable Modal Body */}
        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
          {submittedSnapshot ? (
            <div
              role="status"
              aria-live="polite"
              className="mx-auto max-w-2xl space-y-5 py-2"
            >
              {/* Branded Success Banner */}
              <div className="flex flex-col items-center rounded-xl border border-success/30 bg-surface-subtle p-6 text-center">
                <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-success/15 text-success">
                  <CheckCircle2 className="size-8" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Request Submitted Successfully!
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                  Thank you,{" "}
                  <span className="font-semibold text-foreground">
                    {submittedSnapshot.name}
                  </span>
                  . ECED Inc. has received your quote request and our aerospace
                  &amp; commercial sales team will review your parts and respond
                  promptly.
                </p>

                {/* Monospace Reference ID Pill + Copy Action */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3.5 py-2 shadow-xs">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Ref ID
                    </span>
                    <span className="font-mono text-sm font-bold text-primary">
                      {submittedSnapshot.referenceId}
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      void handleCopyReferenceId(submittedSnapshot.referenceId)
                    }
                    aria-label={`Copy reference ID ${submittedSnapshot.referenceId}`}
                  >
                    {copiedRefId ? (
                      <>
                        <Check
                          className="size-3.5 text-success"
                          aria-hidden="true"
                        />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" aria-hidden="true" />
                        Copy Ref ID
                      </>
                    )}
                  </Button>
                </div>

                {submittedSnapshot.customerEmailSent ? (
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-success">
                    <Mail className="size-3.5" aria-hidden="true" />
                    Confirmation receipt sent to {submittedSnapshot.email}
                  </p>
                ) : (
                  <p className="mt-3 text-xs text-muted-foreground">
                    Save your reference ID or download an Excel copy below for
                    your procurement records.
                  </p>
                )}
              </div>

              {/* Compact Submitted Summary */}
              <div className="rounded-xl border border-border bg-background p-4">
                <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-[1fr_1.4fr_auto]">
                  <div>
                    <span className="font-semibold uppercase tracking-wider text-muted-foreground">
                      Submitted By
                    </span>
                    <p className="mt-0.5 font-semibold text-foreground">
                      {submittedSnapshot.name}
                    </p>
                    {submittedSnapshot.company ? (
                      <p className="text-muted-foreground">
                        {submittedSnapshot.company}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <span className="font-semibold uppercase tracking-wider text-muted-foreground">
                      Reply Email
                    </span>
                    <p className="mt-0.5 break-words font-mono font-medium text-foreground">
                      {submittedSnapshot.email}
                    </p>
                  </div>
                  <div>
                    <span className="font-semibold uppercase tracking-wider text-muted-foreground">
                      Parts Submitted
                    </span>
                    <p className="mt-0.5 font-mono font-bold text-primary">
                      {submittedSnapshot.parts.length}{" "}
                      {submittedSnapshot.parts.length === 1
                        ? "line item"
                        : "line items"}
                    </p>
                  </div>
                </div>

                {previewParts.length > 0 ? (
                  <>
                    <Separator className="my-3" />
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Included Part Numbers
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {previewParts.map((part, idx) => (
                          <Badge
                            key={`${idx}-${part.partNumber}`}
                            variant="secondary"
                            className="font-mono text-xs"
                          >
                            {part.partNumber}
                            {part.quantity ? ` × ${part.quantity}` : ""}
                          </Badge>
                        ))}
                        {remainingPartsCount > 0 ? (
                          <Badge variant="accent" className="font-mono text-xs">
                            +{remainingPartsCount} more
                          </Badge>
                        ) : null}
                      </div>
                    </div>
                  </>
                ) : null}
              </div>

              {/* Action Buttons including Client-Side Excel Download */}
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => downloadRfqExcelCopy(submittedSnapshot)}
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download Excel Copy (.xlsx)
                </Button>
                <div className="flex flex-col-reverse gap-2 sm:flex-row">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleStartAnotherQuote}
                  >
                    Submit Another Quote
                  </Button>
                  <Button
                    type="button"
                    onClick={() => handleDialogOpenChange(false)}
                  >
                    Close
                  </Button>
                </div>
              </div>

              {/* Urgent / AOG Contact Bar */}
              <div className="flex flex-col items-start justify-between gap-2 rounded-lg border border-border bg-surface-navy px-4 py-3 text-xs text-surface-navy-foreground sm:flex-row sm:items-center">
                <span className="font-medium text-surface-navy-foreground/90">
                  Urgent or AOG requirement? Contact our Brodheadsville, PA
                  sales desk directly:
                </span>
                <div className="flex flex-wrap items-center gap-3 font-mono font-semibold">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-1 text-accent hover:underline"
                  >
                    <Phone className="size-3.5" aria-hidden="true" />
                    {COMPANY_INFO.phone}
                  </a>
                  <span className="text-surface-navy-foreground/40">|</span>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="inline-flex items-center gap-1 text-accent hover:underline"
                  >
                    <Mail className="size-3.5" aria-hidden="true" />
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <Tabs
              value={activeTab}
              onValueChange={(val) =>
                setActiveTab(val === "bulk" ? "bulk" : "quote")
              }
              className="gap-5"
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="quote">
                  Quote Form
                  {filledPartsCount > 0 ? (
                    <Badge
                      variant={activeTab === "quote" ? "navy" : "accent"}
                      className="ml-1 font-mono"
                    >
                      {filledPartsCount}
                    </Badge>
                  ) : null}
                </TabsTrigger>
                <TabsTrigger value="bulk">
                  <FileSpreadsheet className="size-4" aria-hidden="true" />
                  Bulk Import (Excel / CSV)
                </TabsTrigger>
              </TabsList>

              <TabsContent value="quote" className="mt-0">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                  aria-busy={isSubmitting}
                >
                  {/* Anti-spam honeypot field — invisible to users & screen readers */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor={`${idPrefix}-website`}>
                      Leave this field empty
                    </label>
                    <input
                      id={`${idPrefix}-website`}
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {prefillMessage ? (
                    <Alert variant="info">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      <AlertTitle>Item Added to Quote</AlertTitle>
                      <AlertDescription>{prefillMessage}</AlertDescription>
                    </Alert>
                  ) : null}

                  {statusAnnouncement ? (
                    <Alert variant="success" role="status" aria-live="polite">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      <AlertTitle>Bulk Import Complete</AlertTitle>
                      <AlertDescription>{statusAnnouncement}</AlertDescription>
                    </Alert>
                  ) : null}

                  {submitError ? (
                    <Alert variant="destructive">
                      <AlertCircle className="size-4" aria-hidden="true" />
                      <AlertTitle>Unable to Submit Request</AlertTitle>
                      <AlertDescription>{submitError}</AlertDescription>
                    </Alert>
                  ) : null}

                  {/* Contact Information */}
                  <section
                    aria-labelledby={`${idPrefix}-contact-heading`}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        id={`${idPrefix}-contact-heading`}
                        className="font-display text-sm font-bold uppercase tracking-wider text-primary"
                      >
                        1. Contact Information
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        * Required fields
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor={`${idPrefix}-fullName`}>
                          Full Name{" "}
                          <span className="text-destructive" aria-hidden="true">
                            *
                          </span>
                        </Label>
                        <Input
                          id={`${idPrefix}-fullName`}
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          placeholder="Jane Smith"
                          value={contact.fullName}
                          onChange={(e) =>
                            handleContactChange("fullName", e.target.value)
                          }
                          aria-invalid={Boolean(fieldErrors.fullName)}
                          aria-describedby={
                            fieldErrors.fullName
                              ? `${idPrefix}-fullName-error`
                              : undefined
                          }
                        />
                        {fieldErrors.fullName ? (
                          <p
                            id={`${idPrefix}-fullName-error`}
                            className="text-xs font-medium text-destructive"
                          >
                            {fieldErrors.fullName}
                          </p>
                        ) : null}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor={`${idPrefix}-companyName`}>
                          Company Name
                        </Label>
                        <Input
                          id={`${idPrefix}-companyName`}
                          name="company"
                          type="text"
                          autoComplete="organization"
                          placeholder="Aerospace Systems Corp."
                          value={contact.companyName}
                          onChange={(e) =>
                            handleContactChange("companyName", e.target.value)
                          }
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor={`${idPrefix}-email`}>
                          Email Address{" "}
                          <span className="text-destructive" aria-hidden="true">
                            *
                          </span>
                        </Label>
                        <Input
                          id={`${idPrefix}-email`}
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          placeholder="purchasing@company.com"
                          value={contact.email}
                          onChange={(e) =>
                            handleContactChange("email", e.target.value)
                          }
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={
                            fieldErrors.email
                              ? `${idPrefix}-email-error`
                              : undefined
                          }
                        />
                        {fieldErrors.email ? (
                          <p
                            id={`${idPrefix}-email-error`}
                            className="text-xs font-medium text-destructive"
                          >
                            {fieldErrors.email}
                          </p>
                        ) : null}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor={`${idPrefix}-phone`}>
                          Phone Number
                        </Label>
                        <Input
                          id={`${idPrefix}-phone`}
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="(570) 555-0199"
                          value={contact.phone}
                          onChange={(e) =>
                            handleContactChange("phone", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </section>

                  <Separator />

                  {/* Dynamic Parts Line Items */}
                  <section
                    aria-labelledby={`${idPrefix}-parts-heading`}
                    className="space-y-3"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2">
                        <h3
                          id={`${idPrefix}-parts-heading`}
                          className="font-display text-sm font-bold uppercase tracking-wider text-primary"
                        >
                          2. Requested Parts &amp; Quantities
                        </h3>
                        <Badge variant="secondary" className="font-mono">
                          {lineItems.length}{" "}
                          {lineItems.length === 1 ? "line" : "lines"}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={onAddLineItem}
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                          Add Part
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => setActiveTab("bulk")}
                        >
                          <FileSpreadsheet
                            className="size-3.5"
                            aria-hidden="true"
                          />
                          Bulk Add Parts (Excel / CSV / Paste)
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {lineItems.map((item, idx) => {
                        const rowNumber = idx + 1;
                        return (
                          <div
                            key={item.id}
                            className="grid grid-cols-1 gap-3 rounded-lg border border-border bg-surface-subtle/60 p-3 sm:grid-cols-12 sm:items-end"
                          >
                            <div className="space-y-1 sm:col-span-4">
                              <Label
                                htmlFor={`${idPrefix}-part-${item.id}`}
                                className="text-xs font-semibold text-muted-foreground"
                              >
                                Part Number #{rowNumber}
                              </Label>
                              <Input
                                id={`${idPrefix}-part-${item.id}`}
                                name={`part_${rowNumber}`}
                                type="text"
                                placeholder="Enter Part Number or MIL-SPEC"
                                value={item.partNumber}
                                onChange={(e) =>
                                  onUpdateLineItem(
                                    item.id,
                                    "partNumber",
                                    e.target.value
                                  )
                                }
                                className="font-mono text-xs"
                              />
                            </div>

                            <div className="space-y-1 sm:col-span-5">
                              <Label
                                htmlFor={`${idPrefix}-desc-${item.id}`}
                                className="text-xs font-semibold text-muted-foreground"
                              >
                                Description (Optional)
                              </Label>
                              <Input
                                id={`${idPrefix}-desc-${item.id}`}
                                name={`description_${rowNumber}`}
                                type="text"
                                placeholder="Optional Description / Manufacturer"
                                value={item.description}
                                onChange={(e) =>
                                  onUpdateLineItem(
                                    item.id,
                                    "description",
                                    e.target.value
                                  )
                                }
                              />
                            </div>

                            <div className="space-y-1 sm:col-span-2">
                              <Label
                                htmlFor={`${idPrefix}-qty-${item.id}`}
                                className="text-xs font-semibold text-muted-foreground"
                              >
                                Quantity
                              </Label>
                              <Input
                                id={`${idPrefix}-qty-${item.id}`}
                                name={`quantity_${rowNumber}`}
                                type="text"
                                placeholder="e.g., 100"
                                value={item.quantity}
                                onChange={(e) =>
                                  onUpdateLineItem(
                                    item.id,
                                    "quantity",
                                    e.target.value
                                  )
                                }
                                className="font-mono text-xs"
                              />
                            </div>

                            <div className="flex justify-end sm:col-span-1">
                              {lineItems.length > 1 ? (
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => onRemoveLineItem(item.id)}
                                  aria-label={`Remove line item ${rowNumber}`}
                                  className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                >
                                  <Trash2
                                    className="size-4"
                                    aria-hidden="true"
                                  />
                                </Button>
                              ) : (
                                <div
                                  className="hidden size-10 sm:block"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  <Separator />

                  {/* Additional Details */}
                  <section
                    aria-labelledby={`${idPrefix}-notes-heading`}
                    className="space-y-2"
                  >
                    <Label
                      id={`${idPrefix}-notes-heading`}
                      htmlFor={`${idPrefix}-notes`}
                      className="font-display text-sm font-bold uppercase tracking-wider text-primary"
                    >
                      3. Additional Details
                    </Label>
                    <Textarea
                      id={`${idPrefix}-notes`}
                      name="notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => onNotesChange(e.target.value)}
                      placeholder="Include required specifications, MIL-SPEC revisions, target delivery dates, or testing requirements..."
                    />
                  </section>

                  {/* Screen-reader status for form clear */}
                  <div className="sr-only" role="status" aria-live="polite">
                    {clearAnnouncement}
                  </div>

                  {/* Submit Footer */}
                  <div className="flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-3">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleClearForm}
                        disabled={isSubmitting || !hasFormContent}
                        aria-label="Clear quote request form"
                        className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      >
                        <RotateCcw className="size-3.5" aria-hidden="true" />
                        Clear Form
                      </Button>
                      <span
                        className="hidden text-border sm:inline"
                        aria-hidden="true"
                      >
                        |
                      </span>
                      <p className="text-xs text-muted-foreground">
                        Direct sales:{" "}
                        <a
                          href={COMPANY_INFO.phoneHref}
                          className="font-semibold text-primary hover:underline"
                        >
                          {COMPANY_INFO.phone}
                        </a>
                      </p>
                    </div>
                    <div className="flex flex-col-reverse gap-2 sm:flex-row">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleDialogOpenChange(false)}
                        disabled={isSubmitting}
                      >
                        Cancel
                      </Button>
                      <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? (
                          <>
                            <Loader2
                              className="size-4 animate-spin"
                              aria-hidden="true"
                            />
                            Submitting Request...
                          </>
                        ) : (
                          <>
                            <Send className="size-4" aria-hidden="true" />
                            Submit Request
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </form>
              </TabsContent>

              <TabsContent value="bulk" className="mt-0">
                <BulkImportPanel
                  onImport={handleBulkImport}
                  onCancel={() => setActiveTab("quote")}
                />
              </TabsContent>
            </Tabs>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
