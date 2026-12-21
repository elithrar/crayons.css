import type { ComponentPropsWithRef } from "react";
import { iconNames, stickerNames } from "../art.js";
import { type Painted } from "../shared.js";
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
export declare function Icon({ name, color, size, label, className, style, ...props }: IconProps): import("react").JSX.Element;
/** A full-color illustration. */
export declare function Sticker({ name, size, label, className, style, ...props }: StickerProps): import("react").JSX.Element;
