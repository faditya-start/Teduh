"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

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

const TABS = [
  { href: "/siswa/home", icon: "🌱", label: "Beranda" },
  { href: "/siswa/cerita", icon: "💬", label: "Cerita" },
  { href: "/siswa/latihan", icon: "🫧", label: "Tenang" },
  { href: "/siswa/bk", icon: "🤝", label: "Guru BK" },
  { href: "/siswa/privasi", icon: "🔒", label: "Privasi" },
];

export function StudentShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <>
      <main className="wrap">{children}</main>
      <nav className="nav" aria-label="Menu utama">
        {TABS.map((t) => (
          <Link key={t.href} href={t.href} className={path === t.href ? "on" : ""} aria-current={path === t.href ? "page" : undefined}>
            <span aria-hidden>{t.icon}</span>
            {t.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
