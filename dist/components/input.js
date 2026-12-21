"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { Field } from "@base-ui/react/field";
import { Input as BaseInput } from "@base-ui/react/input";
import { useFormControl } from "../form-context.js";
import { Scope } from "../scope.js";
import { cx, part } from "../shared.js";
import { useCrayon } from "./palette.js";
export function Input({ color, className, ...props }) {
    const control = useFormControl(props.disabled);
    return (_jsx(BaseInput, { className: part("cr cr-input", className), "data-crayon": useCrayon(color), ...props, disabled: control.disabled }, control.revision));
}
/** Place one Input alongside an icon, a unit or an independently labelled action. */
export function InputGroup({ color, className, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx("div", { className: cx("cr cr-input cr-input-group", className), "data-crayon": useCrayon(color), ...props }) }));
}
export function Textarea({ color, className, value, defaultValue, disabled, required, name, id, ...props }) {
    const control = useFormControl(disabled);
    return (_jsx(Field.Control, { className: cx("cr cr-input cr-textarea", className), "data-crayon": useCrayon(color), value: value, defaultValue: defaultValue, disabled: control.disabled, required: required, name: name, id: id, render: _jsx("textarea", { rows: 3, ...props }) }, control.revision));
}
