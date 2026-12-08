export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect x="21" y="26" width="6" height="16" rx="3" fill="#8a6b4a" />
      <path d="M5 28c0-12 8-20 19-20s19 8 19 20c0 3-2 4-4 3-4-2-9-3-15-3s-11 1-15 3c-2 1-4 0-4-3z" fill="#3f7d5c" />
    </svg>
  );
}
