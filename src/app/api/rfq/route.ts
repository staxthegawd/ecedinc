import { NextResponse } from "next/server";
import { COMPANY_INFO } from "@/data/eced";
import {
  buildCustomerConfirmationEmailHtml,
  buildCustomerConfirmationEmailText,
  buildInternalRfqEmailHtml,
  buildInternalRfqEmailText,
  buildLegacyFormspreePartsStrings,
  buildRfqCsv,
  generateRfqReferenceId,
  type RfqEmailPart,
  type RfqEmailPayload,
} from "@/lib/rfq-email";

export const runtime = "nodejs";

interface IncomingRfqPart {
  partNumber?: unknown;
  description?: unknown;
  quantity?: unknown;
}

interface IncomingRfqBody {
  name?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  notes?: unknown;
  parts?: unknown;
  website?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESEND_API_URL = "https://api.resend.com/emails";

function asTrimmedString(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") {
    return "";
  }
  return value.trim().slice(0, maxLength);
}

function normalizeParts(raw: unknown): RfqEmailPart[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const normalized: RfqEmailPart[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") {
      continue;
    }
    const candidate = item as IncomingRfqPart;
    const partNumber = asTrimmedString(candidate.partNumber, 200);
    const description = asTrimmedString(candidate.description, 400);
    const quantity = asTrimmedString(candidate.quantity, 80);

    if (partNumber) {
      normalized.push({ partNumber, description, quantity });
    }
  }
  return normalized;
}

function parseRecipientEmails(raw: string | undefined): string[] {
  if (!raw) {
    return [COMPANY_INFO.email];
  }
  const emails = raw
    .split(",")
    .map((entry) => entry.trim())
    .filter((entry) => EMAIL_PATTERN.test(entry));

  return emails.length > 0 ? emails : [COMPANY_INFO.email];
}

function parseCcEmails(
  raw: string | undefined,
  toEmails: string[]
): string[] {
  const toSet = new Set(toEmails.map((entry) => entry.toLowerCase()));
  const candidates =
    raw === undefined
      ? [COMPANY_INFO.emailCc]
      : raw
          .split(",")
          .map((entry) => entry.trim())
          .filter((entry) => EMAIL_PATTERN.test(entry));

  return candidates.filter((entry) => !toSet.has(entry.toLowerCase()));
}

export async function POST(request: Request) {
  let body: IncomingRfqBody;
  try {
    const parsed = (await request.json()) as unknown;
    if (!parsed || typeof parsed !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }
    body = parsed as IncomingRfqBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const submittedAt = new Date().toISOString();
  const referenceId = generateRfqReferenceId();

  // Invisible anti-spam honeypot: silently accept without sending emails
  const honeypot = asTrimmedString(body.website, 200);
  if (honeypot !== "") {
    return NextResponse.json({
      ok: true,
      referenceId,
      deliveryMode: "filtered",
      customerEmailSent: false,
      submittedAt,
    });
  }

  const name = asTrimmedString(body.name, 160);
  const company = asTrimmedString(body.company, 200);
  const email = asTrimmedString(body.email, 200);
  const phone = asTrimmedString(body.phone, 80);
  const notes = asTrimmedString(body.notes, 4000);
  const parts = normalizeParts(body.parts);

  const fieldErrors: { fullName?: string; email?: string } = {};
  if (!name) {
    fieldErrors.fullName = "Please enter your full name.";
  }
  if (!email) {
    fieldErrors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please complete the required contact fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const payload: RfqEmailPayload = {
    referenceId,
    submittedAt,
    name,
    company,
    email,
    phone,
    notes,
    parts,
  };

  const partCount = parts.length;
  const senderLabel = company || name;
  const internalSubject = `[${referenceId}] New RFQ from ${senderLabel} — ${partCount} Part${
    partCount === 1 ? "" : "s"
  }`;

  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  // Primary Path: Resend REST API (HTTPS-only, zero corporate SMTP/firewall changes)
  let fallbackToFormspree = !resendApiKey;

  if (resendApiKey) {
    const toEmails = parseRecipientEmails(process.env.RFQ_TO_EMAILS);
    const ccEmails = parseCcEmails(process.env.RFQ_CC_EMAILS, toEmails);
    const fromEmail =
      process.env.RFQ_FROM_EMAIL?.trim() || "ECED Quotes <onboarding@resend.dev>";

    const csvString = buildRfqCsv(payload);

    try {
      const internalEmailBody: Record<string, unknown> = {
        from: fromEmail,
        to: toEmails,
        reply_to: email,
        subject: internalSubject,
        html: buildInternalRfqEmailHtml(payload),
        text: buildInternalRfqEmailText(payload),
        attachments: [
          {
            filename: `${referenceId}.csv`,
            content: Buffer.from(csvString, "utf-8").toString("base64"),
          },
        ],
      };

      if (ccEmails.length > 0) {
        internalEmailBody.cc = ccEmails;
      }

      const internalResponse = await fetch(RESEND_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(internalEmailBody),
      });

      if (!internalResponse.ok) {
        let detail =
          `Unable to deliver your quote request right now. Please try again or call ${COMPANY_INFO.phone}.`;
        try {
          const errJson = (await internalResponse.json()) as {
            message?: string;
          };
          if (errJson.message) {
            detail = errJson.message;
          }
        } catch {
          // Retain fallback message
        }

        // If Resend is still in sandbox mode (domain not yet verified), fall back to Formspree
        // so live customer inquiries are never dropped while DNS verification is pending.
        const isSandboxRestriction =
          internalResponse.status === 403 &&
          /verify a domain|testing emails/i.test(detail);

        if (isSandboxRestriction) {
          console.warn(
            `[ECED RFQ] Resend sandbox restriction (${detail}). Falling back to Formspree until ecedinc.com is verified in Resend.`
          );
          fallbackToFormspree = true;
        } else {
          return NextResponse.json(
            { ok: false, error: detail },
            { status: 502 }
          );
        }
      } else {
        // Customer confirmation receipt (wrapped in try/catch so sandbox mode never fails internal delivery)
        let customerEmailSent = false;
        if (process.env.RFQ_SEND_CUSTOMER_CONFIRMATION !== "false") {
          try {
            const replyRecipients = [...toEmails, ...ccEmails];
            const customerResponse = await fetch(RESEND_API_URL, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${resendApiKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                from: fromEmail,
                to: [email],
                reply_to:
                  replyRecipients.length > 0
                    ? replyRecipients
                    : [COMPANY_INFO.email],
                subject: `ECED Inc. Quote Request Received [${referenceId}]`,
                html: buildCustomerConfirmationEmailHtml(payload),
                text: buildCustomerConfirmationEmailText(payload),
              }),
            });

            customerEmailSent = customerResponse.ok;
          } catch {
            customerEmailSent = false;
          }
        }

        return NextResponse.json({
          ok: true,
          referenceId,
          deliveryMode: "resend",
          customerEmailSent,
          submittedAt,
        });
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            `Unable to connect to the email delivery service. Please try again or call ${COMPANY_INFO.phone}.`,
        },
        { status: 502 }
      );
    }
  }

  if (!fallbackToFormspree) {
    return NextResponse.json(
      { ok: false, error: "Quote delivery could not be completed." },
      { status: 502 }
    );
  }

  // Automatic Fallback Path: Formspree (when RESEND_API_KEY is not yet configured)
  const { readable, excel } = buildLegacyFormspreePartsStrings(parts);
  const formData = new FormData();
  formData.append("_subject", internalSubject);
  formData.append("_replyto", email);
  formData.append("RFQ_Reference", referenceId);
  formData.append("Name", name);
  formData.append("Company", company);
  formData.append("Email", email);
  formData.append("Phone", phone);
  formData.append("Parts_Request_(Readable)", readable);
  formData.append("Parts_Request_(For_Excel)", excel);
  formData.append("Notes", notes);

  try {
    const formspreeResponse = await fetch(COMPANY_INFO.formspreeUrl, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (!formspreeResponse.ok) {
      let errorMessage =
        `There was a problem submitting your quote request. Please try again or email ${COMPANY_INFO.email}.`;
      try {
        const data = (await formspreeResponse.json()) as {
          errors?: Array<{ message?: string }>;
        };
        if (Array.isArray(data.errors) && data.errors.length > 0) {
          const joined = data.errors
            .map((err) => err.message)
            .filter(Boolean)
            .join(", ");
          if (joined) {
            errorMessage = joined;
          }
        }
      } catch {
        // Retain fallback message
      }
      return NextResponse.json(
        { ok: false, error: errorMessage },
        { status: 502 }
      );
    }
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to reach the quote submission service. Please check your connection or call 570-992-1111.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    referenceId,
    deliveryMode: "formspree",
    customerEmailSent: false,
    submittedAt,
  });
}
