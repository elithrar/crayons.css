"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { cx, part } from "../shared.js";
import { Icon } from "./icon.js";
import { Scope } from "../scope.js";
import { useCrayon } from "./palette.js";
export function Button({ color, variant = "solid", size = "md", className, children, type = "button", loading, disabled, ...props }) {
    return (_jsxs("button", { type: type, className: cx("cr cr-button", className), "data-crayon": useCrayon(color), "data-variant": variant, "data-size": size, disabled: loading || disabled, "aria-busy": loading || undefined, ...props, children: [loading && _jsx(Icon, { name: "loading", className: "cr-spin" }), children] }));
}
export function IconButton({ icon, variant = "ghost", className, loading, ...props }) {
    return (_jsx(Button, { variant: variant, className: cx("cr-icon-button", className), loading: loading, ...props, children: !loading && _jsx(Icon, { name: icon }) }));
}
export function PlayButton({ playing = false, loading, color, className, size = "md", disabled, type = "button", ...props }) {
    return (_jsx("button", { type: type, className: cx("cr cr-disc cr-play", className), "data-crayon": useCrayon(color), "data-size": size, disabled: loading || disabled, "aria-busy": loading || undefined, "aria-label": loading ? "Loading" : playing ? "Pause" : "Play", ...props, children: _jsx(Icon, { name: loading ? "loading" : playing ? "pause" : "play", className: loading ? "cr-spin" : undefined }) }));
}
export function ButtonGroup({ color, className, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx("div", { role: "group", "data-crayon": useCrayon(color), className: cx("cr cr-group", className), ...props }) }));
}
export function ToggleButton({ color, variant = "outline", size = "md", className, ...props }) {
    return (_jsx(Toggle, { className: part("cr cr-button", className), "data-crayon": useCrayon(color), "data-variant": variant, "data-size": size, ...props }));
}
export function ToggleGroup({ className, color, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(BaseToggleGroup, { className: part("cr cr-group", className), "data-crayon": useCrayon(color), ...props }) }));
}
