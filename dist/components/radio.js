"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Radio as Base } from "@base-ui/react/radio";
import { RadioGroup as BaseGroup } from "@base-ui/react/radio-group";
import { useFormControl } from "../form-context.js";
import { part } from "../shared.js";
import { Scope } from "../scope.js";
import { useCrayon } from "./palette.js";
export function RadioGroup({ color, className, ...props }) {
    const control = useFormControl(props.disabled);
    return (_jsx(Scope, { color: color, children: _jsx(BaseGroup, { className: part("cr cr-choice-group", className), "data-crayon": useCrayon(color), ...props, disabled: control.disabled }, control.revision) }));
}
export function Radio({ children, color, className, ...props }) {
    return (_jsxs("label", { className: "cr cr-choice", children: [_jsx(Base.Root, { className: part("cr cr-radio", className), "data-crayon": useCrayon(color), ...props, children: _jsx(Base.Indicator, { className: "cr-radio-dot" }) }), children] }));
}
/** A single choice that keeps the selected option when pressed again. */
export function SegmentedControl({ options, color, className, sketchIn, ...props }) {
    const control = useFormControl(props.disabled);
    return (_jsx(Scope, { color: color, children: _jsx(BaseGroup, { className: part("cr cr-segments", className), "data-crayon": useCrayon(color), "data-sketch-in": sketchIn || undefined, ...props, disabled: control.disabled, children: options.map(({ value, label, disabled }) => (_jsx(Base.Root, { value: value, disabled: disabled, className: "cr cr-segment", children: label }, value))) }, control.revision) }));
}
