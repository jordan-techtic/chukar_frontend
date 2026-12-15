/**
 * Luna generated support file
 * Role: pagination runtime
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
"use client";

import {
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from "react";

import { configureFigmaPagination, setFigmaPage, useFigmaPagination } from "./figmaDisplay";

const SUMMARY_COPY = /^(Showing\s+)(\d+)(\s*[-–]\s*)(\d+)(\s+of\s+)(\d+)([\s\S]*)$/;

type PageSlot = { page: number };
const PageSlotContext = createContext<PageSlot | null>(null);

type Interactive = {
  className?: string;
  [key: string]: unknown;
};

function interactive(
  element: ReactElement<Interactive>,
  enabled: boolean,
  activate: () => void,
  extra: Record<string, unknown>,
): ReactElement {
  const className = `${element.props.className ?? ""} ${enabled ? "cursor-pointer" : ""}`.trim();
  return cloneElement(element, {
    ...extra,
    role: "button",
    tabIndex: enabled ? 0 : -1,
    className,
    onClick: enabled ? activate : undefined,
    onKeyDown: enabled
      ? (event: KeyboardEvent) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            activate();
          }
        }
      : undefined,
  });
}

/** The page number inside a numbered-page template; the design's sample until a page is bound. */
export function FigmaPageNumber({ children }: { children?: ReactNode }) {
  const slot = useContext(PageSlotContext);
  return <>{slot ? slot.page : children}</>;
}

/** "Showing 1-6 of 34 entries": the live range once a list is known, the design copy before. */
export function FigmaPaginationSummary({ children }: { children: string }) {
  const pagination = useFigmaPagination();
  const match = SUMMARY_COPY.exec(children);
  const designPageSize = match ? Number(match[4]) - Number(match[2]) + 1 : 0;
  useEffect(() => {
    if (designPageSize > 0) {
      configureFigmaPagination({ pageSize: designPageSize });
    }
  }, [designPageSize]);
  if (!match || !pagination.known) {
    return <>{children}</>;
  }
  // Groups: 1 "Showing ", 3 range dash, 5 " of ", 7 trailing noun ("entries", "users").
  return (
    <>{`${match[1]}${pagination.from}${match[3]}${pagination.to}${match[5]}${pagination.total}${match[7]}`}</>
  );
}

/** Prev / Next. Disabled at the ends and while no list is known. */
export function FigmaPageStep({
  direction,
  children,
}: {
  direction: "prev" | "next";
  children: ReactElement<Interactive>;
}) {
  const pagination = useFigmaPagination();
  if (!isValidElement(children)) {
    return <>{children}</>;
  }
  if (!pagination.known) {
    return children;
  }
  const enabled = direction === "prev" ? pagination.canPrev : pagination.canNext;
  const target = direction === "prev" ? pagination.page - 1 : pagination.page + 1;
  const disabledClass = enabled ? "" : " opacity-50 cursor-not-allowed";
  const styled = cloneElement(children, {
    className: `${children.props.className ?? ""}${disabledClass}`.trim(),
  });
  return interactive(styled, enabled, () => setFigmaPage(target), {
    "aria-label": direction === "prev" ? "Previous page" : "Next page",
    "aria-disabled": enabled ? undefined : true,
  });
}

/** Pages to show: first, last and the current page with its neighbours, gaps as null. */
function visiblePages(page: number, totalPages: number): (number | null)[] {
  const wanted = new Set([1, totalPages, page - 1, page, page + 1]);
  const pages = [...wanted].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b);
  const out: (number | null)[] = [];
  pages.forEach((n, index) => {
    if (index > 0 && n - pages[index - 1] > 1) {
      out.push(null);
    }
    out.push(n);
  });
  return out;
}

/** The numbered buttons: one `active` and one `inactive` design template, repeated per page. */
export function FigmaPageList({
  active,
  inactive,
}: {
  active: ReactElement<Interactive>;
  inactive: ReactElement<Interactive>;
}) {
  const pagination = useFigmaPagination();
  if (!pagination.known || pagination.totalPages === null) {
    return (
      <>
        {active}
        {inactive}
      </>
    );
  }
  return (
    <>
      {visiblePages(pagination.page, pagination.totalPages).map((page, index) => {
        if (page === null) {
          return (
            <span key={`gap-${index}`} aria-hidden="true" className="self-center px-1">
              …
            </span>
          );
        }
        const current = page === pagination.page;
        const template = current ? active : inactive;
        return (
          <PageSlotContext.Provider key={page} value={{ page }}>
            {interactive(template, !current, () => setFigmaPage(page), {
              "aria-label": `Page ${page}`,
              "aria-current": current ? "page" : undefined,
            })}
          </PageSlotContext.Provider>
        );
      })}
    </>
  );
}
