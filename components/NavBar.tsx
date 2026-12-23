"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { inquiryPages } from "@/lib/inquiries";

const INQUIRIES_HREF = "/inquiries";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Studio Notes", href: "/studio-notes" },
  { label: "Inquiries", href: INQUIRIES_HREF },
];

const desktopLinkClass =
  "text-sm font-sans font-light tracking-wide text-foreground hover:text-accent transition-colors px-2 py-1";

export default function NavBar() {
  const { direction, atTop } = useScrollDirection();
  const [menuOpen, setMenuOpen] = useState(false);
  const [inquiriesOpen, setInquiriesOpen] = useState(false);
  const [mobileInquiriesOpen, setMobileInquiriesOpen] = useState(false);

  const hidden = direction === "down" && !atTop && !menuOpen && !inquiriesOpen;
  const closeMobileMenu = () => setMenuOpen(false);

  return (
    <header
      className={[
        "fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out",
        hidden ? "-translate-y-full" : "translate-y-0",
      ].join(" ")}
    >
      <div
        className={[
          "border-b transition-colors duration-300",
          atTop
            ? "bg-transparent border-transparent"
            : "bg-(--nav-bg) backdrop-blur-md border-muted",
        ].join(" ")}
      >
        <nav className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16 h-16 flex items-center justify-between">
          {/* Logo / Home */}
          <Link
            href="/"
            className="font-serif font-extrabold text-2xl tracking-tight text-foreground hover:opacity-70 transition-opacity"
          >
            Michelle R. Wilson
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link, i) => {
              const separator = i > 0 && (
                <span
                  className="text-accent select-none pointer-events-none pr-1 text-sm"
                  aria-hidden
                >
                  /
                </span>
              );
              return link.href === INQUIRIES_HREF ? (
                <InquiriesMenu
                  key={link.href}
                  separator={separator}
                  open={inquiriesOpen}
                  setOpen={setInquiriesOpen}
                />
              ) : (
                <li key={link.href} className="flex items-center">
                  {separator}
                  <Link href={link.href} className={desktopLinkClass}>
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.25 p-2 -mr-2 group"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span
              className={[
                "block w-6 h-px bg-foreground transition-all duration-300 origin-center",
                menuOpen ? "rotate-45 translate-y-1.75" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block w-6 h-px bg-foreground transition-all duration-300",
                menuOpen ? "opacity-0 scale-x-0" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block w-6 h-px bg-foreground transition-all duration-300 origin-center",
                menuOpen ? "-rotate-45 -translate-y-1.75" : "",
              ].join(" ")}
            />
          </button>
        </nav>
      </div>

      {/* Mobile menu dropdown (inert while closed, so its links can't take focus) */}
      <div
        inert={!menuOpen}
        className={[
          "md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-(--nav-bg) backdrop-blur-md border-b border-muted",
          menuOpen ? "max-h-[36rem] opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <ul className="mx-auto max-w-7xl px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              {link.href === INQUIRIES_HREF ? (
                <>
                  {/* The parent opens the overview; the chevron expands the pages beneath it */}
                  <div className="flex items-center justify-between">
                    <Link
                      href={link.href}
                      className="block flex-1 py-2.5 text-base font-sans font-light tracking-wide text-foreground hover:text-accent transition-colors"
                      onClick={closeMobileMenu}
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      className="p-2.5 -mr-2.5 text-accent hover:text-foreground transition-colors"
                      onClick={() => setMobileInquiriesOpen((v) => !v)}
                      aria-expanded={mobileInquiriesOpen}
                      aria-controls="mobile-inquiries-menu"
                      aria-label="Inquiries pages"
                    >
                      <FiChevronDown
                        size={18}
                        aria-hidden
                        className={`transition-transform duration-200 ${mobileInquiriesOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>
                  <ul
                    id="mobile-inquiries-menu"
                    hidden={!mobileInquiriesOpen}
                    className="ml-1 mb-2 pl-4 border-l border-muted"
                  >
                    {inquiryPages.map((page) => (
                      <li key={page.href}>
                        <Link
                          href={page.href}
                          className="block py-2 text-sm font-sans font-light tracking-wide text-foreground hover:text-accent transition-colors"
                          onClick={closeMobileMenu}
                        >
                          {page.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link
                  href={link.href}
                  className="block py-2.5 text-base font-sans font-light tracking-wide text-foreground hover:text-accent transition-colors"
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

/**
 * Desktop "Inquiries" item: the link opens the overview; the pages beneath it
 * appear on mouse hover, on keyboard focus, or by clicking/tapping the chevron.
 * Escape or a click elsewhere closes them.
 */
function InquiriesMenu({
  separator,
  open,
  setOpen,
}: {
  separator: React.ReactNode;
  open: boolean;
  setOpen: (open: boolean | ((open: boolean) => boolean)) => void;
}) {
  const menuId = useId();
  const rootRef = useRef<HTMLLIElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Set when Escape returns focus to the chevron, so that focus doesn't reopen the menu.
  const skipFocusOpen = useRef(false);
  // Set while the menu is open because the mouse is over it, so a click on the
  // chevron then keeps it open rather than closing what the pointer just revealed.
  const openedByHover = useRef(false);

  useEffect(() => {
    if (!open) return;
    const closeIfOutside = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeIfOutside);
    return () => document.removeEventListener("pointerdown", closeIfOutside);
  }, [open, setOpen]);

  return (
    <li
      ref={rootRef}
      className="relative flex items-center"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse" || open) return;
        openedByHover.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        openedByHover.current = false;
        setOpen(false);
      }}
      onFocus={(e) => {
        if (skipFocusOpen.current) {
          skipFocusOpen.current = false;
          return;
        }
        // Keyboard focus only: a click or tap on the chevron toggles instead.
        if (e.target.matches(":focus-visible")) setOpen(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        openedByHover.current = false;
        setOpen(false);
        if (e.target !== toggleRef.current) {
          skipFocusOpen.current = true;
          toggleRef.current?.focus();
        }
      }}
    >
      {separator}
      <Link href={INQUIRIES_HREF} className={desktopLinkClass}>
        Inquiries
      </Link>
      <button
        ref={toggleRef}
        type="button"
        className="-ml-1.5 p-1 text-accent hover:text-foreground transition-colors"
        onClick={() => {
          if (openedByHover.current) {
            openedByHover.current = false;
            return;
          }
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label="Inquiries pages"
      >
        <FiChevronDown
          size={14}
          aria-hidden
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* pt-3 bridges the gap below the item, so the pointer can reach the panel */}
      <div
        id={menuId}
        className={[
          "absolute top-full right-0 pt-3 transition-[opacity,translate,visibility] duration-200",
          open ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1",
        ].join(" ")}
      >
        <ul className="min-w-60 py-3 bg-background border border-muted shadow-[0_8px_24px_-12px_rgba(26,26,26,0.15)]">
          {inquiryPages.map((page) => (
            <li key={page.href}>
              <Link
                href={page.href}
                className="block px-5 py-2 text-sm font-sans font-light tracking-wide text-foreground hover:text-accent focus-visible:text-accent transition-colors"
                onClick={() => setOpen(false)}
              >
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
