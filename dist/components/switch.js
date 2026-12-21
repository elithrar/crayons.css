"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Switch as Base } from "@base-ui/react/switch";
import { useFormControl } from "../form-context.js";
import { part } from "../shared.js";
import { useCrayon } from "./palette.js";
export function Switch({ children, color, className, ...props }) {
    const control = useFormControl(props.disabled);
    return (_jsxs("label", { className: "cr cr-choice", children: [_jsx(Base.Root, { className: part("cr cr-switch", className), "data-crayon": useCrayon(color), ...props, disabled: control.disabled, children: _jsx(Base.Thumb, { className: "cr-switch-thumb" }) }, control.revision), children] }));
}
