"use client";

import { Children, type ComponentPropsWithRef } from "react";
import { Button, IconButton } from "./button.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";
import { Scope } from "../scope.js";
import { cx, type Painted } from "../shared.js";

export type BreadcrumbsProps = Painted<ComponentPropsWithRef<"nav">>;
export function Breadcrumbs({ color, className, children, ...props }: BreadcrumbsProps) {
  const items = Children.toArray(children);
  return (
    <Scope color={color}>
      <nav
        className={cx("cr cr-crumbs", className)}
        aria-label="Breadcrumbs"
        data-crayon={useCrayon(color)}
        {...props}
      >
        <ol>
          {items.map((item, index) => (
            <li key={index}>
              {index > 0 && <Icon name="chevron-right" />}
              {item}
            </li>
          ))}
        </ol>
      </nav>
    </Scope>
  );
}

export type PaginationProps = Omit<Painted<ComponentPropsWithRef<"nav">>, "children"> & {
  /** A one-based page index. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  getPageLabel?: (page: number) => string;
  previousLabel?: string;
  nextLabel?: string;
};

/** Keep the first, last and neighboring pages visible even in very large lists. */
function pages(count: number, current: number) {
  if (count <= 6) return Array.from({ length: count }, (_, i) => i + 1);
  const center = Math.max(3, Math.min(current, count - 2));
  return [1, center - 1, center, center + 1, count];
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  className,
  color,
  previousLabel = "Previous page",
  nextLabel = "Next page",
  getPageLabel = (value) => "Page " + value,
  ...props
}: PaginationProps) {
  const activeColor = useCrayon(color);
  if (!Number.isSafeInteger(pageCount) || pageCount < 1) return null;
  const current = Number.isSafeInteger(page) ? Math.max(1, Math.min(page, pageCount)) : 1;
  const visible = pages(pageCount, current);
  return (
    <Scope color={color}>
      <nav
        className={cx("cr cr-pages", className)}
        data-crayon={activeColor}
        aria-label="Pagination"
        {...props}
      >
        <IconButton
          size="sm"
          icon="chevron-left"
          aria-label={previousLabel}
          disabled={current === 1}
          onClick={() => onPageChange(current - 1)}
        />
        {visible.map((entry, i) => (
          <span className="cr-page" key={entry}>
            {entry > (visible[i - 1] ?? 0) + 1 && <span aria-hidden="true">…</span>}
            <Button
              size="sm"
              aria-current={entry === current ? "page" : undefined}
              variant={entry === current ? "solid" : "ghost"}
              onClick={() => onPageChange(entry)}
              aria-label={getPageLabel(entry)}
            >
              {entry}
            </Button>
          </span>
        ))}
        <IconButton
          size="sm"
          icon="chevron-right"
          aria-label={nextLabel}
          disabled={current === pageCount}
          onClick={() => onPageChange(current + 1)}
        />
      </nav>
    </Scope>
  );
}
