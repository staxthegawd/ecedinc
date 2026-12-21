"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { RfqDialog } from "./rfq-dialog";
import {
  createLineItem,
  type ParsedPartRow,
  type RfqLineItem,
} from "./rfq-utils";

export interface RfqPrefill {
  partNumber?: string;
  description?: string;
  quantity?: string;
  notes?: string;
}

export interface RfqContextValue {
  isOpen: boolean;
  openRfq: (prefill?: RfqPrefill) => void;
  closeRfq: () => void;
  addPrefilledPart: (part: {
    partNumber: string;
    description?: string;
    quantity?: string;
  }) => void;
  pendingPartCount: number;
}

const RfqContext = createContext<RfqContextValue | null>(null);

function isRowEmpty(item: RfqLineItem): boolean {
  return (
    item.partNumber.trim() === "" &&
    item.description.trim() === "" &&
    item.quantity.trim() === ""
  );
}

function mergePartsIntoLineItems(
  existing: RfqLineItem[],
  incoming: ParsedPartRow[]
): RfqLineItem[] {
  if (incoming.length === 0) {
    return existing;
  }

  const next = [...existing];
  let incomingStart = 0;

  // Fill the first row if it is completely blank
  if (next.length > 0 && isRowEmpty(next[0])) {
    const first = incoming[0];
    next[0] = {
      ...next[0],
      partNumber: first.partNumber,
      description: first.description,
      quantity: first.quantity,
    };
    incomingStart = 1;
  }

  for (let i = incomingStart; i < incoming.length; i += 1) {
    const row = incoming[i];
    next.push(createLineItem(row.partNumber, row.description, row.quantity));
  }

  return next;
}

export function RfqProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [lineItems, setLineItems] = useState<RfqLineItem[]>(() => [
    createLineItem(),
  ]);
  const [notes, setNotes] = useState("");
  const [prefillMessage, setPrefillMessage] = useState<string | null>(null);

  const upsertPrefilledPart = useCallback(
    (part: {
      partNumber?: string;
      description?: string;
      quantity?: string;
    }) => {
      const partNumber = part.partNumber?.trim() ?? "";
      const description = part.description?.trim() ?? "";
      const quantity = part.quantity?.trim() ?? "";

      if (!partNumber && !description) {
        return;
      }

      setLineItems((prev) => {
        const alreadyExists = prev.some(
          (item) =>
            partNumber !== "" &&
            item.partNumber.trim().toLowerCase() === partNumber.toLowerCase() &&
            (description === "" ||
              item.description.trim().toLowerCase() ===
                description.toLowerCase())
        );

        if (alreadyExists) {
          return prev;
        }

        const blankIdx = prev.findIndex(isRowEmpty);
        if (blankIdx >= 0) {
          const copy = [...prev];
          copy[blankIdx] = {
            ...copy[blankIdx],
            partNumber,
            description,
            quantity,
          };
          return copy;
        }

        return [...prev, createLineItem(partNumber, description, quantity)];
      });
    },
    []
  );

  const openRfq = useCallback(
    (prefill?: RfqPrefill) => {
      if (prefill) {
        const hasPart = Boolean(
          prefill.partNumber?.trim() || prefill.description?.trim()
        );

        if (hasPart) {
          upsertPrefilledPart({
            partNumber: prefill.partNumber,
            description: prefill.description,
            quantity: prefill.quantity,
          });
          const label = prefill.partNumber?.trim() || prefill.description?.trim();
          setPrefillMessage(
            label
              ? `Pre-filled "${label}" in your parts list. Enter quantity or add additional items below.`
              : null
          );
        } else {
          setPrefillMessage(null);
        }

        if (prefill.notes?.trim()) {
          const incomingNote = prefill.notes.trim();
          setNotes((prev) => {
            if (!prev.trim()) {
              return incomingNote;
            }
            if (prev.includes(incomingNote)) {
              return prev;
            }
            return `${prev.trim()}\n${incomingNote}`;
          });
        }
      } else {
        setPrefillMessage(null);
      }

      setIsOpen(true);
    },
    [upsertPrefilledPart]
  );

  const closeRfq = useCallback(() => {
    setIsOpen(false);
  }, []);

  const addPrefilledPart = useCallback(
    (part: { partNumber: string; description?: string; quantity?: string }) => {
      upsertPrefilledPart(part);
    },
    [upsertPrefilledPart]
  );

  const handleAddLineItem = useCallback(() => {
    setLineItems((prev) => [...prev, createLineItem()]);
  }, []);

  const handleUpdateLineItem = useCallback(
    (
      id: string,
      field: "partNumber" | "description" | "quantity",
      value: string
    ) => {
      setLineItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, [field]: value } : item
        )
      );
    },
    []
  );

  const handleRemoveLineItem = useCallback((id: string) => {
    setLineItems((prev) => {
      if (prev.length <= 1) {
        return [createLineItem()];
      }
      return prev.filter((item) => item.id !== id);
    });
  }, []);

  const handleBulkImportParts = useCallback((parts: ParsedPartRow[]) => {
    setLineItems((prev) => mergePartsIntoLineItems(prev, parts));
    setPrefillMessage(null);
  }, []);

  const handleResetQuote = useCallback(() => {
    setLineItems([createLineItem()]);
    setNotes("");
    setPrefillMessage(null);
  }, []);

  const pendingPartCount = useMemo(
    () =>
      lineItems.filter(
        (item) =>
          item.partNumber.trim() !== "" || item.description.trim() !== ""
      ).length,
    [lineItems]
  );

  const contextValue = useMemo<RfqContextValue>(
    () => ({
      isOpen,
      openRfq,
      closeRfq,
      addPrefilledPart,
      pendingPartCount,
    }),
    [isOpen, openRfq, closeRfq, addPrefilledPart, pendingPartCount]
  );

  return (
    <RfqContext.Provider value={contextValue}>
      {children}
      <RfqDialog
        open={isOpen}
        onOpenChange={setIsOpen}
        lineItems={lineItems}
        notes={notes}
        onNotesChange={setNotes}
        onAddLineItem={handleAddLineItem}
        onUpdateLineItem={handleUpdateLineItem}
        onRemoveLineItem={handleRemoveLineItem}
        onBulkImportParts={handleBulkImportParts}
        onResetQuote={handleResetQuote}
        prefillMessage={prefillMessage}
        onDismissPrefillMessage={() => setPrefillMessage(null)}
      />
    </RfqContext.Provider>
  );
}

export function useRfq(): RfqContextValue {
  const ctx = useContext(RfqContext);
  if (!ctx) {
    throw new Error("useRfq must be used within an RfqProvider");
  }
  return ctx;
}
