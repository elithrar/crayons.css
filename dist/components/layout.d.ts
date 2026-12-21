import type { ComponentPropsWithRef, CSSProperties } from "react";
import { type Painted } from "../shared.js";
import { type IconName } from "./icon.js";
export type GridProps = Painted<ComponentPropsWithRef<"div">> & {
    /** Upper limit. Tracks collapse automatically when they no longer fit. */
    columns?: 1 | 2 | 3 | 4 | 5 | 6 | "auto";
    /** Minimum track width, expressed as a CSS length. Defaults to 12rem. */
    minColumnWidth?: string;
    gap?: "none" | "sm" | "md" | "lg";
    align?: CSSProperties["alignItems"];
};
export declare function Grid({ columns, minColumnWidth, gap, align, color, className, style, ...props }: GridProps): import("react").JSX.Element;
export type FlowProps = Painted<ComponentPropsWithRef<"ol">>;
export type FlowNodeProps = Painted<Omit<ComponentPropsWithRef<"li">, "value">> & {
    icon?: IconName;
};
export type FlowParallelProps = Painted<Omit<ComponentPropsWithRef<"li">, "value">> & {
    label: string;
};
declare function Root({ className, color, ...props }: FlowProps): import("react").JSX.Element;
declare function Node({ children, className, color, icon, ...props }: FlowNodeProps): import("react").JSX.Element;
/** Put a Flow.Root inside for each independent branch. */
declare function Parallel({ label, children, className, color, ...props }: FlowParallelProps): import("react").JSX.Element;
export declare const Flow: {
    Root: typeof Root;
    Node: typeof Node;
    Parallel: typeof Parallel;
};
export {};
