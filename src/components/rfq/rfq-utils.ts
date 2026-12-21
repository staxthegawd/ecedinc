import * as XLSX from "xlsx";

export interface RfqLineItem {
  id: string;
  partNumber: string;
  description: string;
  quantity: string;
}

export interface ParsedPartRow {
  partNumber: string;
  description: string;
  quantity: string;
}

export interface RfqContactFields {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  notes: string;
}

let lineItemSeq = 0;

export function createLineItem(
  partNumber = "",
  description = "",
  quantity = ""
): RfqLineItem {
  lineItemSeq += 1;
  return {
    id: `rfq-item-${lineItemSeq}`,
    partNumber,
    description,
    quantity,
  };
}

/**
 * Splits a single CSV/semicolon line while respecting double-quoted fields
 * (e.g. "PN-100", "Connector, 12-Pin", "1,500").
 */
function splitDelimitedLine(line: string, delimiter: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }

  result.push(current.trim());
  return result;
}

/**
 * Smart column auto-detection matching and improving ECED's legacy bulk parser.
 * Detects numeric quantities (including comma-formatted numbers like "1,500")
 * regardless of whether quantity is in column 2 or column 3.
 */
export function detectColumns(row: readonly unknown[]): ParsedPartRow {
  let partNumber = "";
  let description = "";
  let quantity = "";

  const vals = row
    .map((v) => (v === null || v === undefined ? "" : String(v).trim()))
    .filter((v) => v !== "");

  if (vals.length === 1) {
    partNumber = vals[0];
  } else if (vals.length === 2) {
    const cleanedSecond = vals[1].replace(/,/g, "");
    if (cleanedSecond !== "" && /^\d+(\.\d+)?$/.test(cleanedSecond)) {
      partNumber = vals[0];
      quantity = vals[1];
    } else {
      partNumber = vals[0];
      description = vals[1];
    }
  } else if (vals.length >= 3) {
    // Prefer numeric quantity in columns after column 0 so numeric part numbers
    // (such as "12345, Connector A, 25") remain in the Part Number column.
    let qtyIndex = vals.findIndex(
      (v, idx) => idx > 0 && /^\d+(\.\d+)?$/.test(v.replace(/,/g, ""))
    );

    if (qtyIndex < 0) {
      qtyIndex = vals.findIndex((v) =>
        /^\d+(\.\d+)?$/.test(v.replace(/,/g, ""))
      );
    }

    if (qtyIndex > 0) {
      quantity = vals[qtyIndex];
      partNumber = vals[0];
      description = vals
        .filter((_, idx) => idx !== 0 && idx !== qtyIndex)
        .join(" ");
    } else if (qtyIndex === 0) {
      // Quantity was placed in column 0 (e.g., "50, PN-77, Switch Cap")
      quantity = vals[0];
      partNumber = vals[1];
      description = vals.slice(2).join(" ");
    } else {
      partNumber = vals[0];
      description = vals[1];
      quantity = vals[2];
    }
  }

  return { partNumber, description, quantity };
}

/**
 * Parses pasted text supporting Tab-separated (Excel/Google Sheets),
 * Comma-separated (CSV), and Semicolon-separated rows.
 */
export function parsePastedText(
  text: string,
  skipHeaderRow = false
): ParsedPartRow[] {
  const trimmed = text.trim();
  if (!trimmed) {
    return [];
  }

  const lines = trimmed
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line !== "");

  const effectiveLines = skipHeaderRow ? lines.slice(1) : lines;

  const parsed: ParsedPartRow[] = [];
  for (const line of effectiveLines) {
    let cols: string[];
    if (line.includes("\t")) {
      cols = line.split("\t").map((cell) => cell.trim());
    } else if (line.includes(",")) {
      cols = splitDelimitedLine(line, ",");
    } else if (line.includes(";")) {
      cols = splitDelimitedLine(line, ";");
    } else {
      cols = [line];
    }

    const row = detectColumns(cols);
    if (row.partNumber) {
      parsed.push(row);
    }
  }

  return parsed;
}

/**
 * Parses an uploaded Excel (.xlsx, .xls) or CSV (.csv) ArrayBuffer using SheetJS.
 */
export function parseSpreadsheetBuffer(
  buffer: ArrayBuffer,
  skipHeaderRow = false
): ParsedPartRow[] {
  const workbook = XLSX.read(buffer, { type: "array" });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    return [];
  }

  const sheet = workbook.Sheets[firstSheetName];
  if (!sheet) {
    return [];
  }

  const rawRows = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
    header: 1,
    blankrows: false,
  });

  const nonEmptyRows = rawRows.filter(
    (row) =>
      Array.isArray(row) &&
      row.some((cell) => cell !== null && cell !== undefined && String(cell).trim() !== "")
  );

  const effectiveRows = skipHeaderRow ? nonEmptyRows.slice(1) : nonEmptyRows;

  const parsed: ParsedPartRow[] = [];
  for (const row of effectiveRows) {
    const detected = detectColumns(row);
    if (detected.partNumber) {
      parsed.push(detected);
    }
  }

  return parsed;
}

/**
 * Builds the exact FormData payload expected by ECED's Formspree sales workflow,
 * preserving legacy keys: Name, Company, Email, Phone, Parts_Request_(Readable),
 * Parts_Request_(For_Excel), and Notes.
 */
export function buildFormspreePayload(
  contact: RfqContactFields,
  lineItems: readonly RfqLineItem[]
): FormData {
  const formData = new FormData();

  formData.append("Name", contact.fullName.trim());
  formData.append("Company", contact.companyName.trim());
  formData.append("Email", contact.email.trim());
  formData.append("Phone", contact.phone.trim());

  let readableString = "Here are the requested parts:\n\n";
  let excelString = "EXCEL IMPORT INSTRUCTIONS:\n";
  excelString += "1. Copy the table below\n";
  excelString += "2. Paste into Excel (columns will auto-separate)\n";
  excelString +=
    "3. Or use 'Data' > 'Text to Columns' > 'Delimited' > check 'Comma'\n\n";
  excelString += '"RFQ Line #","P/N","Description","Qty."\n';

  let itemNumber = 0;

  for (const item of lineItems) {
    const part = item.partNumber.trim();
    const desc = item.description.trim();
    const qty = item.quantity.trim();

    if (part) {
      itemNumber += 1;

      readableString += `--- Item ${itemNumber} ---\n`;
      readableString += `Part Number: ${part}\n`;
      readableString += `Quantity:    ${qty}\n`;
      if (desc) {
        readableString += `Description: ${desc}\n`;
      }
      readableString += "\n";

      const escapedPart = part.replace(/"/g, '""');
      const escapedDesc = desc.replace(/"/g, '""');
      const escapedQty = qty.replace(/"/g, '""');
      excelString += `"${itemNumber}","${escapedPart}","${escapedDesc}","${escapedQty}"\n`;
    }
  }

  if (itemNumber === 0) {
    readableString = "No parts were entered in the form.";
    excelString = "No parts were entered in the form.";
  }

  formData.append("Parts_Request_(Readable)", readableString);
  formData.append("Parts_Request_(For_Excel)", excelString);
  formData.append("Notes", contact.notes.trim());

  return formData;
}

export interface RfqConfirmationSnapshot {
  referenceId: string;
  submittedAt: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  notes: string;
  parts: ParsedPartRow[];
  customerEmailSent: boolean;
  deliveryMode: string;
}

/**
 * Generates and downloads a formatted two-sheet .xlsx copy of the customer's
 * submitted RFQ directly in the browser (no server round-trip required).
 */
export function downloadRfqExcelCopy(snapshot: RfqConfirmationSnapshot): void {
  const workbook = XLSX.utils.book_new();

  const partsRows: Array<Array<string | number>> = [
    ["RFQ Line #", "Part Number", "Description", "Quantity"],
    ...snapshot.parts.map((part, idx) => [
      idx + 1,
      part.partNumber,
      part.description,
      part.quantity,
    ]),
  ];

  const partsSheet = XLSX.utils.aoa_to_sheet(partsRows);
  partsSheet["!cols"] = [
    { wch: 12 },
    { wch: 26 },
    { wch: 44 },
    { wch: 16 },
  ];

  const formattedDate = Number.isNaN(new Date(snapshot.submittedAt).getTime())
    ? snapshot.submittedAt
    : new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(snapshot.submittedAt));

  const summaryRows: Array<Array<string | number>> = [
    ["Field", "Value"],
    ["Reference ID", snapshot.referenceId],
    ["Submitted At", formattedDate],
    ["Contact Name", snapshot.name],
    ["Company", snapshot.company || "—"],
    ["Email", snapshot.email],
    ["Phone", snapshot.phone || "—"],
    ["Total Line Items", snapshot.parts.length],
    ["Additional Notes", snapshot.notes || "—"],
  ];

  const summarySheet = XLSX.utils.aoa_to_sheet(summaryRows);
  summarySheet["!cols"] = [{ wch: 20 }, { wch: 64 }];

  XLSX.utils.book_append_sheet(workbook, partsSheet, "RFQ Parts");
  XLSX.utils.book_append_sheet(workbook, summarySheet, "Request Summary");

  const safeRef = snapshot.referenceId.replace(/[^A-Za-z0-9-_]/g, "") || "ECED-RFQ";
  XLSX.writeFile(workbook, `${safeRef}.xlsx`);
}

export const BULK_PASTE_EXAMPLE = [
  "12345, Connector A, 25",
  "Wire-200, Blue Wire, 100",
  "PN-77, 50, Switch Cap",
].join("\n");
