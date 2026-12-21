import type { ReactNode } from "react";
import { RadioGroup } from "@base-ui/react/radio-group";
export { DirectionProvider, type TextDirection } from "@base-ui/react/direction-provider";
export { useCrayon } from "../scope.js";
export declare const colors: readonly ["yellow", "orange", "red", "pink", "purple", "blue", "teal", "green", "graphite"];
export type CrayonColor = (typeof colors)[number];
export type CrayonsProps = {
    color: CrayonColor;
    children: ReactNode;
};
/** Provides a color across React portals without adding a wrapper to the page. */
export declare function Crayons({ color, children }: CrayonsProps): import("react").JSX.Element;
export type ColorPickerProps = Omit<RadioGroup.Props<CrayonColor>, "children" | "color"> & {
    /** Color choices in display order. */
    colors?: readonly CrayonColor[];
    /** Provide the label for each crayon, e.g. for a translated interface. */
    getLabel?: (color: CrayonColor) => string;
};
export declare function ColorPicker({ className, colors: options, getLabel, "aria-label": label, ...props }: ColorPickerProps): import("react").JSX.Element;
