import { Slider as Base } from "@base-ui/react/slider";
import type { ReactNode, Ref } from "react";
import { type Painted, type SketchProps } from "../shared.js";
type SliderValue = number | readonly number[];
export type SliderProps<Value extends SliderValue = number> = Omit<Painted<Base.Root.Props<Value>>, "children"> & SketchProps & {
    label?: ReactNode;
    showValue?: boolean;
    /** One name per handle when controlling a range. */
    thumbLabels?: readonly string[];
    getAriaValueText?: Base.Thumb.Props["getAriaValueText"];
    ref?: Ref<HTMLDivElement>;
};
export declare function Slider<Value extends SliderValue = number>({ className, color, label, showValue, sketchIn, thumbLabels, getAriaValueText, tabIndex, "aria-label": name, "aria-labelledby": labelledBy, "aria-describedby": describedBy, ...props }: SliderProps<Value>): import("react").JSX.Element;
export {};
