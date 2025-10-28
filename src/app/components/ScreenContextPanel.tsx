"use client";
import { useEffect, useState } from "react";
import { useScreenContext } from "../hooks/useScreenContext";
import { encodeFrame } from "../lib/encodeFrame";

export default function ScreenContextPanel({ connected, sendEvent }: {
  connected: boolean;
  sendEvent: (event: any) => void;
}) {
  const { video, sharing, start, stop } = useScreenContext();
  const [error, setError] = useState("");
  const [frame, setFrame] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    if (!sharing) { setFrame(null); setSent(false); }
  }, [sharing]);
  return <aside className="w-64 shrink-0 overflow-auto rounded-lg bg-white p-3">
    <h2 className="font-semibold">Screen context</h2>
    <p className="text-sm">Use synthetic demo windows only. Capturing stays local until you explicitly send a frame to OpenAI.</p>
    <video ref={video} muted playsInline className="my-2 w-full rounded bg-black" />
    <button className="rounded border px-3 py-1" onClick={async () => {
      setError("");
      if (sharing) stop();
      else try { await start(); } catch { setError("Screen sharing was unavailable or cancelled."); }
    }}>{sharing ? "Stop sharing" : "Choose screen"}</button>
    <button disabled={!sharing} className="m-1 rounded border px-2 py-1 disabled:opacity-40" onClick={() => {
      setError(""); setSent(false);
      try { if (video.current) setFrame(encodeFrame(video.current)); }
      catch (e) { setError(e instanceof Error ? e.message : "Capture failed."); }
    }}>Capture frame</button>
    {frame && <div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={frame} alt="Review captured frame before sending" className="w-full rounded" />
      <button disabled={!connected || sent} className="rounded border p-1 disabled:opacity-40" onClick={() => {
        try {
          sendEvent({ type: "conversation.item.create", item: { type: "message", role: "user", content: [{ type: "input_image", image_url: frame }] } });
          setSent(true); setError("");
        } catch { setError("Frame transmission failed."); }
      }}>{sent ? "Frame submitted" : "Send frame to voice agent"}</button>
      <a className="block underline text-sm" href={frame} download="demo-frame.jpg">Download locally</a>
      <button className="underline text-sm" onClick={() => { setFrame(null); setSent(false); }}>Discard</button>
    </div>}
    <p className="text-xs mt-2">After submitting, ask the voice agent about the image. No automatic response is triggered.</p>
    {error && <p role="alert">{error}</p>}
  </aside>;
}
