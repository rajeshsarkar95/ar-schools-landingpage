"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { AnimatePresence, MotionConfig } from "framer-motion";
import AdmissionButton from "./AdmissionButton";
import AnnouncementBar from "./AnnouncementBar";
import DesktopNavigation from "./DesktopNavigation";
import MobileNavigation from "./MobileNavigation";
import { menu, otherLinks, school } from "./header-data";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-header-display",
});
const body = Manrope({ subsets: ["latin"], variable: "--font-header-body" });

export default function SchoolHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [active, setActive] = useState("");
  const header = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const open = useCallback((label: string | null) => {
    clearTimeout(timer.current);
    setOpenMenu(label);
  }, []);

  /* A short delay stops menus flickering as the pointer crosses the bar. */
  const hover = useCallback((label: string | null) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpenMenu(label), label ? 90 : 220);
  }, []);

  const closeDrawer = useCallback(() => setDrawer(false), []);

  useEffect(() => () => clearTimeout(timer.current), []);

  /* Scroll state and the indicator for the section or route being viewed. */
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);

      const { pathname } = window.location;
      let current = pathname === "/" ? "" : menu.find((m) => m.href === pathname)?.href ?? "";
      let best = -Infinity;
      for (const item of menu) {
        const hash = item.href.indexOf("#");
        if (hash < 0) continue;
        const el = document.getElementById(item.href.slice(hash + 1));
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 160 && top > best) {
          best = top;
          current = item.href;
        }
      }
      setActive(current || (pathname === "/" ? school.home : ""));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, []);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1280px)");
    const onChange = () => (wide.matches ? setDrawer(false) : open(null));
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, [open]);

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      header.current?.querySelector<HTMLElement>(`[data-menu-toggle="${openMenu}"]`)?.focus();
      open(null);
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) open(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [openMenu, open]);

  const group = menu.find((m) => m.label === openMenu && m.links);
  const solid = scrolled || !!group;

  return (
    <MotionConfig reducedMotion="user">
      <div className={`${display.variable} ${body.variable} font-[family-name:var(--font-header-body)] [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-[#C6A66B] [&_button:focus-visible]:outline [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-[#C6A66B]`}>
        {/* The strip slides away on scroll using transform only, so nothing reflows. */}
        <header
          ref={header}
          onPointerEnter={() => clearTimeout(timer.current)}
          onPointerLeave={(e) => e.pointerType === "mouse" && hover(null)}
          onBlur={(e) => {
            if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) open(null);
          }}
          className={`fixed inset-x-0 top-0 z-50 text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled ? "-translate-y-10" : "translate-y-0"
          }`}
        >
          <div className={scrolled ? "invisible transition-[visibility] delay-500" : "visible"}>
            <AnnouncementBar />
          </div>

          <div
            className={`border-b transition-[background-color,border-color,box-shadow] duration-500 ${
              solid
                ? "border-[#C6A66B]/30 bg-[#102747]/95 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl"
                : "border-white/10 bg-gradient-to-b from-[#102747]/90 to-[#102747]/55 backdrop-blur-sm"
            }`}
          >
            <div className="mx-auto flex h-[4.5rem] max-w-[120rem] items-center justify-between gap-4 px-4 sm:px-6 xl:h-[5.5rem] xl:px-8 2xl:px-8">
              <a href={school.home} onClick={() => open(null)} aria-label={`${school.name}, home`} className="flex min-w-0 items-center gap-2 sm:gap-3">
                <Emblem />
                <span className="min-w-0">
                  <span className="block whitespace-nowrap font-[family-name:var(--font-header-display)] text-[1rem] font-semibold uppercase leading-none tracking-[0.04em] min-[390px]:text-[1.1rem] sm:text-[1.35rem] xl:text-[1.2rem] 2xl:text-[1.45rem]">
                    {school.name}
                  </span>
                  <span className="mt-1.5 hidden whitespace-nowrap text-[10px] tracking-[0.06em] text-[#E2CB9B] min-[390px]:block xl:hidden min-[1440px]:block">
                    {school.tagline}
                  </span>
                </span>
              </a>

              <DesktopNavigation openMenu={openMenu} active={active} onOpen={open} onHover={hover} />

              <div className="hidden shrink-0 items-center gap-3 xl:flex">
                {school.portal && (
                  <a
                    href={school.portal}
                    className="inline-flex h-11 items-center whitespace-nowrap border border-white/30 px-4 text-[13px] font-semibold transition-colors hover:border-[#C6A66B] hover:text-[#E2CB9B]"
                  >
                    Parent Portal
                  </a>
                )}
                <AdmissionButton />
              </div>

              <button
                type="button"
                onClick={() => setDrawer(true)}
                aria-expanded={drawer}
                aria-controls={drawer ? "mobile-menu" : undefined}
                aria-label="Open menu"
                className="group -mr-2 grid h-11 w-11 shrink-0 place-items-center xl:hidden"
              >
                <span aria-hidden className="flex w-6 flex-col items-end gap-[6px]">
                  <span className="h-px w-6 bg-white" />
                  <span className="h-px w-4 bg-[#C6A66B] transition-all duration-300 group-hover:w-6" />
                  <span className="h-px w-6 bg-white" />
                </span>
              </button>
            </div>
          </div>

          {/* Keeps every menu destination in the server HTML for crawlers and no-JS visitors. */}
          <noscript>
            <nav aria-label="All pages" className="flex flex-wrap gap-4 bg-[#102747] px-5 py-3 text-sm">
              {[...menu, ...otherLinks].map((l) => (
                <a key={l.label} href={l.href}>{l.label}</a>
              ))}
            </nav>
          </noscript>
        </header>

        <AnimatePresence>
          {drawer && <MobileNavigation active={active} onClose={closeDrawer} />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

function Emblem() {
  if (school.emblem) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={school.emblem} alt="" width={48} height={48} className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11 xl:h-12 xl:w-12" />;
  }
  return (
    <svg aria-hidden viewBox="0 0 48 52" className="h-9 w-8 shrink-0 sm:h-11 sm:w-10 xl:h-12 xl:w-11" fill="none">
      <path d="M24 1.5 45 8v19c0 11.5-8.5 19.5-21 23.5C11.500 46.500 3 38.500 3 27V8L24 1.500Z" stroke="#C6A66B" strokeWidth="1.5" />
      <path d="M24 6 41 11.2V27c0 9-6.500 15.500-17 19.200C13.500 42.500 7 36 7 27V11.200L24 6Z" stroke="#C6A66B" strokeOpacity=".4" />
      <text x="24" y="31" textAnchor="middle" fill="#fff" fontSize="17" style={{ fontFamily: "var(--font-header-display), serif", fontWeight: 600 }}>AR</text>
    </svg>
  );
}
