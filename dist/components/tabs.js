"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { Tabs as Base } from "@base-ui/react/tabs";
import { Scope } from "../scope.js";
import { part } from "../shared.js";
import { useCrayon } from "./palette.js";
function Root({ color, className, sketchIn, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(Base.Root, { className: part("cr cr-tabs", className), "data-crayon": useCrayon(color), "data-sketch-in": sketchIn || undefined, ...props }) }));
}
function List(props) {
    return _jsx(Base.List, { ...props, className: part("cr cr-tab-list", props.className) });
}
function Tab(props) {
    return _jsx(Base.Tab, { ...props, className: part("cr cr-tab", props.className) });
}
function Panel(props) {
    return _jsx(Base.Panel, { ...props, className: part("cr cr-tab-panel", props.className) });
}
export const Tabs = { Root, List, Tab, Panel };
