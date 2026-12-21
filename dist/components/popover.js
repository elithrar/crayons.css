"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Popover as Base } from "@base-ui/react/popover";
import { Scope } from "../scope.js";
import { part } from "../shared.js";
import { Button, IconButton } from "./button.js";
import { useCrayon } from "./palette.js";
function Root({ color, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(Base.Root, { ...props }) }));
}
function Trigger({ render = _jsx(Button, { variant: "outline" }), ...props }) {
    return _jsx(Base.Trigger, { render: render, ...props });
}
function Popup({ color, className, container, positionerProps, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(Base.Portal, { container: container, children: _jsx(Base.Positioner, { className: "cr-positioner", sideOffset: 9, ...positionerProps, children: _jsx(Base.Popup, { className: part("cr cr-popup cr-popover", className), "data-crayon": useCrayon(color), ...props }) }) }) }));
}
function Title(props) {
    return _jsx(Base.Title, { ...props, className: part("cr-popup-title", props.className) });
}
function Description(props) {
    return _jsx(Base.Description, { ...props, className: part("cr-popup-description", props.className) });
}
function Close({ render = _jsx(Button, { variant: "outline" }), ...props }) {
    return _jsx(Base.Close, { render: render, ...props });
}
export const Popover = { Root, Trigger, Popup, Title, Description, Close };
/** A click- and keyboard-operated help note for touch and pointer users. */
export function Help({ color, label, title, children, side = "top", closeLabel = "Close help", }) {
    return (_jsxs(Root, { color: color, children: [_jsx(Trigger, { render: _jsx(IconButton, { icon: "help", "aria-label": label }) }), _jsxs(Popup, { className: "cr-help", positionerProps: { side }, children: [_jsx(Title, { children: title ?? label }), _jsx(Description, { children: children }), _jsx(Close, { render: _jsx(IconButton, { className: "cr-popover-close", icon: "close", size: "sm", "aria-label": closeLabel }) })] })] }));
}
