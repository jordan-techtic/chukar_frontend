"use client";

import {
  useEffect,
  useId,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

type DialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  /** Called instead of closing when the form is dirty; return false to keep open. */
  onRequestClose?: () => boolean;
  labelledBy?: string;
  className?: string;
  style?: CSSProperties;
  overlayStyle?: CSSProperties;
  restoreFocusSelector?: string;
};

function focusables(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (el) => !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true",
  );
}

export function Dialog({
  open,
  onOpenChange,
  children,
  onRequestClose,
  labelledBy,
  className,
  style,
  overlayStyle,
  restoreFocusSelector,
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const onRequestCloseRef = useRef(onRequestClose);
  onRequestCloseRef.current = onRequestClose;
  const onOpenChangeRef = useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    lastFocusRef.current = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const nodes = panel ? focusables(panel) : [];
    (nodes[0] ?? panel)?.focus();

    const tryClose = () => {
      if (onRequestCloseRef.current && onRequestCloseRef.current() === false) return;
      onOpenChangeRef.current(false);
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        tryClose();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const list = focusables(panel);
      if (list.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      return;
    }
    if (!wasOpenRef.current) return;
    const restore =
      (restoreFocusSelector ? document.querySelector<HTMLElement>(restoreFocusSelector) : null) ??
      lastFocusRef.current;
    restore?.focus?.();
  }, [open, restoreFocusSelector]);

  function requestClose() {
    if (onRequestClose && onRequestClose() === false) return;
    onOpenChange(false);
  }

  if (!open) return null;

  const onBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) requestClose();
  };

  const onPanelKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      requestClose();
    }
  };

  return (
    <div
      className={className}
      style={overlayStyle}
      role="presentation"
      onClick={onBackdropClick}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy ?? titleId}
        tabIndex={-1}
        style={style}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={onPanelKeyDown}
      >
        {children}
      </div>
    </div>
  );
}
