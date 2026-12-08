"use client";
/** Bunyi peringatan via WebAudio (perlu 1 klik untuk mengaktifkan di browser). */
let ctx: AudioContext | null = null;
export function enableSound() {
  ctx = ctx ?? new AudioContext();
  void ctx.resume();
}
export function beep() {
  if (!ctx) return;
  [880, 660, 880].forEach((f, i) => {
    const o = ctx!.createOscillator();
    const g = ctx!.createGain();
    o.frequency.value = f;
    g.gain.value = 0.15;
    o.connect(g).connect(ctx!.destination);
    o.start(ctx!.currentTime + i * 0.25);
    o.stop(ctx!.currentTime + i * 0.25 + 0.18);
  });
}
