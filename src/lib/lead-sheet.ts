/**
 * Copies each contact form enquiry to the "Stellix Soft leads" Google Sheet
 * through a Google Apps Script web app (docs/lead-sheet-apps-script.md).
 * Does nothing unless LEAD_SHEET_WEBHOOK_URL is set. Never throws: email stays the
 * source of truth and a sheet failure must not lose or block a lead.
 */
export interface LeadSheetRow {
  date: string;
  name: string;
  company: string;
  email: string;
  source: string;
  heardFrom: string;
  need: string;
  budget: string;
  status: string;
  notes: string;
}

export function buildLeadSheetPayload(row: LeadSheetRow, secret: string) {
  const clip = (v: string) => (v || "").replace(/^[=+\-@]/, "'$&").slice(0, 2000);
  return {
    secret,
    row: [
      row.date,
      clip(row.name),
      clip(row.company),
      clip(row.email),
      row.source,
      clip(row.heardFrom),
      clip(row.need),
      clip(row.budget),
      row.status,
      "",
      "",
      clip(row.notes),
    ],
  };
}

export async function appendLeadToSheet(row: LeadSheetRow): Promise<void> {
  const url = process.env.LEAD_SHEET_WEBHOOK_URL;
  if (!url) return;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildLeadSheetPayload(row, process.env.LEAD_SHEET_SECRET || "")),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.warn("Lead sheet append failed", res.status);
  } catch (e) {
    console.warn("Lead sheet append error", e);
  }
}
