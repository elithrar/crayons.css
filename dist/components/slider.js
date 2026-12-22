"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Slider as Base } from "@base-ui/react/slider";
import { useFormControl } from "../form-context.js";
import { part } from "../shared.js";
import { TrackFill } from "../track-fill.js";
import { useCrayon } from "./palette.js";
// Default each thumb's tabIndex to zero so WebKit includes it in keyboard navigation.
export function Slider({ className, color, label, showValue, sketchIn, thumbLabels, getAriaValueText, tabIndex = 0, "aria-label": name, "aria-labelledby": labelledBy, "aria-describedby": describedBy, ...props }) {
    const values = props.value ?? props.defaultValue;
    const thumbCount = Array.isArray(values) ? values.length : 1;
    const control = useFormControl(props.disabled);
    return (_jsxs(Base.Root, { className: part("cr cr-slider", className), "data-crayon": useCrayon(color), ...props, disabled: control.disabled, children: [(label != null || showValue) && (_jsxs("div", { className: "cr-slider-meta", children: [label != null && _jsx(Base.Label, { className: "cr-label", children: label }), showValue && _jsx(Base.Value, { className: "cr-slider-value" })] })), _jsx(Base.Control, { className: "cr-slider-control", children: _jsxs(Base.Track, { className: "cr-slider-track", children: [_jsx(Base.Indicator, { className: "cr-slider-fill", render: _jsx(TrackFill, { sketchIn: sketchIn }) }), Array.from({ length: thumbCount }, (_, index) => (_jsx(Base.Thumb, { index: index, className: "cr cr-disc cr-slider-thumb", tabIndex: tabIndex, "aria-label": thumbLabels?.[index] ?? name, "aria-labelledby": thumbLabels?.[index] ? undefined : labelledBy, "aria-describedby": describedBy, getAriaValueText: getAriaValueText }, index)))] }) })] }, control.revision));
}
