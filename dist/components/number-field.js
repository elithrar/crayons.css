"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { NumberField as Base } from "@base-ui/react/number-field";
import { useFormControl } from "../form-context.js";
import { part } from "../shared.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";
export function NumberField({ color, className, inputProps, decrementLabel = "Decrease", incrementLabel = "Increase", "aria-label": label, "aria-labelledby": labelledBy, "aria-describedby": describedBy, ...props }) {
    const control = useFormControl(props.disabled);
    return (_jsx(Base.Root, { className: part("cr cr-number", className), "data-crayon": useCrayon(color), ...props, disabled: control.disabled, children: _jsxs(Base.Group, { className: "cr-number-group", children: [_jsx(Base.Decrement, { className: "cr cr-step", "aria-label": decrementLabel, children: _jsx(Icon, { name: "minus" }) }), _jsx(Base.Input, { "aria-label": label, "aria-labelledby": labelledBy, "aria-describedby": describedBy, ...inputProps, className: part("cr cr-input", inputProps?.className) }), _jsx(Base.Increment, { className: "cr cr-step", "aria-label": incrementLabel, children: _jsx(Icon, { name: "plus" }) })] }) }, control.revision));
}
