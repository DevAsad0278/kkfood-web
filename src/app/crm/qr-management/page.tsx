"use client";

import { useState, useEffect } from "react";
import { Copy, Check, Printer, QrCode, Share2 } from "lucide-react";
import { CrmShell } from "@/components/CrmShell";

const TABLES = [
  { id: "T-01", label: "Table 1" },
  { id: "T-02", label: "Table 2" },
  { id: "T-03", label: "Table 3" },
  { id: "T-04", label: "Table 4" },
  { id: "T-05", label: "Table 5" },
];

export default function CrmQrManagementPage() {
  const [origin, setOrigin] = useState("http://localhost:3000");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const copyLink = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const qrImageUrl = (url: string) =>
    `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
      url
    )}`;

  const generalUrl = `${origin}/`;

  return (
    <CrmShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-brand-text">
              QR Code Management
            </h1>
            <p className="text-sm text-brand-muted">
              Scan table QR codes for automatic Dine-In table detection, or
              share the general app QR.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700"
          >
            <Printer className="h-4 w-4" /> Print All QRs
          </button>
        </div>

        {/* General Shareable App QR */}
        <div className="rounded-2xl border-2 border-brand-primary/30 bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <img
              src={qrImageUrl(generalUrl)}
              alt="General App QR Code"
              className="h-40 w-40 rounded-xl border border-brand-border p-2"
            />
            <div className="flex-1 space-y-2 text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-brand-primary">
                <Share2 className="h-3.5 w-3.5" /> General App QR (Shareable)
              </span>
              <h2 className="text-xl font-extrabold text-brand-text">
                K.K Fast Food — Online Ordering App
              </h2>
              <p className="text-sm text-brand-muted">
                Share this QR code on social media, flyers, or takeaway boxes so
                customers can order Delivery or Pickup.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2 sm:justify-start">
                <code className="rounded-lg bg-brand-background px-3 py-1.5 text-xs font-semibold text-brand-text">
                  {generalUrl}
                </code>
                <button
                  type="button"
                  onClick={() => copyLink("general", generalUrl)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border px-3 py-1.5 text-xs font-bold hover:bg-brand-background"
                >
                  {copiedId === "general" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-green-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy Link
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Table QR Codes */}
        <div>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold text-brand-text">
            <QrCode className="h-5 w-5 text-brand-primary" />
            Dine-In Table QR Codes (5 Tables)
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TABLES.map((table) => {
              const tableUrl = `${origin}/?table=${table.id}`;
              return (
                <div
                  key={table.id}
                  className="flex flex-col items-center rounded-2xl border border-brand-border bg-white p-5 text-center shadow-sm"
                >
                  <span className="rounded-full bg-brand-primary px-3 py-1 text-xs font-extrabold text-white">
                    {table.label} ({table.id})
                  </span>
                  <img
                    src={qrImageUrl(tableUrl)}
                    alt={`${table.label} QR Code`}
                    className="my-4 h-44 w-44 rounded-xl border border-brand-border p-2"
                  />
                  <p className="text-xs text-brand-muted">{tableUrl}</p>
                  <button
                    type="button"
                    onClick={() => copyLink(table.id, tableUrl)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-brand-border px-4 py-2 text-xs font-bold hover:bg-brand-background"
                  >
                    {copiedId === table.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-green-600" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy Table Link
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </CrmShell>
  );
}
