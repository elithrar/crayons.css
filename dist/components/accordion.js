"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Accordion as Base } from "@base-ui/react/accordion";
import { part } from "../shared.js";
import { Scope } from "../scope.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";
function Root({ className, color, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(Base.Root, { className: part("cr cr-accordion", className), "data-crayon": useCrayon(color), ...props }) }));
}
function Item(props) {
    return _jsx(Base.Item, { ...props, className: part("cr cr-fold", props.className) });
}
function Trigger({ children, ...props }) {
    return (_jsx(Base.Header, { className: "cr-fold-header", children: _jsxs(Base.Trigger, { ...props, className: part("cr cr-fold-trigger", props.className), children: [children, _jsx(Icon, { name: "chevron-down" })] }) }));
}
function Panel(props) {
    return _jsx(Base.Panel, { ...props, className: part("cr cr-fold-panel", props.className) });
}
export const Accordion = { Root, Item, Trigger, Panel };
