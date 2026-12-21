"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { Combobox as Base } from "@base-ui/react/combobox";
import { Scope, useCrayon } from "./scope.js";
import { part } from "./shared.js";
export function Popup({ color, className, container, positionerProps, width = "anchor", ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(Base.Portal, { container: container, children: _jsx(Base.Positioner, { className: "cr-positioner", sideOffset: 6, align: "start", ...positionerProps, children: _jsx(Base.Popup, { className: part("cr cr-popup cr-listbox", className), "data-crayon": useCrayon(color), "data-width": width, ...props }) }) }) }));
}
export function List(props) {
    return _jsx(Base.List, { ...props, className: part("cr-options", props.className) });
}
export function Empty(props) {
    return _jsx(Base.Empty, { ...props, className: part("cr-options-empty", props.className) });
}
