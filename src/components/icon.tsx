import type { ComponentPropsWithRef } from "react";
import { iconNames, stickerNames } from "../art.js";
import { cx, type Painted } from "../shared.js";

export { iconNames, stickerNames };
export type IconName = (typeof iconNames)[number];
export type StickerName = (typeof stickerNames)[number];

type ArtProps<Name> = Omit<ComponentPropsWithRef<"span">, "children" | "color"> & {
  name: Name;
  /** CSS length or a number of pixels. Defaults to 1em for icons and 3rem for stickers. */
  size?: number | string;
  /** Omit the label when the drawing is decorative. */
  label?: string;
};

export type IconProps = Painted<ArtProps<IconName>>;
export type StickerProps = ArtProps<StickerName>;

/** A monochrome, recolorable wax drawing. It inherits currentColor by default. */
export function Icon({ name, color, size, label, className, style, ...props }: IconProps) {
  return (
    <span
      className={cx("cr cr-icon", className)}
      data-icon={name}
      data-crayon={color}
      style={{ fontSize: size, ...style }}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      {...props}
    />
  );
}

/** A full-color illustration. */
export function Sticker({ name, size, label, className, style, ...props }: StickerProps) {
  return (
    <span
      className={cx("cr cr-sticker", className)}
      data-sticker={name}
      style={{ fontSize: size, ...style }}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      {...props}
    />
  );
}
