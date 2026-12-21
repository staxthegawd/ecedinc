import { NextResponse } from "next/server";
import {
  buildCustomerConfirmationEmailHtml,
  buildInternalRfqEmailHtml,
  type RfqEmailPayload,
} from "@/lib/rfq-email";

export const runtime = "nodejs";

const SAMPLE_PREVIEW_PAYLOAD: RfqEmailPayload = {
  referenceId: "ECED-20261221-A7K4",
  submittedAt: "2026-12-21T15:10:00.000Z",
  name: "Sarah Jenkins",
  company: "Northstar Avionics & Defense Systems",
  email: "s.jenkins@northstar-avionics.example",
  phone: "(610) 555-0148",
  notes:
    "Please include AS9120B Certificate of Conformance, full OEM traceability, and lead time for Lot 24-B.\nMIL-DTL-38999 Series III Rev L required. Target dock date: 3 weeks ARO.",
  parts: [
    {
      partNumber: "MS14182L14",
      description: "MIL-SPEC High-Strength Aerospace Fastener / Bolt",
      quantity: "250",
    },
    {
      partNumber: "D38999/26WD35PN",
      description: "MIL-DTL-38999 Series III Circular Plug Connector, 37-Pin",
      quantity: "40",
    },
    {
      partNumber: "M22759/32-20-9",
      description:
        "Cross-Linked ETFE Aerospace Hook-Up Wire, 20 AWG White (ft)",
      quantity: "5,000",
    },
  ],
};

export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return new NextResponse("Not Found", { status: 404 });
  }

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") === "customer" ? "customer" : "internal";

  const html =
    type === "customer"
      ? buildCustomerConfirmationEmailHtml(SAMPLE_PREVIEW_PAYLOAD)
      : buildInternalRfqEmailHtml(SAMPLE_PREVIEW_PAYLOAD);

  return new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
