"use client";
import { useState } from "react";
import { useScreenContext } from "../hooks/useScreenContext";

export default function ScreenContextPanel({ connected, sendEvent: _sendEvent }: {
  connected: boolean;
  sendEvent: (event: any) => void;
}) {
  const { video, sharing, start, stop } = useScreenContext();
  const [error, setError] = useState("");
  return <aside className="w-64 shrink-0 overflow-auto rounded-lg bg-white p-3">
    <h2 className="font-semibold">Screen context</h2>
    <p className="text-sm">Preview stays on your device. Share only a synthetic demo window without credentials.</p>
    <video ref={video} muted playsInline className="my-2 w-full rounded bg-black" />
    <button className="rounded border px-3 py-1" onClick={async () => {
      setError("");
      if (sharing) stop();
      else try { await start(); } catch { setError("Screen sharing was unavailable or cancelled."); }
    }}>{sharing ? "Stop sharing" : "Choose screen"}</button>
    <p className="text-xs mt-2">{connected ? "Voice session connected" : "Voice session disconnected"}</p>
    {error && <p role="alert">{error}</p>}
  </aside>;
}
