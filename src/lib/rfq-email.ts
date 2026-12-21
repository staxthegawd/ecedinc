import { randomBytes } from "node:crypto";
import { COMPANY_INFO } from "@/data/eced";

export interface RfqEmailPart {
  partNumber: string;
  description: string;
  quantity: string;
}

export interface RfqEmailPayload {
  referenceId: string;
  submittedAt: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  notes: string;
  parts: RfqEmailPart[];
}

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/**
 * Generates an executive RFQ reference ID such as `ECED-20261221-A7K4`.
 * Avoids ambiguous characters (0/O, 1/I) so it can be read clearly over the phone.
 */
export function generateRfqReferenceId(date: Date = new Date()): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");

  const bytes = randomBytes(4);
  let suffix = "";
  for (let i = 0; i < 4; i += 1) {
    suffix += REF_ALPHABET[bytes[i] % REF_ALPHABET.length];
  }

  return `ECED-${year}${month}${day}-${suffix}`;
}

export function formatRfqTimestamp(isoString: string): string {
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) {
    return isoString;
  }

  return (
    new Intl.DateTimeFormat("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "America/New_York",
    }).format(parsed) + " ET"
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeHtmlMultiline(value: string): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br />");
}

function escapeCsvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

function formatDisplayPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  if (digits.length === 11 && digits.startsWith("1")) {
    return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  return raw;
}

/**
 * Generates clean RFC-4180 CSV (`"RFQ Line #","P/N","Description","Qty."`)
 * ready to double-click directly into Microsoft Excel or ERP systems.
 */
export function buildRfqCsv(payload: RfqEmailPayload): string {
  const lines: string[] = ['"RFQ Line #","P/N","Description","Qty."'];
  payload.parts.forEach((part, index) => {
    lines.push(
      [
        escapeCsvCell(String(index + 1)),
        escapeCsvCell(part.partNumber),
        escapeCsvCell(part.description),
        escapeCsvCell(part.quantity),
      ].join(",")
    );
  });
  return `${lines.join("\r\n")}\r\n`;
}

/**
 * Preserves legacy Formspree string formats for automatic fallback delivery.
 */
export function buildLegacyFormspreePartsStrings(parts: RfqEmailPart[]): {
  readable: string;
  excel: string;
} {
  if (parts.length === 0) {
    return {
      readable: "No parts were entered in the form.",
      excel: "No parts were entered in the form.",
    };
  }

  let readable = "Here are the requested parts:\n\n";
  let excel = "EXCEL IMPORT INSTRUCTIONS:\n";
  excel += "1. Copy the table below\n";
  excel += "2. Paste into Excel (columns will auto-separate)\n";
  excel +=
    "3. Or use 'Data' > 'Text to Columns' > 'Delimited' > check 'Comma'\n\n";
  excel += '"RFQ Line #","P/N","Description","Qty."\n';

  parts.forEach((part, index) => {
    readable += `--- Item ${index + 1} ---\n`;
    readable += `Part Number: ${part.partNumber}\n`;
    readable += `Quantity:    ${part.quantity}\n`;
    if (part.description) {
      readable += `Description: ${part.description}\n`;
    }
    readable += "\n";

    excel += `"${index + 1}","${part.partNumber.replace(/"/g, '""')}","${part.description.replace(/"/g, '""')}","${part.quantity.replace(/"/g, '""')}"\n`;
  });

  return { readable, excel };
}

function buildPartsTableRowsHtml(parts: RfqEmailPart[]): string {
  if (parts.length === 0) {
    return `
      <tr>
        <td colspan="4" style="padding:18px 12px;font-family:'Segoe UI',Arial,sans-serif;font-size:13px;mso-line-height-rule:exactly;line-height:20px;color:#64748B;text-align:center;border-bottom:1px solid #E2E8F0;">
          General inquiry — no specific part numbers listed.
        </td>
      </tr>
    `;
  }

  return parts
    .map((part, index) => {
      const isLast = index === parts.length - 1;
      const borderStyle = isLast
        ? "border-bottom:1px solid #CBD5E1;"
        : "border-bottom:1px solid #E2E8F0;";
      const rowBg = index % 2 === 1 ? "#FAFCFF" : "#FFFFFF";

      return `
        <tr style="background-color:${rowBg};">
          <td width="40" valign="top" style="width:40px;padding:12px 8px 12px 12px;font-family:Consolas,'Courier New',monospace;font-size:12px;mso-line-height-rule:exactly;line-height:18px;color:#64748B;${borderStyle}">
            ${index + 1}
          </td>
          <td width="180" valign="top" style="width:180px;padding:12px 10px;font-family:Consolas,'Courier New',monospace;font-size:13px;font-weight:700;mso-line-height-rule:exactly;line-height:18px;color:#0F172A;${borderStyle}">
            ${escapeHtml(part.partNumber)}
          </td>
          <td width="248" valign="top" style="width:248px;padding:12px 10px;font-family:'Segoe UI',Arial,sans-serif;font-size:13px;mso-line-height-rule:exactly;line-height:18px;color:#334155;${borderStyle}">
            ${part.description ? escapeHtml(part.description) : '<span style="color:#94A3B8;">—</span>'}
          </td>
          <td width="88" valign="top" align="right" style="width:88px;padding:12px 12px 12px 8px;font-family:Consolas,'Courier New',monospace;font-size:13px;font-weight:700;mso-line-height-rule:exactly;line-height:18px;color:#00529B;text-align:right;${borderStyle}">
            ${part.quantity ? escapeHtml(part.quantity) : '<span style="color:#94A3B8;font-weight:400;">—</span>'}
          </td>
        </tr>
      `;
    })
    .join("");
}

function buildPartsTableHtml(parts: RfqEmailPart[]): string {
  return `
    <table role="presentation" width="556" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:556px;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
      <thead>
        <tr style="background-color:#F8FAFC;">
          <th width="40" align="left" style="width:40px;padding:10px 8px 10px 12px;font-family:'Segoe UI',Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.6px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:14px;color:#475569;text-align:left;border-top:1px solid #CBD5E1;border-bottom:1px solid #CBD5E1;">
            #
          </th>
          <th width="180" align="left" style="width:180px;padding:10px 10px;font-family:'Segoe UI',Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.6px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:14px;color:#475569;text-align:left;border-top:1px solid #CBD5E1;border-bottom:1px solid #CBD5E1;">
            Part Number
          </th>
          <th width="248" align="left" style="width:248px;padding:10px 10px;font-family:'Segoe UI',Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.6px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:14px;color:#475569;text-align:left;border-top:1px solid #CBD5E1;border-bottom:1px solid #CBD5E1;">
            Description
          </th>
          <th width="88" align="right" style="width:88px;padding:10px 12px 10px 8px;font-family:'Segoe UI',Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.6px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:14px;color:#475569;text-align:right;border-top:1px solid #CBD5E1;border-bottom:1px solid #CBD5E1;">
            Qty
          </th>
        </tr>
      </thead>
      <tbody>
        ${buildPartsTableRowsHtml(parts)}
      </tbody>
    </table>
  `;
}

function wrapOutlookDocument(title: string, preheader: string, bodyContent: string): string {
  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>${escapeHtml(title)}</title>
  <!--[if gte mso 9]>
  <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
  </xml>
  <![endif]-->
</head>
<body style="margin:0;padding:0;background-color:#F1F5F9;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#F1F5F9;">
    ${escapeHtml(preheader)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#F1F5F9;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
    <tr>
      <td align="center" style="padding:28px 16px;">
        <!--[if (gte mso 9)|(IE)]>
        <table role="presentation" align="center" width="620" cellpadding="0" cellspacing="0" border="0" style="width:620px;border-collapse:collapse;">
          <tr>
            <td>
        <![endif]-->
        <table role="presentation" width="620" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:620px;background-color:#FFFFFF;border:1px solid #CBD5E1;border-top:4px solid #00529B;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
          ${bodyContent}
        </table>
        <!--[if (gte mso 9)|(IE)]>
            </td>
          </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Minimalist, Outlook-Desktop-bulletproof executive sales RFQ email.
 * Crisp white stationery with ECED Corporate Blue (#00529B) accents and single CSV attachment note.
 */
export function buildInternalRfqEmailHtml(payload: RfqEmailPayload): string {
  const formattedTime = formatRfqTimestamp(payload.submittedAt);
  const partCount = payload.parts.length;
  const partCountLabel = `${partCount} ${partCount === 1 ? "Line Item" : "Line Items"}`;
  const phoneDigits = payload.phone.replace(/[^\d+]/g, "");
  const formattedPhone = payload.phone ? formatDisplayPhone(payload.phone) : "";
  const phoneCell = payload.phone
    ? `<a href="tel:${escapeHtml(phoneDigits || payload.phone)}" style="color:#0F172A;text-decoration:none;font-weight:600;">${escapeHtml(formattedPhone)}</a>`
    : '<span style="color:#94A3B8;">Not provided</span>';

  const senderSubtitle = payload.company
    ? `${escapeHtml(payload.name)} &middot; ${escapeHtml(payload.company)}`
    : escapeHtml(payload.name);

  const notesBlock = payload.notes
    ? `
      <tr>
        <td style="padding:20px 32px 0 32px;">
          <div style="font-family:'Segoe UI',Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:14px;color:#64748B;margin-bottom:8px;">
            Additional Notes &amp; Specifications
          </div>
          <table role="presentation" width="556" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:556px;background-color:#F8FAFC;border-left:3px solid #00529B;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
            <tr>
              <td style="padding:12px 16px;font-family:'Segoe UI',Arial,sans-serif;font-size:13px;mso-line-height-rule:exactly;line-height:20px;color:#1E293B;">
                ${escapeHtmlMultiline(payload.notes)}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    `
    : "";

  const body = `
    <!-- Clean Executive Letterhead -->
    <tr>
      <td style="padding:26px 32px 20px 32px;border-bottom:1px solid #E2E8F0;">
        <table role="presentation" width="556" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:556px;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
          <tr>
            <td valign="top" style="font-family:'Segoe UI',Arial,sans-serif;">
              <div style="font-size:13px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:18px;color:#00529B;">
                East Coast Electronics &amp; Data
              </div>
              <div style="font-size:11px;mso-line-height-rule:exactly;line-height:16px;color:#64748B;margin-top:2px;">
                AS9120B / ISO 9001:2015 Certified &middot; Incoming RFQ
              </div>
            </td>
            <td valign="top" align="right" style="font-family:'Segoe UI',Arial,sans-serif;text-align:right;">
              <div style="display:inline-block;padding:4px 10px;background-color:#F8FAFC;border:1px solid #CBD5E1;font-family:Consolas,'Courier New',monospace;font-size:12px;font-weight:700;mso-line-height-rule:exactly;line-height:16px;color:#00529B;">
                ${escapeHtml(payload.referenceId)}
              </div>
              <div style="font-size:11px;mso-line-height-rule:exactly;line-height:16px;color:#64748B;margin-top:4px;">
                ${escapeHtml(formattedTime)}
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Title & Quick Context -->
    <tr>
      <td style="padding:24px 32px 18px 32px;">
        <div style="font-family:'Segoe UI',Arial,sans-serif;font-size:21px;font-weight:700;mso-line-height-rule:exactly;line-height:28px;color:#0F172A;">
          New Request for Quote
        </div>
        <div style="font-family:'Segoe UI',Arial,sans-serif;font-size:14px;mso-line-height-rule:exactly;line-height:20px;color:#475569;margin-top:4px;">
          ${senderSubtitle}
        </div>
      </td>
    </tr>

    <!-- Compact 2x2 Contact Grid -->
    <tr>
      <td style="padding:0 32px 24px 32px;">
        <table role="presentation" width="556" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:556px;background-color:#F8FAFC;border:1px solid #E2E8F0;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
          <tr>
            <td width="278" valign="top" style="width:278px;padding:14px 16px 10px 18px;font-family:'Segoe UI',Arial,sans-serif;">
              <div style="font-size:10px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:14px;color:#64748B;">
                Contact
              </div>
              <div style="font-size:14px;font-weight:600;mso-line-height-rule:exactly;line-height:20px;color:#0F172A;margin-top:3px;">
                ${escapeHtml(payload.name)}
              </div>
            </td>
            <td width="278" valign="top" style="width:278px;padding:14px 18px 10px 16px;font-family:'Segoe UI',Arial,sans-serif;">
              <div style="font-size:10px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:14px;color:#64748B;">
                Company
              </div>
              <div style="font-size:14px;font-weight:600;mso-line-height-rule:exactly;line-height:20px;color:#0F172A;margin-top:3px;">
                ${payload.company ? escapeHtml(payload.company) : '<span style="color:#94A3B8;font-weight:400;">Not provided</span>'}
              </div>
            </td>
          </tr>
          <tr>
            <td width="278" valign="top" style="width:278px;padding:6px 16px 14px 18px;font-family:'Segoe UI',Arial,sans-serif;">
              <div style="font-size:10px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:14px;color:#64748B;">
                Email (Reply-To)
              </div>
              <div style="font-size:13px;font-weight:600;mso-line-height-rule:exactly;line-height:20px;margin-top:3px;">
                <a href="mailto:${escapeHtml(payload.email)}" style="color:#00529B;text-decoration:underline;">${escapeHtml(payload.email)}</a>
              </div>
            </td>
            <td width="278" valign="top" style="width:278px;padding:6px 18px 14px 16px;font-family:'Segoe UI',Arial,sans-serif;">
              <div style="font-size:10px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:14px;color:#64748B;">
                Phone
              </div>
              <div style="font-size:13px;mso-line-height-rule:exactly;line-height:20px;margin-top:3px;">
                ${phoneCell}
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Requested Parts Section -->
    <tr>
      <td style="padding:0 32px;">
        <table role="presentation" width="556" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:556px;margin-bottom:8px;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
          <tr>
            <td align="left" style="font-family:'Segoe UI',Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:16px;color:#475569;">
              Requested Parts
            </td>
            <td align="right" style="font-family:Consolas,'Courier New',monospace;font-size:11px;font-weight:700;mso-line-height-rule:exactly;line-height:16px;color:#00529B;text-align:right;">
              ${escapeHtml(partCountLabel)} &middot; CSV Attached
            </td>
          </tr>
        </table>
        ${buildPartsTableHtml(payload.parts)}
      </td>
    </tr>

    ${notesBlock}

    <!-- Subtle Attachment & Reply Footnote -->
    <tr>
      <td style="padding:20px 32px 24px 32px;font-family:'Segoe UI',Arial,sans-serif;font-size:12px;mso-line-height-rule:exactly;line-height:18px;color:#64748B;">
        CSV attached: <strong style="font-family:Consolas,'Courier New',monospace;color:#334155;">${escapeHtml(payload.referenceId)}.csv</strong> &nbsp;&middot;&nbsp; Hit <strong style="color:#334155;">Reply</strong> in Outlook to respond directly to ${escapeHtml(payload.name)}.
      </td>
    </tr>

    <!-- Clean Minimal Footer -->
    <tr>
      <td style="background-color:#F8FAFC;border-top:1px solid #E2E8F0;padding:14px 32px;font-family:'Segoe UI',Arial,sans-serif;font-size:11px;mso-line-height-rule:exactly;line-height:16px;color:#64748B;">
        <table role="presentation" width="556" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:556px;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
          <tr>
            <td align="left" style="color:#475569;font-weight:600;">
              ${escapeHtml(COMPANY_INFO.legalName)}
            </td>
            <td align="right" style="color:#64748B;text-align:right;">
              ${escapeHtml(COMPANY_INFO.phone)} &middot; ${escapeHtml(COMPANY_INFO.website)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;

  return wrapOutlookDocument(
    `New RFQ ${payload.referenceId} — ${COMPANY_INFO.name}`,
    `New quote request from ${payload.company || payload.name} (${partCountLabel}) — Ref ${payload.referenceId}`,
    body
  );
}

export function buildInternalRfqEmailText(payload: RfqEmailPayload): string {
  const lines: string[] = [
    `${COMPANY_INFO.name.toUpperCase()} — NEW REQUEST FOR QUOTE`,
    `Reference ID: ${payload.referenceId}`,
    `Submitted:    ${formatRfqTimestamp(payload.submittedAt)}`,
    "",
    "CONTACT INFORMATION",
    `Name:    ${payload.name}`,
    `Company: ${payload.company || "Not provided"}`,
    `Email:   ${payload.email}`,
    `Phone:   ${payload.phone ? formatDisplayPhone(payload.phone) : "Not provided"}`,
    "",
    `REQUESTED PARTS (${payload.parts.length})`,
  ];

  if (payload.parts.length === 0) {
    lines.push("No specific part numbers entered.");
  } else {
    payload.parts.forEach((part, index) => {
      lines.push(
        `${index + 1}. ${part.partNumber} | Qty: ${part.quantity || "—"}${
          part.description ? ` | ${part.description}` : ""
        }`
      );
    });
  }

  if (payload.notes) {
    lines.push("", "ADDITIONAL NOTES", payload.notes);
  }

  lines.push(
    "",
    `CSV Attachment: ${payload.referenceId}.csv`,
    `Reply directly to this email to contact ${payload.name}.`
  );

  return lines.join("\n");
}

/**
 * Clean, Outlook-Desktop-bulletproof branded confirmation receipt emailed to the buyer.
 */
export function buildCustomerConfirmationEmailHtml(
  payload: RfqEmailPayload
): string {
  const formattedTime = formatRfqTimestamp(payload.submittedAt);
  const firstName = payload.name.trim().split(/\s+/)[0] || payload.name;
  const partCount = payload.parts.length;
  const partCountLabel = `${partCount} ${partCount === 1 ? "Line Item" : "Line Items"}`;

  const notesBlock = payload.notes
    ? `
      <tr>
        <td style="padding:20px 32px 0 32px;">
          <div style="font-family:'Segoe UI',Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:14px;color:#64748B;margin-bottom:8px;">
            Your Included Notes
          </div>
          <table role="presentation" width="556" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:556px;background-color:#F8FAFC;border-left:3px solid #00529B;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
            <tr>
              <td style="padding:12px 16px;font-family:'Segoe UI',Arial,sans-serif;font-size:13px;mso-line-height-rule:exactly;line-height:20px;color:#1E293B;">
                ${escapeHtmlMultiline(payload.notes)}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    `
    : "";

  const body = `
    <!-- Clean Executive Letterhead -->
    <tr>
      <td style="padding:26px 32px 20px 32px;border-bottom:1px solid #E2E8F0;">
        <table role="presentation" width="556" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:556px;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
          <tr>
            <td valign="top" style="font-family:'Segoe UI',Arial,sans-serif;">
              <div style="font-size:13px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:18px;color:#00529B;">
                East Coast Electronics &amp; Data
              </div>
              <div style="font-size:11px;mso-line-height-rule:exactly;line-height:16px;color:#64748B;margin-top:2px;">
                AS9120B / ISO 9001:2015 Certified &middot; Woman-Owned Small Business
              </div>
            </td>
            <td valign="top" align="right" style="font-family:'Segoe UI',Arial,sans-serif;text-align:right;">
              <div style="display:inline-block;padding:4px 10px;background-color:#F0FDF4;border:1px solid #BBF7D0;font-size:11px;font-weight:700;letter-spacing:0.6px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:16px;color:#15803D;">
                RFQ Confirmed
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Greeting & Reference Summary -->
    <tr>
      <td style="padding:26px 32px 20px 32px;font-family:'Segoe UI',Arial,sans-serif;">
        <div style="font-size:21px;font-weight:700;mso-line-height-rule:exactly;line-height:28px;color:#0F172A;">
          We&apos;ve received your quote request
        </div>
        <div style="font-size:14px;mso-line-height-rule:exactly;line-height:22px;color:#334155;margin-top:8px;">
          Thank you, <strong style="color:#0F172A;">${escapeHtml(firstName)}</strong>. Our aerospace and commercial sales team has received your inquiry and will review availability, specifications, and pricing promptly.
        </div>

        <table role="presentation" width="556" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:556px;margin-top:18px;background-color:#F8FAFC;border:1px solid #E2E8F0;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
          <tr>
            <td width="278" style="width:278px;padding:12px 16px;font-family:'Segoe UI',Arial,sans-serif;">
              <div style="font-size:10px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:14px;color:#64748B;">
                Reference ID
              </div>
              <div style="font-family:Consolas,'Courier New',monospace;font-size:14px;font-weight:700;mso-line-height-rule:exactly;line-height:20px;color:#00529B;margin-top:2px;">
                ${escapeHtml(payload.referenceId)}
              </div>
            </td>
            <td width="278" align="right" style="width:278px;padding:12px 16px;font-family:'Segoe UI',Arial,sans-serif;text-align:right;">
              <div style="font-size:10px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:14px;color:#64748B;">
                Received
              </div>
              <div style="font-size:13px;font-weight:600;mso-line-height-rule:exactly;line-height:20px;color:#334155;margin-top:2px;">
                ${escapeHtml(formattedTime)}
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Parts Summary Table -->
    <tr>
      <td style="padding:0 32px;">
        <table role="presentation" width="556" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:556px;margin-bottom:8px;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
          <tr>
            <td align="left" style="font-family:'Segoe UI',Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:16px;color:#475569;">
              Summary of Requested Parts
            </td>
            <td align="right" style="font-family:Consolas,'Courier New',monospace;font-size:11px;font-weight:700;mso-line-height-rule:exactly;line-height:16px;color:#00529B;text-align:right;">
              ${escapeHtml(partCountLabel)}
            </td>
          </tr>
        </table>
        ${buildPartsTableHtml(payload.parts)}
      </td>
    </tr>

    ${notesBlock}

    <!-- Clean 3-Step Next Steps -->
    <tr>
      <td style="padding:24px 32px 0 32px;">
        <div style="font-family:'Segoe UI',Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;mso-line-height-rule:exactly;line-height:14px;color:#64748B;margin-bottom:12px;">
          What Happens Next
        </div>
        <table role="presentation" width="556" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:556px;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
          <tr>
            <td width="176" valign="top" style="width:176px;padding:10px 12px 0 0;border-top:2px solid #00529B;font-family:'Segoe UI',Arial,sans-serif;">
              <div style="font-family:Consolas,'Courier New',monospace;font-size:10px;font-weight:700;mso-line-height-rule:exactly;line-height:14px;color:#00529B;">01 / REVIEW</div>
              <div style="font-size:13px;font-weight:700;mso-line-height-rule:exactly;line-height:18px;color:#0F172A;margin-top:3px;">Parts &amp; MIL-SPEC</div>
              <div style="font-size:12px;mso-line-height-rule:exactly;line-height:17px;color:#475569;margin-top:3px;">Our team verifies part numbers, revisions, and quality specs.</div>
            </td>
            <td width="14" style="width:14px;">&nbsp;</td>
            <td width="176" valign="top" style="width:176px;padding:10px 12px 0 0;border-top:2px solid #CBD5E1;font-family:'Segoe UI',Arial,sans-serif;">
              <div style="font-family:Consolas,'Courier New',monospace;font-size:10px;font-weight:700;mso-line-height-rule:exactly;line-height:14px;color:#00529B;">02 / SOURCING</div>
              <div style="font-size:13px;font-weight:700;mso-line-height-rule:exactly;line-height:18px;color:#0F172A;margin-top:3px;">Pricing &amp; Lead Time</div>
              <div style="font-size:12px;mso-line-height-rule:exactly;line-height:17px;color:#475569;margin-top:3px;">We confirm stock, traceability, and delivery schedules.</div>
            </td>
            <td width="14" style="width:14px;">&nbsp;</td>
            <td width="176" valign="top" style="width:176px;padding:10px 0 0 0;border-top:2px solid #CBD5E1;font-family:'Segoe UI',Arial,sans-serif;">
              <div style="font-family:Consolas,'Courier New',monospace;font-size:10px;font-weight:700;mso-line-height-rule:exactly;line-height:14px;color:#00529B;">03 / QUOTE</div>
              <div style="font-size:13px;font-weight:700;mso-line-height-rule:exactly;line-height:18px;color:#0F172A;margin-top:3px;">Direct Response</div>
              <div style="font-size:12px;mso-line-height-rule:exactly;line-height:17px;color:#475569;margin-top:3px;">An ECED specialist emails your formal quote directly.</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Direct Contact Line -->
    <tr>
      <td style="padding:24px 32px 24px 32px;font-family:'Segoe UI',Arial,sans-serif;font-size:13px;mso-line-height-rule:exactly;line-height:20px;color:#334155;">
        Need urgent or AOG assistance? Call <a href="${escapeHtml(COMPANY_INFO.phoneHref)}" style="color:#00529B;font-weight:700;text-decoration:none;">${escapeHtml(COMPANY_INFO.phone)}</a> or email <a href="${escapeHtml(COMPANY_INFO.emailHref)}" style="color:#00529B;font-weight:700;text-decoration:underline;">${escapeHtml(COMPANY_INFO.email)}</a> referencing <strong style="font-family:Consolas,'Courier New',monospace;color:#0F172A;">${escapeHtml(payload.referenceId)}</strong>.
      </td>
    </tr>

    <!-- Minimal Corporate Footer -->
    <tr>
      <td style="background-color:#F8FAFC;border-top:1px solid #E2E8F0;padding:16px 32px;font-family:'Segoe UI',Arial,sans-serif;text-align:center;">
        <div style="font-size:12px;font-weight:700;mso-line-height-rule:exactly;line-height:18px;color:#0F172A;">
          ${escapeHtml(COMPANY_INFO.legalName)}
        </div>
        <div style="font-size:11px;mso-line-height-rule:exactly;line-height:16px;color:#64748B;margin-top:2px;">
          ${escapeHtml(COMPANY_INFO.address.full)} &middot; ${escapeHtml(COMPANY_INFO.website)}
        </div>
        <div style="font-size:11px;mso-line-height-rule:exactly;line-height:16px;color:#64748B;margin-top:2px;">
          AS9120B / ISO 9001:2015 Certified &middot; GIDEP Member &middot; RoHS Compliant &middot; Serving Aerospace &amp; Defense Since 1993
        </div>
      </td>
    </tr>
  `;

  return wrapOutlookDocument(
    `Quote Request Confirmed (${payload.referenceId}) — ${COMPANY_INFO.name}`,
    `Thank you, ${firstName}. ECED Inc. has received your quote request (${payload.referenceId}).`,
    body
  );
}

export function buildCustomerConfirmationEmailText(
  payload: RfqEmailPayload
): string {
  const firstName = payload.name.trim().split(/\s+/)[0] || payload.name;
  const lines: string[] = [
    `${COMPANY_INFO.name.toUpperCase()} — REQUEST FOR QUOTE RECEIVED`,
    "",
    `Thank you, ${firstName}.`,
    "Our aerospace and commercial sales team has received your quote request and will review your parts and respond promptly.",
    "",
    `Reference ID: ${payload.referenceId}`,
    `Submitted:    ${formatRfqTimestamp(payload.submittedAt)}`,
    "",
    `SUMMARY OF YOUR REQUESTED PARTS (${payload.parts.length})`,
  ];

  if (payload.parts.length === 0) {
    lines.push("General inquiry — no specific part numbers listed.");
  } else {
    payload.parts.forEach((part, index) => {
      lines.push(
        `${index + 1}. ${part.partNumber} | Qty: ${part.quantity || "—"}${
          part.description ? ` | ${part.description}` : ""
        }`
      );
    });
  }

  if (payload.notes) {
    lines.push("", "YOUR INCLUDED NOTES", payload.notes);
  }

  lines.push(
    "",
    "NEED URGENT OR AOG ASSISTANCE?",
    `Reference ${payload.referenceId} when contacting our Brodheadsville, PA sales desk:`,
    `Phone:   ${COMPANY_INFO.phone}`,
    `Email:   ${COMPANY_INFO.email}`,
    `Address: ${COMPANY_INFO.address.full}`,
    `Website: ${COMPANY_INFO.website}`,
    "",
    "AS9120B / ISO 9001:2015 Certified | GIDEP Member | RoHS Compliant | Woman-Owned Small Business Since 1993"
  );

  return lines.join("\n");
}
