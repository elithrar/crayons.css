import { Tooltip as Base } from "@base-ui/react/tooltip";
import { type ReactNode, type ReactElement, type AriaAttributes } from "react";
import type { Tint } from "../scope.js";
export type TooltipProps = Omit<Base.Root.Props, "children"> & Tint & {
    /** A single focusable element that accepts a ref. */
    children: ReactElement<AriaAttributes>;
    content: ReactNode;
    delay?: number;
    side?: Base.Positioner.Props["side"];
    className?: string;
};
export declare function Tooltip({ content, children, color, className, side, delay, ...props }: TooltipProps): import("react").JSX.Element;
