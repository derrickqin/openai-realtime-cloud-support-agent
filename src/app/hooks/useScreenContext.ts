"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export function useScreenContext() {
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const mounted = useRef(true);
  const [sharing, setSharing] = useState(false);
  const stop = useCallback(() => {
    const current = stream.current;
    stream.current = null;
    current?.getTracks().forEach(track => track.stop());
    if (video.current) video.current.srcObject = null;
    if (mounted.current) setSharing(false);
  }, []);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; stop(); };
  }, [stop]);
  const start = useCallback(async () => {
    if (stream.current) return;
    const capture = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
    if (!mounted.current || stream.current) {
      capture.getTracks().forEach(track => track.stop());
      return;
    }
    stream.current = capture;
    capture.getVideoTracks()[0]?.addEventListener("ended", stop, { once: true });
    if (video.current) {
      video.current.srcObject = capture;
      await video.current.play().catch(() => {});
    }
    setSharing(true);
  }, [stop]);
  return { video, sharing, start, stop };
}
