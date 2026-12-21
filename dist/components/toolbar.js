"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { Toolbar as Base } from "@base-ui/react/toolbar";
import { Button as Control } from "./button.js";
import { Scope } from "../scope.js";
import { part } from "../shared.js";
import { useCrayon } from "./palette.js";
function Root({ color, className, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(Base.Root, { className: part("cr cr-toolbar", className), "data-crayon": useCrayon(color), ...props }) }));
}
function Button({ render = _jsx(Control, { variant: "ghost", size: "sm" }), ...props }) {
    return _jsx(Base.Button, { render: render, ...props });
}
function Separator(props) {
    return _jsx(Base.Separator, { ...props, className: part("cr cr-separator", props.className) });
}
function Group(props) {
    return _jsx(Base.Group, { ...props, className: part("cr-toolbar-group", props.className) });
}
function Link(props) {
    return _jsx(Base.Link, { ...props, className: part("cr cr-link", props.className) });
}
function Input(props) {
    return _jsx(Base.Input, { ...props, className: part("cr cr-input", props.className) });
}
export const Toolbar = { Root, Button, Separator, Group, Link, Input };
