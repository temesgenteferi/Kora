"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "../Button";
import { offices, practices } from "@/lib/content";
import s from "./BookingForm.module.css";

type Errors = Partial<Record<"name" | "email" | "message" | "consent", string>>;
type Status = "idle" | "sending" | "sent" | "failed" | "offline";

/**
 * Formspree form ID (the part after /f/ in the form's endpoint), set at build time.
 * Without it the form still validates but says plainly that nothing was sent (studio/decisions.md, option A).
 */
const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const ENDPOINT = FORM_ID ? `https://formspree.io/f/${FORM_ID}` : null;

/**
 * Booking form on Stone. Checks fields in the browser and says what to fix, field by field,
 * then posts to Formspree, which emails the request to KORA. A hidden _gotcha field catches bots.
 */
export function BookingForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const f = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!String(f.get("name") ?? "").trim()) next.name = "Please add your name.";
    const email = String(f.get("email") ?? "").trim();
    if (!email) next.email = "Please add your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "This email doesn't look complete.";
    if (String(f.get("message") ?? "").trim().length < 10) next.message = "A sentence or two about the matter helps us prepare.";
    if (!f.get("consent")) next.consent = "Please confirm we may contact you about this request.";
    setErrors(next);
    const form = e.currentTarget;
    const first = Object.keys(next)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (!ENDPOINT) {
      setStatus("offline");
      return;
    }
    const office = String(f.get("office") ?? "");
    f.set("_subject", `Consultation request · ${office === "johannesburg" ? "Johannesburg" : "Addis Ababa"}`);
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: f, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent" || status === "offline") {
    const sent = status === "sent";
    return (
      <div className={s.form} role="status" tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>
        <p className={s.doneTitle}>{sent ? "Thank you. Your request is with us." : "Thank you. Your request is ready to send."}</p>
        <p className={s.note}>
          {sent
            ? "A lawyer will read it and reply by email. If your matter is urgent, call the office nearest to you."
            : "This form is not connected yet, so nothing was sent. Once the form service is set up, requests will reach KORA by email."}
        </p>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          {sent ? "Send another request" : "Back to the form"}
        </Button>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <span id={`${k}-error`} className={s.error}>
        {errors[k]}
      </span>
    ) : null;
  const describe = (k: keyof Errors) => (errors[k] ? `${k}-error` : undefined);

  return (
    <form className={s.form} onSubmit={onSubmit} noValidate aria-busy={status === "sending"}>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className={s.trap} />
      <div className={s.row}>
        <label className={s.field}>
          <span className={s.lab}>Name</span>
          <input name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={describe("name")} />
          {err("name")}
        </label>
        <label className={s.field}>
          <span className={s.lab}>Company <span className={s.opt}>(optional)</span></span>
          <input name="company" autoComplete="organization" />
        </label>
      </div>
      <div className={s.row}>
        <label className={s.field}>
          <span className={s.lab}>Email</span>
          <input name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={describe("email")} />
          {err("email")}
        </label>
        <label className={s.field}>
          <span className={s.lab}>Phone <span className={s.opt}>(optional)</span></span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>

      <fieldset className={s.choice}>
        <legend className={s.lab}>Office</legend>
        <div className={s.radios}>
          {offices.map((o, i) => (
            <label key={o.id} className={s.radio}>
              <input type="radio" name="office" value={o.id} defaultChecked={i === 0} />
              <span>{o.city}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className={s.field}>
        <span className={s.lab}>Area</span>
        <select name="practice" defaultValue="">
          <option value="">Not sure yet</option>
          {practices.map((p) => (
            <option key={p.name}>{p.name}</option>
          ))}
        </select>
      </label>

      <label className={s.field}>
        <span className={s.lab}>The decision in front of you</span>
        <textarea name="message" rows={5} aria-invalid={!!errors.message} aria-describedby={describe("message")} />
        {err("message")}
      </label>

      <label className={s.consent}>
        <input type="checkbox" name="consent" aria-invalid={!!errors.consent} aria-describedby={describe("consent")} />
        <span>KORA may contact me about this request. Nothing I send here creates a lawyer-client relationship until we agree one in writing. See the{" "}
          <Link href="/privacy" className={s.consentLink}>
            privacy notice
          </Link>
          .
        </span>
      </label>
      {err("consent")}

      <div className={s.submit}>
        <Button type="submit" arrow>
          {status === "sending" ? "Sending…" : "Send request"}
        </Button>
        {status === "failed" ? (
          <span className={s.error} role="alert">
            The request didn&apos;t go through. Please try again, or call the office nearest to you.
          </span>
        ) : ENDPOINT ? (
          <span className={s.note}>A lawyer reads every request.</span>
        ) : (
          <span className={s.note}>Form not connected yet · nothing is sent</span>
        )}
      </div>
    </form>
  );
}
