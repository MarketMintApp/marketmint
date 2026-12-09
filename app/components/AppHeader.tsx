"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function isActivePath(pathname: string, target: string) {
  if (target === "/") return pathname === "/";
  return pathname === target || pathname.startsWith(`${target}/`);
}

export default function AppHeader() {
  const pathname = usePathname();

  function navClass(path: string) {
    const active = isActivePath(pathname, path);
    return `
      px-3 py-1.5 rounded-full text-sm transition font-medium
      ${active ? "bg-emerald-600/20 text-emerald-300" : "text-slate-300"}
      hover:bg-emerald-600/10 hover:text-emerald-300
    `;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-xl border border-emerald-500/60 bg-emerald-500/10 text-[12px] font-semibold text-emerald-300">
            MM
          </div>
          <span className="text-sm font-semibold tracking-tight text-white">
            MarketMint
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex gap-2">
          <Link href="/gold" className={navClass("/gold")}>
            Gold Calc
          </Link>
          <Link href="/prices" className={navClass("/prices")}>
            Prices
          </Link>
          <Link href="/guides" className={navClass("/guides")}>
            Guides
          </Link>
        </nav>
      </div>
    </header>
  );
}
