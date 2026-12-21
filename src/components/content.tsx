"use client";

import type { ComponentPropsWithRef } from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { cx, part, type Painted } from "../shared.js";
import { Scope } from "../scope.js";
import { useCrayon } from "./palette.js";

export type PaperProps = Painted<ComponentPropsWithRef<"div">>;
export function Paper({ color, className, ...props }: PaperProps) {
  return (
    <Scope color={color}>
      <div className={cx("cr cr-paper", className)} data-crayon={useCrayon(color)} {...props} />
    </Scope>
  );
}

export type CardProps = PaperProps & { tape?: boolean };
export function Card({ color, className, tape, ...props }: CardProps) {
  return (
    <Scope color={color}>
      <div
        className={cx("cr cr-card", className)}
        data-crayon={useCrayon(color)}
        data-tape={tape || undefined}
        {...props}
      />
    </Scope>
  );
}

export type HeadingProps = Painted<ComponentPropsWithRef<"h2">> & { level?: 1 | 2 | 3 | 4 | 5 | 6 };
const tags = { 1: "h1", 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" } as const;
export function Heading({ level = 2, color, className, ...props }: HeadingProps) {
  const Tag = tags[level];
  return <Tag className={cx("cr cr-heading", className)} data-crayon={color} {...props} />;
}

export type TextProps = Painted<ComponentPropsWithRef<"p">>;
export function Text({ color, className, ...props }: TextProps) {
  return <p className={cx("cr cr-text", className)} data-crayon={color} {...props} />;
}

export type HighlightProps = Painted<ComponentPropsWithRef<"mark">>;
export function Highlight({ color, className, ...props }: HighlightProps) {
  return (
    <mark className={cx("cr cr-highlight", className)} data-crayon={useCrayon(color)} {...props} />
  );
}

export type LinkProps = Painted<ComponentPropsWithRef<"a">>;
export function Link({ color, className, children, ...props }: LinkProps) {
  return (
    <a className={cx("cr cr-link", className)} data-crayon={useCrayon(color)} {...props}>
      {children}
    </a>
  );
}

export type BadgeProps = Painted<ComponentPropsWithRef<"span">>;
export function Badge({ color, className, ...props }: BadgeProps) {
  return (
    <span className={cx("cr cr-badge", className)} data-crayon={useCrayon(color)} {...props} />
  );
}

export function Kbd({ className, ...props }: ComponentPropsWithRef<"kbd">) {
  return <kbd className={cx("cr cr-kbd", className)} {...props} />;
}

export type AvatarProps = Omit<
  Painted<ComponentPropsWithRef<typeof BaseAvatar.Root>>,
  "children"
> & {
  name: string;
  src?: string;
  size?: number | string;
};

export function Avatar({ name, src, color, className, size, style, ...props }: AvatarProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join("")
    .toUpperCase();
  return (
    <BaseAvatar.Root
      className={part("cr cr-avatar", className)}
      data-crayon={useCrayon(color)}
      role="img"
      aria-label={name}
      style={
        typeof style === "function"
          ? (state) => ({ fontSize: size, ...style(state) })
          : { fontSize: size, ...style }
      }
      {...props}
    >
      {src && <BaseAvatar.Image alt="" className="cr-avatar-image" src={src} />}
      <BaseAvatar.Fallback className="cr-avatar-fallback">{initials}</BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
}

export type SeparatorProps = Painted<ComponentPropsWithRef<"div">> & {
  orientation?: "horizontal" | "vertical";
};

export function Separator({
  color,
  className,
  orientation = "horizontal",
  ...props
}: SeparatorProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cx("cr cr-separator", className)}
      data-crayon={color}
      {...props}
    />
  );
}

export type TableProps = Painted<ComponentPropsWithRef<"table">> & {
  /** Provide a caption for keyboard and screen reader users. */
  caption: string;
};

export function Table({ color, caption, children, className, ...props }: TableProps) {
  return (
    <Scope color={color}>
      <div className="cr cr-table-scroll" tabIndex={0} role="region" aria-label={caption}>
        <table className={cx("cr cr-table", className)} data-crayon={useCrayon(color)} {...props}>
          <caption>{caption}</caption>
          {children}
        </table>
      </div>
    </Scope>
  );
}
