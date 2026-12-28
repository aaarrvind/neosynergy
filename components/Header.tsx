"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Phone, Mail, MapPin } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { company } from "@/lib/data/company";
import { Logo } from "./Logo";
import { MegaMenu } from "./MegaMenu";
import { SearchModal } from "./SearchModal";
import { MobileNav } from "./MobileNav";
import { CategoryNode } from "@/lib/types";

const staticLinks = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "COMPANY" },
  { href: "/services", label: "SERVICES" },
  { href: "/contact", label: "CONTACT" },
];

const telHref = `tel:${company.phones[0].replace(/\s/g, "")}`;
const mailHref = `mailto:${company.emails[0]}`;

export function Header({ tree }: { tree: CategoryNode[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { totalCount, openDrawer } = useCart();
  const closeMobile = useCallback(() => setMobileOpen(false), []);
  // Close the sheet after any navigation
  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header className={`sticky top-0 z-30 ${mobileOpen ? "bg-white" : "bg-white/85"} text-graphite shadow-[0_1px_3px_rgba(0,0,0,0.08)] backdrop-blur-lg`}>
      {/* Utility bar — real contact details, desktop only.
          Heights are explicit (36px + 64px) because the mega menu panel
          is positioned against the header's full height. */}
      <div className="hidden border-b border-steel-100/60 lg:block">
        <div className="mx-auto flex h-9 max-w-container items-center justify-between px-6 lg:px-8">
          <p className="flex items-center gap-1.5 text-xs text-graphite/45">
            <MapPin size={12} strokeWidth={1.75} />
            {company.city}
          </p>
          <div className="flex items-center gap-6 text-xs">
            <a
              href={telHref}
              className="flex items-center gap-1.5 text-graphite/45 transition-colors hover:text-graphite"
            >
              <Phone size={12} strokeWidth={1.75} />
              {company.phones[0]}
            </a>
            <a
              href={mailHref}
              className="flex items-center gap-1.5 text-graphite/45 transition-colors hover:text-graphite"
            >
              <Mail size={12} strokeWidth={1.75} />
              {company.emails[0]}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-steel-100/60">
        {/* Desktop: 3-column grid so the nav sits at the true centre of the bar */}
        <div className="mx-auto flex h-16 max-w-container items-center gap-6 px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
          <Link
            href="/"
            className="flex flex-shrink-0 items-center"
            onClick={() => setMobileOpen(false)}
            aria-label="Neo Synergy Machinery Trading — home"
          >
            <Logo variant="header" />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {staticLinks.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`border-b-2 pb-0.5 font-display text-sm font-semibold tracking-wide transition-colors ${
                    active
                      ? "border-cyan text-graphite"
                      : "border-transparent text-graphite/60 hover:text-graphite"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <MegaMenu tree={tree} active={pathname.startsWith("/products")} />
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0 lg:justify-self-end">
            <SearchModal />
            <button
              onClick={() => {
                setMobileOpen(false);
                openDrawer();
              }}
              className="pressable relative inline-flex items-center gap-2 rounded bg-cyan px-5 py-2.5 text-sm font-semibold text-graphite hover:bg-cyan-deep hover:text-white"
              aria-label="Open quote request cart"
            >
              <FileText size={16} />
              <span className="hidden sm:inline">Quote</span>
              {totalCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-graphite px-1 text-xs font-semibold text-white ring-2 ring-graphite">
                  {totalCount}
                </span>
              )}
            </button>
            <button
              type="button"
              className="pressable -mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-graphite lg:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              {/* Two bars that rotate into an X */}
              <span aria-hidden className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-[top,transform] duration-300 [transition-timing-function:var(--ease-out-strong)] ${
                    mobileOpen ? "top-1.5 rotate-45" : "top-0.5"
                  }`}
                />
                <span
                  className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-[top,transform] duration-300 [transition-timing-function:var(--ease-out-strong)] ${
                    mobileOpen ? "top-1.5 -rotate-45" : "top-2.5"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      <MobileNav open={mobileOpen} onClose={closeMobile} tree={tree} pathname={pathname} />
    </header>
  );
}
