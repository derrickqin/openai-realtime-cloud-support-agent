"use client";
import { useState } from "react";
import { useTranscript } from "../contexts/TranscriptContext";

export default function CaseSummaryPanel() {
  const { transcriptItems } = useTranscript();
  const [draft, setDraft] = useState("");
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return <section className="bg-white rounded p-3 mt-2">
    <h2 className="font-semibold">Support handoff</h2>
    <p className="text-xs">Review and redact the transcript before sending it for summarisation.</p>
    <button className="border rounded p-1" onClick={() => {
      setDraft(transcriptItems.filter(i => i.type === "MESSAGE" && !i.isHidden)
        .map(i => i.role + ": " + (i.title ?? "")).join("\n").slice(-16000));
      setResult("");
    }}>Prepare transcript</button>
    <textarea aria-label="Redacted transcript" className="w-full border my-2 text-xs" rows={6}
      value={draft} onChange={e => setDraft(e.target.value)} maxLength={16000} />
    <button className="border rounded p-1 disabled:opacity-40" disabled={busy || !draft.trim()} onClick={async () => {
      setBusy(true); setError(""); setResult("");
      try {
        const res = await fetch("/api/cloud-assist", { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ task: "summarize", text: draft }) });
        if (!res.ok) throw new Error("Summary request failed.");
        setResult((await res.json()).result);
      } catch { setError("Summary unavailable."); } finally { setBusy(false); }
    }}>{busy ? "Generating…" : "Generate summary"}</button>
    {error && <p role="alert">{error}</p>}
    {result && <><textarea aria-label="Editable case summary" rows={8} className="w-full border text-xs" value={result}
      onChange={e => setResult(e.target.value)} />
      <button className="underline" onClick={() => {
        const url = URL.createObjectURL(new Blob([result], { type: "text/markdown" }));
        const a = document.createElement("a"); a.href = url; a.download = "support-handoff.md"; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }}>Download Markdown</button></>}
  </section>;
}
