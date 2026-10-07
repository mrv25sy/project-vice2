import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

type NavItem = { label: string; to: "/shop" | "/"; search?: { filter: string }; hash?: string };
export const NAV_LINKS: NavItem[] = [
  { label: "Drops", to: "/shop", search: { filter: "drops" } },
  { label: "Singles", to: "/shop", search: { filter: "singles" } },
  { label: "Our Story", to: "/", hash: "story" },
];

export function Navbar({ cartCount = 0 }: { cartCount?: number }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="glass sticky top-0 z-40 border-b border-border">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link to="/" aria-label="Vice home"><Logo className="h-10 w-10" /></Link>
        <ul className="hidden gap-10 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.label}><Link to={l.to} {...({ search: l.search, hash: l.hash } as never)} className="nav-link">{l.label}</Link></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button aria-label={`Cart, ${cartCount} items`} className="relative p-2 text-foreground">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 7h12l-1 13H7L6 7Z" /><path d="M9 7a3 3 0 0 1 6 0" /></svg>
            <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center bg-primary px-1 text-[10px] font-semibold text-primary-foreground">{cartCount}</span>
          </button>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="p-2 text-foreground md:hidden">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <ul className="flex flex-col gap-1 border-t border-border px-5 py-6 md:hidden">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <Link to={l.to} {...({ search: l.search, hash: l.hash } as never)} onClick={() => setOpen(false)} className="block py-3 font-display text-lg font-semibold uppercase tracking-wider">{l.label}</Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
