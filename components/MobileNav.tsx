"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Mail, Phone, Search } from "lucide-react";
import { company } from "@/lib/data/company";
import { CategoryNode } from "@/lib/types";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Company" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

const telHref = `tel:${company.phones[0].replace(/\s/g, "")}`;
const mailHref = `mailto:${company.emails[0]}`;

/**
 * Full-height mobile menu sheet. Always mounted so it can animate both ways;
 * `invisible` (visibility) keeps it out of the tab order and screen readers
 * once the close transition finishes.
 */
export function MobileNav({
  open,
  onClose,
  tree,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  tree: CategoryNode[];
  pathname: string;
}) {
  const onProducts = pathname.startsWith("/products");
  const [productsOpen, setProductsOpen] = useState(onProducts);

  // Lock page scroll behind the sheet; close on Escape
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <div
      id="mobile-nav"
      aria-hidden={!open}
      // Any link tap closes the sheet (covers same-page links, where the route doesn't change)
      onClick={(e) => (e.target as HTMLElement).closest("a") && onClose()}
      className={`absolute inset-x-0 top-full flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto overscroll-contain border-t border-steel-100 bg-white transition-[opacity,transform,visibility] duration-300 [transition-timing-function:var(--ease-out-strong)] motion-reduce:transition-none lg:hidden ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
      }`}
    >
      <nav aria-label="Mobile" className="flex-1 px-6 pb-8 pt-5">
        {/* Search — the header has no search field on mobile */}
        <button
          type="button"
          onClick={() => {
            onClose();
            window.dispatchEvent(new Event("open-search"));
          }}
          className="flex h-12 w-full items-center gap-3 rounded-md bg-steel-50 px-4 text-left text-[15px] text-graphite/50 ring-1 ring-inset ring-steel-100 transition-colors active:bg-steel-100"
        >
          <Search size={18} className="text-graphite/40" />
          Search products…
        </button>

        <ul className="mt-4">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href} className="border-b border-steel-100">
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-14 items-center justify-between font-display text-[1.35rem] font-semibold tracking-[-0.01em] transition-colors ${
                    active ? "text-graphite" : "text-graphite/75 active:text-graphite"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {link.label}
                    {active && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-cyan" />}
                  </span>
                  <ArrowRight size={18} className="text-graphite/25" />
                </Link>
              </li>
            );
          })}

          {/* Products — collapsible, so the category tree doesn't crowd the menu */}
          <li className="border-b border-steel-100">
            <button
              type="button"
              onClick={() => setProductsOpen((v) => !v)}
              aria-expanded={productsOpen}
              aria-controls="mobile-nav-products"
              className={`flex h-14 w-full items-center justify-between font-display text-[1.35rem] font-semibold tracking-[-0.01em] ${
                onProducts ? "text-graphite" : "text-graphite/75"
              }`}
            >
              <span className="flex items-center gap-3">
                Products
                {onProducts && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-cyan" />}
              </span>
              <ChevronDown
                size={20}
                className={`text-graphite/40 transition-transform duration-300 [transition-timing-function:var(--ease-out-strong)] ${
                  productsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              id="mobile-nav-products"
              className={`grid transition-[grid-template-rows,visibility] duration-300 [transition-timing-function:var(--ease-out-strong)] motion-reduce:transition-none ${
                productsOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="space-y-6 pb-6 pt-1">
                  {tree.map((node) => (
                    <div key={node.id}>
                      <Link
                        href={`/products/${node.pathSlugs.join("/")}`}
                        className="flex items-center justify-between py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-graphite/45"
                      >
                        {node.name}
                        <span className="flex items-center gap-1 normal-case tracking-normal text-cyan-deep">
                          View all <ArrowRight size={13} />
                        </span>
                      </Link>
                      {node.children.length > 0 && (
                        <ul className="mt-1 grid grid-cols-2 gap-x-4">
                          {node.children.map((child) => (
                            <li key={child.id}>
                              <Link
                                href={`/products/${child.pathSlugs.join("/")}`}
                                aria-current={pathname === `/products/${child.pathSlugs.join("/")}` ? "page" : undefined}
                                className="block py-2.5 text-[15px] leading-snug text-graphite/70 active:text-graphite aria-[current=page]:font-medium aria-[current=page]:text-cyan-deep"
                              >
                                {child.name.trim()}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                  <Link
                    href="/products"
                    className="flex h-11 items-center justify-center gap-2 rounded-md text-sm font-semibold text-graphite ring-1 ring-inset ring-steel-200 active:bg-steel-50"
                  >
                    Browse the full catalogue <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </nav>

      {/* Footer of the sheet: primary action + direct contact */}
      <div className="sticky bottom-0 border-t border-steel-100 bg-white px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
        <Link
          href="/quote"
          className="pressable flex h-12 w-full items-center justify-center gap-2 rounded bg-cyan text-[15px] font-semibold text-graphite active:bg-cyan-deep active:text-white"
        >
          Request a quote <ArrowRight size={16} />
        </Link>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <a
            href={telHref}
            className="flex h-11 items-center justify-center gap-2 rounded text-sm font-medium text-graphite/75 ring-1 ring-inset ring-steel-200 active:bg-steel-50"
          >
            <Phone size={15} strokeWidth={1.75} /> Call
          </a>
          <a
            href={mailHref}
            className="flex h-11 items-center justify-center gap-2 rounded text-sm font-medium text-graphite/75 ring-1 ring-inset ring-steel-200 active:bg-steel-50"
          >
            <Mail size={15} strokeWidth={1.75} /> Email
          </a>
        </div>
      </div>
    </div>
  );
}
