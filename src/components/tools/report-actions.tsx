"use client";
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { trackEvent } from "@/src/lib/analytics";
import { emailToolReport, type ReportEmailState } from "@/src/app/actions";

type Gate = { magnet: string; answers: string; title: string };

/** Email capture for the full report. Download and print unlock after a successful send. */
function ReportEmailGate({
  tool,
  gate,
  onUnlock,
}: {
  tool: string;
  gate: Gate;
  onUnlock: (message: string) => void;
}) {
  const [state, action, pending] = useActionState<ReportEmailState, FormData>(emailToolReport, {
    success: false,
    message: "",
  });
  useEffect(() => {
    if (state.success) trackEvent("lead_magnet_signup", { tool, magnet: gate.magnet });
    if (state.success || state.unlock) onUnlock(state.message);
  }, [state.success, state.unlock, state.message, tool, gate.magnet, onUnlock]);
  return (
    <form action={action} className="lab-card" aria-label={gate.title}>
      <h3>{gate.title}</h3>
      <p className="lab-muted">
        The summary above is free. Enter your work email and we will send the
        full planning report, with the phase plan and budget assumptions, so
        you can share it with your team. Our team gets a copy too, so we can
        answer questions about it.
      </p>
      <input type="hidden" name="answers" value={gate.answers} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <label>
        Work email
        <input type="email" name="email" required autoComplete="email" maxLength={254} />
      </label>
      <label>
        Name (optional)
        <input type="text" name="name" autoComplete="name" maxLength={120} />
      </label>
      <label>
        Company (optional)
        <input type="text" name="company" autoComplete="organization" maxLength={160} />
      </label>
      <button type="submit" className="lab-button" disabled={pending}>
        {pending ? "Sending…" : "Email me the report"}
      </button>
      <p role="status">{state.message}</p>
      <p className="lab-muted">One email with your report. No mailing list.</p>
    </form>
  );
}

export function ReportActions({
  tool,
  report,
  cta,
  inputs,
  results,
  gate,
}: {
  tool: string;
  report: string;
  cta: string;
  inputs: object;
  results: object;
  gate?: Gate;
}) {
  const [message, setMessage] = useState("");
  const [unlocked, setUnlocked] = useState(!gate);
  const [gateMessage, setGateMessage] = useState("");
  function saveContext() {
    trackEvent("tool_consultation_click", { tool });
    try {
      sessionStorage.setItem(
        "stellix-lab-report",
        JSON.stringify({
          tool,
          report,
          inputs: JSON.stringify(inputs),
          results: JSON.stringify(results),
          createdAt: Date.now(),
        }),
      );
    } catch {
      /* Contact form remains available without browser storage. */
    }
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob([report], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `stellix-${tool}-report.txt`;
    a.click();
    URL.revokeObjectURL(url);
    trackEvent("tool_report_download", { tool });
    setMessage("Report downloaded. Use Print / save PDF for a PDF copy.");
  }
  return (
    <>
      {unlocked && <pre className="lab-print-report">{report}</pre>}
      {gate && !unlocked && (
        <ReportEmailGate
          tool={tool}
          gate={gate}
          onUnlock={(msg) => {
            setGateMessage(msg);
            setUnlocked(true);
          }}
        />
      )}
      <div className="lab-report-actions">
        <p>
          Your results are available now. Sharing them with our team is
          optional.
        </p>
        <div className="lab-actions">
          {unlocked && (
            <>
              <button
                type="button"
                className="lab-button secondary"
                onClick={download}
              >
                Download report
              </button>
              <button
                type="button"
                className="lab-button secondary"
                onClick={() => {
                  trackEvent("tool_report_print", { tool });
                  window.print();
                }}
              >
                Print / save PDF
              </button>
            </>
          )}
          <Link
            className="lab-button"
            href={`/contact?tool=${encodeURIComponent(tool)}`}
            onClick={saveContext}
          >
            {cta}
          </Link>
        </div>
        <p className="lab-muted">
          Inputs stay in this browser until you choose to request the report
          by email or submit the contact form. Analytics events contain tool names and actions, not your
          inputs.
        </p>
        <p role="status">{message || gateMessage}</p>
      </div>
    </>
  );
}
