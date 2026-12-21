import type { CrayonColor } from "./components/palette.js";
export type Painted<Props> = Omit<Props, "color"> & {
    /** Overrides the enclosing palette for this control. */
    color?: CrayonColor;
};
export type SketchProps = {
    /** Color in a new selection over 300 ms. Off by default. Respects reduced motion. */
    sketchIn?: boolean;
};
export type AccessibleName = {
    "aria-label": string;
    "aria-labelledby"?: string;
} | {
    "aria-label"?: string;
    "aria-labelledby": string;
};
export declare function cx(...classes: Array<string | false | undefined>): string;
/** Preserve the base artwork when adding a class or a state-dependent class. */
export declare function part<State>(base: string, custom?: string | ((state: State) => string | undefined)): string | ((state: State) => string);
