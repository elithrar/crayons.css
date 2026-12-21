"use client";

import { useMemo, type ComponentPropsWithRef } from "react";
import { designFrom, type AvatarDesign } from "../avatar/design.js";
import { dataUrl, portrait } from "../avatar/portrait.js";
import { cx } from "../shared.js";

export type { AvatarDesign } from "../avatar/design.js";

export type AvatarPortraitProps = Omit<
  ComponentPropsWithRef<"img">,
  "src" | "srcSet" | "children" | "width" | "height"
> & {
  /** Supply a name, or an empty string for a decorative portrait. */
  alt: string;
  /** Side length in pixels. Defaults to 128. */
  size?: number;
  /** The choices returned by AvatarBuilder. Omitted traits get their defaults. */
  value?: Partial<AvatarDesign>;
};

export function AvatarPortrait({
  value,
  alt,
  size = 128,
  className,
  ...props
}: AvatarPortraitProps) {
  const src = useMemo(() => dataUrl(portrait(designFrom(value))), [value]);
  return (
    <img
      {...props}
      className={cx("cr cr-avatar-portrait", className)}
      width={size}
      height={size}
      src={src}
      alt={alt}
    />
  );
}
