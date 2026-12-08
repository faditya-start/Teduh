/** Ilustrasi hero: dari depan kelas, semua siswa tampak sama; cuaca di atas kepala berbeda-beda. */
export function HeroArt() {
  const kids = [
    { x: 70, w: "sun" }, { x: 140, w: "cloud" }, { x: 210, w: "sun" }, { x: 280, w: "heat" },
    { x: 350, w: "cloud" }, { x: 420, w: "sun" }, { x: 490, w: "cloud" },
  ];
  const icon = (w: string, x: number) =>
    w === "sun" ? (
      <g transform={`translate(${x} 150)`}><circle r="9" fill="#f7c85c" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1="0" y1="-13" x2="0" y2="-17" stroke="#f7c85c" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${a})`} />)}</g>
    ) : w === "cloud" ? (
      <g transform={`translate(${x} 152)`} fill="#b9ccd6"><circle cx="-7" cy="2" r="8" /><circle cx="4" cy="-3" r="10" /><circle cx="13" cy="3" r="7" /><rect x="-14" y="2" width="34" height="9" rx="4" /></g>
    ) : (
      <g transform={`translate(${x} 146)`}>
        <circle r="13" fill="#e8945a" />
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => <line key={a} x1="0" y1="-17" x2="0" y2="-24" stroke="#e8945a" strokeWidth="3" strokeLinecap="round" transform={`rotate(${a})`} />)}
        <g transform="translate(2 18)" fill="#6f7f8a"><circle cx="-8" cy="2" r="7" /><circle cx="2" cy="-2" r="9" /><circle cx="11" cy="3" r="6" /><rect x="-15" y="2" width="33" height="8" rx="4" /></g>
      </g>
    );
  return (
    <svg viewBox="0 0 560 380" role="img" aria-label="Deretan siswa dengan cuaca emosi berbeda di atas kepala, di bawah naungan pohon" width="100%">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fde3c3" /><stop offset="1" stopColor="#f6f1e7" /></linearGradient>
        <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f7d5c" stopOpacity=".22" /><stop offset="1" stopColor="#3f7d5c" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="560" height="380" rx="28" fill="url(#sky)" />
      <circle cx="486" cy="62" r="34" fill="#f6b56b" opacity=".85" />
      <ellipse cx="200" cy="262" rx="260" ry="120" fill="url(#shade)" />
      <path d="M-20 80c40-60 150-86 250-60 70 18 120 6 150-14 40-24 120-8 200 44v-70H-20z" fill="#3f7d5c" />
      <path d="M-20 80c40-60 150-86 250-60" fill="none" stroke="#2b5b42" strokeOpacity=".25" strokeWidth="2" />
      {[20, 80, 140, 200, 260, 320, 380, 440, 500, 560].map((x, i) => <circle key={x} cx={x} cy={64 + (i % 3) * 7} r={30 + (i % 2) * 6} fill={i % 2 ? "#3f7d5c" : "#4c8f6c"} />)}
      <rect x="-20" y="0" width="600" height="60" fill="#3f7d5c" />
      <rect x="0" y="330" width="560" height="50" fill="#e6dcc3" />
      {kids.map((k) => (
        <g key={k.x}>
          {icon(k.w, k.x)}
          <circle cx={k.x} cy="214" r="17" fill="#d9a77a" />
          <path d={`M${k.x - 26} 330 v-58 a26 26 0 0 1 52 0 v58z`} fill={k.w === "heat" ? "#4a6b8a" : "#7aa58f"} />
        </g>
      ))}
    </svg>
  );
}
