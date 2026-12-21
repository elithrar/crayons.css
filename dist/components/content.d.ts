import type { ComponentPropsWithRef } from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { type Painted } from "../shared.js";
export type PaperProps = Painted<ComponentPropsWithRef<"div">>;
export declare function Paper({ color, className, ...props }: PaperProps): import("react").JSX.Element;
export type CardProps = PaperProps & {
    tape?: boolean;
};
export declare function Card({ color, className, tape, ...props }: CardProps): import("react").JSX.Element;
export type HeadingProps = Painted<ComponentPropsWithRef<"h2">> & {
    level?: 1 | 2 | 3 | 4 | 5 | 6;
};
export declare function Heading({ level, color, className, ...props }: HeadingProps): import("react").JSX.Element;
export type TextProps = Painted<ComponentPropsWithRef<"p">>;
export declare function Text({ color, className, ...props }: TextProps): import("react").JSX.Element;
export type HighlightProps = Painted<ComponentPropsWithRef<"mark">>;
export declare function Highlight({ color, className, ...props }: HighlightProps): import("react").JSX.Element;
export type LinkProps = Painted<ComponentPropsWithRef<"a">>;
export declare function Link({ color, className, children, ...props }: LinkProps): import("react").JSX.Element;
export type BadgeProps = Painted<ComponentPropsWithRef<"span">>;
export declare function Badge({ color, className, ...props }: BadgeProps): import("react").JSX.Element;
export declare function Kbd({ className, ...props }: ComponentPropsWithRef<"kbd">): import("react").JSX.Element;
export type AvatarProps = Omit<Painted<ComponentPropsWithRef<typeof BaseAvatar.Root>>, "children"> & {
    name: string;
    src?: string;
    size?: number | string;
};
export declare function Avatar({ name, src, color, className, size, style, ...props }: AvatarProps): import("react").JSX.Element;
export type SeparatorProps = Painted<ComponentPropsWithRef<"div">> & {
    orientation?: "horizontal" | "vertical";
};
export declare function Separator({ color, className, orientation, ...props }: SeparatorProps): import("react").JSX.Element;
export type TableProps = Painted<ComponentPropsWithRef<"table">> & {
    /** Provide a caption for keyboard and screen reader users. */
    caption: string;
};
export declare function Table({ color, caption, children, className, ...props }: TableProps): import("react").JSX.Element;
