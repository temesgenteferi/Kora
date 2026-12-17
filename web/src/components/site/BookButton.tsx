"use client";

import type { ComponentProps } from "react";
import { Button } from "../Button";

export const OPEN_PANEL = "kora:panel";

/** Opens the booking panel from anywhere on the page. */
export function openBooking() {
  window.dispatchEvent(new CustomEvent(OPEN_PANEL, { detail: "book" }));
}

type Props = Omit<ComponentProps<typeof Button>, "onClick" | "href">;

export function BookButton({ children = "Book a consultation", ...rest }: Props) {
  return (
    <Button {...rest} onClick={openBooking} aria-haspopup="dialog">
      {children}
    </Button>
  );
}
