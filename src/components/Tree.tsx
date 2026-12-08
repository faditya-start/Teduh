/** Pohon Rasa: tahap 0..6. Hanya tumbuh; tidak pernah menyusut atau layu. */
export function Tree({ stage }: { stage: number }) {
  const s = Math.max(0, Math.min(6, stage));
  const trunkH = 20 + s * 14;
  const r = 14 + s * 11;
  return (
    <svg viewBox="0 0 200 180" role="img" aria-label={`Pohon Rasa tahap ${s} dari 6`} width="100%" style={{ maxHeight: 180 }}>
      <ellipse cx="100" cy="168" rx="60" ry="8" fill="#e3dccb" />
      <rect x="93" y={168 - trunkH} width="14" height={trunkH} rx="6" fill="#8a6b4a" />
      {s === 0 ? (
        <circle cx="100" cy="158" r="7" fill="#3f7d5c" />
      ) : (
        <>
          <circle cx="100" cy={168 - trunkH - r * 0.4} r={r} fill="#3f7d5c" />
          {s >= 3 && <circle cx={100 - r * 0.7} cy={168 - trunkH} r={r * 0.6} fill="#4c8f6c" />}
          {s >= 3 && <circle cx={100 + r * 0.7} cy={168 - trunkH} r={r * 0.6} fill="#4c8f6c" />}
          {s >= 5 && <circle cx={100 - r * 0.3} cy={168 - trunkH - r * 0.8} r="5" fill="#e8945a" />}
          {s >= 6 && <circle cx={100 + r * 0.4} cy={168 - trunkH - r * 0.2} r="5" fill="#e8945a" />}
        </>
      )}
    </svg>
  );
}
