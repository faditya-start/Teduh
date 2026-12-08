"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";

export interface Me {
  nickname: string;
  className: string;
  treeStage: number;
  practices: number;
  lastCheckIn: { at: string; emotion: string; intensity: number } | null;
  teacher: string;
}

export function useMe() {
  const router = useRouter();
  const [me, setMe] = useState<Me | null>(null);
  const reload = () =>
    fetch("/api/me").then(async (r) => {
      if (r.status === 401) return router.replace("/siswa");
      setMe(await r.json());
    });
  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { me, reload };
}

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ICONS: Record<string, React.ReactNode> = {
  home: <><path {...P} d="M4 11l8-7 8 7" /><path {...P} d="M6 10v9h12v-9" /></>,
  chat: <path {...P} d="M5 6h14a1 1 0 011 1v8a1 1 0 01-1 1h-7l-4 3v-3H5a1 1 0 01-1-1V7a1 1 0 011-1z" />,
  calm: <><circle {...P} cx="12" cy="12" r="8" /><circle {...P} cx="12" cy="12" r="3.5" /></>,
  people: <><circle {...P} cx="9" cy="9" r="3" /><path {...P} d="M3.5 19c.5-3 2.7-5 5.5-5s5 2 5.5 5" /><circle {...P} cx="17" cy="10" r="2.3" /><path {...P} d="M16 14.2c2.4-.3 4 1.3 4.5 4.3" /></>,
  lock: <><rect {...P} x="5" y="11" width="14" height="9" rx="2" /><path {...P} d="M8 11V8a4 4 0 018 0v3" /></>,
};
const TABS = [
  { href: "/siswa/home", icon: "home", label: "Beranda" },
  { href: "/siswa/cerita", icon: "chat", label: "Cerita" },
  { href: "/siswa/latihan", icon: "calm", label: "Tenang" },
  { href: "/siswa/bk", icon: "people", label: "Guru BK" },
  { href: "/siswa/privasi", icon: "lock", label: "Privasi" },
];

export function StudentShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <>
      <main className="wrap">
        <div className="topbar">
          <Link href="/siswa/home" className="brand"><LogoMark /> TEDUH</Link>
        </div>
        {children}
      </main>
      <nav className="nav" aria-label="Menu utama">
        {TABS.map((t) => (
          <Link key={t.href} href={t.href} className={path === t.href ? "on" : ""} aria-current={path === t.href ? "page" : undefined}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[t.icon]}</svg>
            {t.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
