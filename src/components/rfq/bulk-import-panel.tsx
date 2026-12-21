"use client";

import {
  AlertCircle,
  ArrowLeft,
  Check,
  FileSpreadsheet,
  Sparkles,
  Table2,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useId, useMemo, useRef, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  BULK_PASTE_EXAMPLE,
  type ParsedPartRow,
  parsePastedText,
  parseSpreadsheetBuffer,
} from "./rfq-utils";

const ACCEPTED_EXTENSIONS = [".xlsx", ".xls", ".csv"] as const;

export interface BulkImportPanelProps {
  onImport: (parts: ParsedPartRow[]) => void;
  onCancel: () => void;
}

export function BulkImportPanel({ onImport, onCancel }: BulkImportPanelProps) {
  const fileInputId = useId();
  const pasteAreaId = useId();
  const skipHeaderId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [pastedText, setPastedText] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [uploadedBuffer, setUploadedBuffer] = useState<ArrayBuffer | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [skipHeaderRow, setSkipHeaderRow] = useState(false);
  const [excludedIndices, setExcludedIndices] = useState<Set<number>>(
    () => new Set()
  );

  const { rawParsedRows, parseError } = useMemo(() => {
    if (uploadedBuffer) {
      try {
        const rows = parseSpreadsheetBuffer(uploadedBuffer, skipHeaderRow);
        if (rows.length === 0) {
          return {
            rawParsedRows: [] as ParsedPartRow[],
            parseError:
              "No valid part rows were found in the uploaded spreadsheet. Check that the first sheet contains part numbers.",
          };
        }
        return { rawParsedRows: rows, parseError: null };
      } catch {
        return {
          rawParsedRows: [] as ParsedPartRow[],
          parseError:
            "Unable to read this file. Please upload a valid .xlsx, .xls, or .csv spreadsheet.",
        };
      }
    }

    if (pastedText.trim()) {
      return {
        rawParsedRows: parsePastedText(pastedText, skipHeaderRow),
        parseError: null,
      };
    }

    return { rawParsedRows: [] as ParsedPartRow[], parseError: null };
  }, [uploadedBuffer, pastedText, skipHeaderRow]);

  const activeRows = useMemo(
    () =>
      rawParsedRows
        .map((row, index) => ({ row, index }))
        .filter(({ index }) => !excludedIndices.has(index)),
    [rawParsedRows, excludedIndices]
  );

  const activeError = fileError ?? parseError;

  async function processSelectedFile(file: File) {
    setFileError(null);
    setExcludedIndices(new Set());

    const lowerName = file.name.toLowerCase();
    const isAccepted = ACCEPTED_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext)
    );

    if (!isAccepted) {
      setUploadedFileName(null);
      setUploadedBuffer(null);
      setFileError(
        "Unsupported file format. Please select an Excel (.xlsx, .xls) or CSV (.csv) file."
      );
      return;
    }

    try {
      const buffer = await file.arrayBuffer();
      setUploadedFileName(file.name);
      setUploadedBuffer(buffer);
      setPastedText("");
    } catch {
      setUploadedFileName(null);
      setUploadedBuffer(null);
      setFileError(
        "Could not read the selected file. Please check permissions or try another file."
      );
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      void processSelectedFile(file);
    }
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      void processSelectedFile(file);
    }
  }

  function handleClearFile() {
    setUploadedFileName(null);
    setUploadedBuffer(null);
    setFileError(null);
    setExcludedIndices(new Set());
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handlePasteChange(value: string) {
    setPastedText(value);
    setExcludedIndices(new Set());
    if (value.trim() && uploadedBuffer) {
      setUploadedFileName(null);
      setUploadedBuffer(null);
      setFileError(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  function handleLoadExample() {
    handleClearFile();
    setSkipHeaderRow(false);
    setPastedText(BULK_PASTE_EXAMPLE);
  }

  function handleRemovePreviewRow(originalIndex: number) {
    setExcludedIndices((prev) => {
      const next = new Set(prev);
      next.add(originalIndex);
      return next;
    });
  }

  function handleImportClick() {
    if (activeRows.length === 0) {
      return;
    }
    onImport(activeRows.map(({ row }) => row));
  }

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-border bg-surface-subtle p-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">
              Upload a BOM spreadsheet or paste your parts list
            </p>
            <p className="text-xs text-muted-foreground">
              Columns can be in any order. Part numbers, descriptions, and
              quantities (including comma-formatted numbers) are detected
              automatically.
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleLoadExample}
            className="self-start sm:self-center"
          >
            <Sparkles className="size-3.5" aria-hidden="true" />
            Load Example
          </Button>
        </div>
      </div>

      {/* File Upload Dropzone */}
      <div className="space-y-2">
        <Label htmlFor={fileInputId} className="text-sm font-semibold">
          Upload Spreadsheet (.xlsx, .xls, .csv)
        </Label>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "relative flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-5 text-center transition-colors",
            isDragging
              ? "border-primary bg-accent/60"
              : "border-border bg-surface-subtle/60 hover:border-primary/50"
          )}
        >
          <input
            ref={fileInputRef}
            id={fileInputId}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileChange}
            className="sr-only"
            aria-describedby={`${fileInputId}-hint`}
          />
          <div className="flex size-10 items-center justify-center rounded-full bg-accent text-primary">
            <FileSpreadsheet className="size-5" aria-hidden="true" />
          </div>
          {uploadedFileName ? (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Badge variant="accent" className="font-mono text-xs">
                {uploadedFileName}
              </Badge>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleClearFile}
                aria-label="Remove uploaded spreadsheet"
              >
                <X className="size-3.5" aria-hidden="true" />
                Remove File
              </Button>
            </div>
          ) : (
            <>
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-foreground">
                  Drag and drop an Excel or CSV file here
                </p>
                <p
                  id={`${fileInputId}-hint`}
                  className="text-xs text-muted-foreground"
                >
                  Supports .xlsx, .xls, and .csv workbooks
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="size-3.5" aria-hidden="true" />
                Choose File
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Or Paste Data
        </span>
        <Separator className="flex-1" />
      </div>

      {/* Paste Data Textarea */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor={pasteAreaId} className="text-sm font-semibold">
            Paste Rows from Excel, Google Sheets, or CSV
          </Label>
          {pastedText.trim() ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => handlePasteChange("")}
            >
              Clear
            </Button>
          ) : null}
        </div>
        <Textarea
          id={pasteAreaId}
          rows={5}
          value={pastedText}
          onChange={(e) => handlePasteChange(e.target.value)}
          placeholder={
            "Paste tab, comma, or semicolon separated rows here...\n12345, Connector A, 25\nWire-200, Blue Wire, 100\nPN-77, 50, Switch Cap"
          }
          className="font-mono text-xs leading-relaxed"
          aria-describedby={`${pasteAreaId}-example`}
        />
        <div
          id={`${pasteAreaId}-example`}
          className="flex flex-col gap-2 rounded-md border border-border bg-surface-subtle px-3 py-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="space-y-0.5">
            <span className="font-semibold text-foreground">
              Supported examples:
            </span>{" "}
            <span className="font-mono">
              12345, Connector A, 25 | Wire-200, Blue Wire, 100 | PN-77, 50,
              Switch Cap
            </span>
          </div>
          <label
            htmlFor={skipHeaderId}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 text-xs font-medium text-foreground"
          >
            <input
              id={skipHeaderId}
              type="checkbox"
              checked={skipHeaderRow}
              onChange={(e) => {
                setSkipHeaderRow(e.target.checked);
                setExcludedIndices(new Set());
              }}
              className="size-4 rounded border-input accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            Skip header row
          </label>
        </div>
      </div>

      {activeError ? (
        <Alert variant="destructive">
          <AlertCircle className="size-4" aria-hidden="true" />
          <AlertTitle>Import Error</AlertTitle>
          <AlertDescription>{activeError}</AlertDescription>
        </Alert>
      ) : null}

      {/* Live Parsed Preview Table */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Table2 className="size-4 text-primary" aria-hidden="true" />
            <h4 className="font-display text-sm font-bold text-foreground">
              Parsed Preview
            </h4>
          </div>
          <div role="status" aria-live="polite">
            <Badge variant={activeRows.length > 0 ? "success" : "secondary"}>
              {activeRows.length}{" "}
              {activeRows.length === 1 ? "part ready" : "parts ready"}
            </Badge>
          </div>
        </div>

        {activeRows.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-surface-subtle/50 px-4 py-8 text-center">
            <Table2
              className="size-6 text-muted-foreground/70"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-foreground">
              No parts parsed yet
            </p>
            <p className="max-w-md text-xs text-muted-foreground">
              Upload a spreadsheet above or paste rows separated by tabs,
              commas, or semicolons to preview detected part numbers,
              descriptions, and quantities before importing.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-border bg-background">
            <ScrollArea className="max-h-56">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="sticky top-0 z-10 border-b border-border bg-surface-subtle text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 font-mono font-semibold">#</th>
                    <th className="px-3 py-2 font-semibold">Part Number</th>
                    <th className="px-3 py-2 font-semibold">Description</th>
                    <th className="px-3 py-2 font-semibold">Qty</th>
                    <th className="px-3 py-2 text-right font-semibold">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {activeRows.map(({ row, index }, displayIdx) => (
                    <tr
                      key={`${index}-${row.partNumber}`}
                      className="transition-colors hover:bg-surface-subtle/60"
                    >
                      <td className="px-3 py-2 font-mono text-muted-foreground">
                        {displayIdx + 1}
                      </td>
                      <td className="px-3 py-2 font-mono font-semibold text-foreground">
                        {row.partNumber}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {row.description || (
                          <span className="italic opacity-70">—</span>
                        )}
                      </td>
                      <td className="px-3 py-2 font-mono text-foreground">
                        {row.quantity || (
                          <span className="italic text-muted-foreground opacity-70">
                            —
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-right">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemovePreviewRow(index)}
                          aria-label={`Remove parsed row ${displayIdx + 1}: ${row.partNumber}`}
                          className="size-7 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollArea>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="button" variant="outline" onClick={onCancel}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Quote Form
        </Button>
        <Button
          type="button"
          onClick={handleImportClick}
          disabled={activeRows.length === 0}
        >
          <Check className="size-4" aria-hidden="true" />
          {activeRows.length > 0
            ? `Import ${activeRows.length} ${
                activeRows.length === 1 ? "Part" : "Parts"
              } into Quote`
            : "Import Parts into Quote"}
        </Button>
      </div>
    </div>
  );
}
