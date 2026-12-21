"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useFormControl } from "../form-context.js";
import { Scope } from "../scope.js";
import { part } from "../shared.js";
export { DirectionProvider } from "@base-ui/react/direction-provider";
export { useCrayon } from "../scope.js";
export const colors = [
    "yellow",
    "orange",
    "red",
    "pink",
    "purple",
    "blue",
    "teal",
    "green",
    "graphite",
];
/** Provides a color across React portals without adding a wrapper to the page. */
export function Crayons({ color, children }) {
    return _jsx(Scope, { color: color, children: children });
}
export function ColorPicker({ className, colors: options = colors, getLabel = (color) => color[0]?.toUpperCase() + color.slice(1), "aria-label": label = "Crayon color", ...props }) {
    const control = useFormControl(props.disabled);
    return (_jsx(RadioGroup, { "aria-label": label, className: part("cr cr-picker", className), ...props, disabled: control.disabled, children: options.map((color) => {
            const name = getLabel(color);
            return (_jsx(Radio.Root, { value: color, className: "cr cr-crayon", "data-crayon": color, "aria-label": name, title: name, children: _jsx("span", { "aria-hidden": "true", className: "cr-wrapper" }) }, color));
        }) }, control.revision));
}
