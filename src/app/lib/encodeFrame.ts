export function encodeFrame(video: HTMLVideoElement, budget = 180_000): string {
  if (!video.videoWidth || !video.videoHeight) throw new Error("Preview is not ready.");
  const canvas = document.createElement("canvas");
  let scale = Math.min(1, 1280 / video.videoWidth, 720 / video.videoHeight);
  for (let pass = 0; pass < 5; pass++) {
    canvas.width = Math.max(1, Math.floor(video.videoWidth * scale));
    canvas.height = Math.max(1, Math.floor(video.videoHeight * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable.");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.85, 0.65, 0.45, 0.3]) {
      const image = canvas.toDataURL("image/jpeg", quality);
      if (image.length <= budget) return image;
    }
    scale *= 0.75;
  }
  throw new Error("Could not fit frame into the payload budget.");
}
