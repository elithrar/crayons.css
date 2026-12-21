import { type ComponentPropsWithRef } from "react";
import { type AvatarDesign } from "../avatar/design.js";
export type { AvatarDesign } from "../avatar/design.js";
export type AvatarPortraitProps = Omit<ComponentPropsWithRef<"img">, "src" | "srcSet" | "children" | "width" | "height"> & {
    /** Supply a name, or an empty string for a decorative portrait. */
    alt: string;
    /** Side length in pixels. Defaults to 128. */
    size?: number;
    /** The choices returned by AvatarBuilder. Omitted traits get their defaults. */
    value?: Partial<AvatarDesign>;
};
export declare function AvatarPortrait({ value, alt, size, className, ...props }: AvatarPortraitProps): import("react").JSX.Element;
