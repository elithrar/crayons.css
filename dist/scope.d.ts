import { type ReactNode } from "react";
import type { CrayonColor } from "./components/palette.js";
export type Tint = {
    color?: CrayonColor;
};
export declare function useCrayon(color?: CrayonColor): "blue" | "graphite" | "green" | "orange" | "pink" | "purple" | "red" | "teal" | "yellow" | undefined;
/** Keep this provider mounted when an override is added or removed. Otherwise
 * React remounts the children and resets focus and uncontrolled field values. */
export declare function Scope({ color, children }: Tint & {
    children: ReactNode;
}): import("react").JSX.Element;
