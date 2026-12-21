"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Checkbox as Base } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseGroup } from "@base-ui/react/checkbox-group";
import { useFormControl } from "../form-context.js";
import { part } from "../shared.js";
import { Icon } from "./icon.js";
import { Scope } from "../scope.js";
import { useCrayon } from "./palette.js";
export function Checkbox({ children, color, className, sketchIn, ...props }) {
    const control = useFormControl(props.disabled);
    return (_jsxs("label", { className: "cr cr-choice", children: [_jsx(Base.Root, { className: part("cr cr-check", className), "data-crayon": useCrayon(color), "data-sketch-in": sketchIn || undefined, ...props, disabled: control.disabled, children: _jsx(Base.Indicator, { className: "cr-check-mark", children: _jsx(Icon, { name: props.indeterminate ? "minus" : "check" }) }) }, control.revision), children] }));
}
export function CheckboxGroup({ color, className, ...props }) {
    const control = useFormControl(props.disabled);
    return (_jsx(Scope, { color: color, children: _jsx(BaseGroup, { className: part("cr cr-choice-group", className), "data-crayon": useCrayon(color), ...props, disabled: control.disabled }, control.revision) }));
}
