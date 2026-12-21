"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Collapsible as Base } from "@base-ui/react/collapsible";
import { Scope, useCrayon } from "../scope.js";
import { part } from "../shared.js";
import { Icon } from "./icon.js";
function Root({ className, color, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(Base.Root, { "data-crayon": useCrayon(color), className: part("cr cr-fold", className), ...props }) }));
}
function Trigger({ children, className, ...props }) {
    return (_jsxs(Base.Trigger, { className: part("cr cr-fold-trigger", className), ...props, children: [children, _jsx(Icon, { name: "chevron-down" })] }));
}
function Panel({ className, ...props }) {
    return _jsx(Base.Panel, { className: part("cr cr-fold-panel", className), ...props });
}
export const Collapsible = { Root, Trigger, Panel };
