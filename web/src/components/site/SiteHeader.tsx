"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Header } from "../Header";
import { Button } from "../Button";
import { Label } from "../Label";
import { Headline } from "../Headline";
import { OPEN_PANEL } from "./BookButton";
import { booking, menuTiles, officeHref, offices, practices, practiceHref } from "@/lib/content";
import s from "./Panels.module.css";

type Ground = "light" | "sand" | "green" | "dark";
type Panel = "menu" | "book" | null;

/**
 * The site header with its two panels (O&G R2, R3).
 * - Takes the ground of the section beneath it.
 * - Hides on scroll down, returns on scroll up.
 * - Menu and booking panels wipe down from the top; Escape closes; focus returns to the trigger.
 */
export function SiteHeader() {
  const [open, setOpen] = useState<Panel>(null);
  const [ground, setGround] = useState<Ground>("light");
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const trigger = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const toggle = useCallback((p: Exclude<Panel, null>) => {
    trigger.current = document.activeElement as HTMLElement | null;
    setOpen((cur) => (cur === p ? null : p));
  }, []);

  // Open the booking panel from any BookButton
  useEffect(() => {
    const onOpen = (e: Event) => {
      trigger.current = document.activeElement as HTMLElement | null;
      setOpen((e as CustomEvent<Panel>).detail);
    };
    window.addEventListener(OPEN_PANEL, onOpen);
    return () => window.removeEventListener(OPEN_PANEL, onOpen);
  }, []);

  // Ground-following and hide on scroll
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 80;
      const probe = headerH / 2;
      let g: Ground = "light";
      for (const el of document.querySelectorAll<HTMLElement>("main [data-ground]")) {
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) g = (el.dataset.ground as Ground) ?? "light";
      }
      setGround(g);
      setHidden(y > 240 && y > lastY.current + 2);
      if (y < lastY.current - 2 || y <= 240) setHidden(false);
      lastY.current = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // While a panel is open: lock scroll, focus it, close on Escape
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    window.__lenis?.stop();
    root.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      window.__lenis?.start();
      trigger.current?.focus({ preventScroll: true });
    };
  }, [open]);

  const close = () => setOpen(null);

  return (
    <>
      <Header
        ground={open ? (open === "book" ? "sand" : "light") : ground}
        open={open}
        hidden={hidden && !open}
        onMenu={() => toggle("menu")}
        onBook={() => toggle("book")}
      />

      <div
        id="menu-panel"
        ref={open === "menu" ? panelRef : undefined}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-theme="light"
        className={s.panel}
        data-state={open === "menu" ? "open" : "closed"}
        inert={open !== "menu"}
      >
        <div className={s.inner}>
          <ul className={s.tiles}>
            {menuTiles.map((t) => (
              <li key={t.n}>
                <Link href={t.href} className={s.tile} onClick={close}>
                  <span className={s.tileNum}>{t.n}</span>
                  <span className={s.tileTitle}>{t.title}</span>
                  <span className={s.tileLine}>{t.line}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className={s.columns}>
            <div>
              <Label>Practice areas</Label>
              <ul className={s.links}>
                {practices.map((p) => (
                  <li key={p.name}>
                    <Link href={practiceHref(p)} onClick={close}>
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Label>Firm</Label>
              <ul className={s.links}>
                <li>
                  <Link href="/#insight" onClick={close}>
                    Insight
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" onClick={close}>
                    Questions
                  </Link>
                </li>
                <li>
                  <Link href="/contact" onClick={close}>
                    Contact
                  </Link>
                </li>
              </ul>
              <Label className={s.gap}>Offices</Label>
              <ul className={s.links}>
                {offices.map((o) => (
                  <li key={o.id}>
                    <Link href={officeHref(o)} onClick={close}>
                      {o.city}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div
        id="book-panel"
        ref={open === "book" ? panelRef : undefined}
        role="dialog"
        aria-modal="true"
        aria-label="Book a consultation"
        data-theme="sand"
        className={s.panel}
        data-state={open === "book" ? "open" : "closed"}
        inert={open !== "book"}
      >
        <div className={s.inner}>
          <div className={s.bookMain}>
            <Label>Book a consultation</Label>
            <Headline as="h2" size="heading-1" lead="How would you like" tone="to start?" className={s.bookHead} />
            <div className={s.bookActions}>
              <Button href="/contact" full arrow>
                Book online
              </Button>
              {offices.map((o) => (
                <span key={o.id} className={s.callRow} aria-disabled="true">
                  <span>Call {o.city}</span>
                  <span className={s.callNum}>{o.phone}</span>
                </span>
              ))}
            </div>
          </div>
          <dl className={s.bookFacts}>
            <div>
              <dt>Hours</dt>
              <dd>{booking.hours}</dd>
            </div>
            <div>
              <dt>Response</dt>
              <dd>{booking.response}</dd>
            </div>
            {offices.map((o) => (
              <div key={o.id}>
                <dt>{o.city}</dt>
                <dd>
                  {o.role} · {o.address}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}
