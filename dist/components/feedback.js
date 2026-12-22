"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { Meter as BaseMeter } from "@base-ui/react/meter";
import { cx, part } from "../shared.js";
import { Scope } from "../scope.js";
import { TrackFill } from "../track-fill.js";
import { IconButton } from "./button.js";
import { Heading, Highlight } from "./content.js";
import { Icon, Sticker } from "./icon.js";
import { useCrayon } from "./palette.js";
const tones = {
    info: { color: "blue", icon: "info" },
    success: { color: "green", icon: "check" },
    warning: { color: "yellow", icon: "warning" },
    error: { color: "red", icon: "warning" },
};
export function Callout({ title, children, tone = "info", color, className, ...props }) {
    const crayon = color ?? tones[tone].color;
    return (_jsx(Scope, { color: crayon, children: _jsxs("aside", { className: cx("cr cr-callout", className), "data-crayon": crayon, ...props, children: [_jsx(Icon, { name: tones[tone].icon }), _jsxs("div", { children: [title && _jsx("strong", { className: "cr-label", children: title }), children] })] }) }));
}
export function Progress({ color, className, label, showValue, sketchIn, ...props }) {
    return (_jsxs(BaseProgress.Root, { "data-crayon": useCrayon(color), className: part("cr cr-gauge", className), ...props, children: [_jsxs("div", { className: "cr-gauge-meta", children: [label != null && _jsx(BaseProgress.Label, { className: "cr-label", children: label }), showValue && props.value != null && _jsx(BaseProgress.Value, { className: "cr-gauge-value" })] }), _jsx(BaseProgress.Track, { className: "cr-gauge-track", children: _jsx(BaseProgress.Indicator, { className: "cr-gauge-fill", render: _jsx(TrackFill, { sketchIn: sketchIn }) }) })] }));
}
export function Meter({ color, className, label, showValue, sketchIn, ...props }) {
    return (_jsxs(BaseMeter.Root, { "data-crayon": useCrayon(color), className: part("cr cr-gauge cr-meter", className), ...props, children: [_jsxs("div", { className: "cr-gauge-meta", children: [label != null && _jsx(BaseMeter.Label, { className: "cr-label", children: label }), showValue && _jsx(BaseMeter.Value, { className: "cr-gauge-value" })] }), _jsx(BaseMeter.Track, { className: "cr-gauge-track", children: _jsx(BaseMeter.Indicator, { className: "cr-gauge-fill", render: _jsx(TrackFill, { sketchIn: sketchIn }) }) })] }));
}
export function Spinner({ color, className, label = "Loading", ...props }) {
    return (_jsxs("span", { role: "status", className: cx("cr cr-spinner", className), "data-crayon": useCrayon(color), ...props, children: [_jsx(Icon, { name: "loading", className: "cr-spin" }), _jsx("span", { className: "cr-sr-only", children: label })] }));
}
export function Skeleton({ color, className, ...props }) {
    return (_jsx("span", { "aria-hidden": "true", className: cx("cr cr-skeleton", className), "data-crayon": useCrayon(color), ...props }));
}
export function Banner({ title, tone = "info", color, icon = tones[tone].icon, action, onDismiss, dismissLabel = "Dismiss", children, className, ...props }) {
    const crayon = color ?? tones[tone].color;
    return (_jsx(Scope, { color: crayon, children: _jsxs("div", { className: cx("cr cr-banner", className), "data-crayon": crayon, ...props, children: [_jsxs("div", { className: "cr-banner-content", children: [icon && _jsx(Icon, { name: icon }), _jsxs("div", { children: [title && _jsx("strong", { className: "cr-label", children: title }), children] })] }), action && _jsx("div", { className: "cr-banner-action", children: action }), onDismiss && (_jsx(IconButton, { icon: "close", size: "sm", "aria-label": dismissLabel, onClick: onDismiss }))] }) }));
}
export function Empty({ title, level = 2, sticker = "planet", children, action, className, color, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsxs("div", { className: cx("cr cr-empty", className), "data-crayon": useCrayon(color), ...props, children: [sticker && _jsx(Sticker, { name: sticker, size: "4.8rem" }), _jsx(Heading, { level: level, children: _jsx(Highlight, { children: title }) }), children && _jsx("div", { children: children }), action] }) }));
}
