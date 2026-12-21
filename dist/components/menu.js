"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Menu as Base } from "@base-ui/react/menu";
import { Separator } from "@base-ui/react/separator";
import { Scope } from "../scope.js";
import { part } from "../shared.js";
import { Button } from "./button.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";
function Root({ color, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(Base.Root, { ...props }) }));
}
function Trigger({ render, children, ...props }) {
    return (_jsx(Base.Trigger, { render: render ?? _jsx(Button, { variant: "outline" }), ...props, children: render ? (children) : (_jsxs(_Fragment, { children: [children, _jsx(Icon, { name: "chevron-down" })] })) }));
}
function Popup({ color, className, container, positionerProps, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(Base.Portal, { container: container, children: _jsx(Base.Positioner, { className: "cr-positioner", sideOffset: 7, align: "start", ...positionerProps, children: _jsx(Base.Popup, { className: part("cr cr-popup cr-menu", className), "data-crayon": useCrayon(color), ...props }) }) }) }));
}
function CheckboxItem({ children, ...props }) {
    return (_jsxs(Base.CheckboxItem, { closeOnClick: false, ...props, children: [children, _jsx(Base.CheckboxItemIndicator, { keepMounted: true, className: "cr-selected", children: _jsx(Icon, { name: "check" }) })] }));
}
function RadioItem({ children, ...props }) {
    return (_jsxs(Base.RadioItem, { ...props, children: [children, _jsx(Base.RadioItemIndicator, { keepMounted: true, className: "cr-selected", children: _jsx(Icon, { name: "check" }) })] }));
}
function SubmenuTrigger({ children, ...props }) {
    return (_jsxs(Base.SubmenuTrigger, { ...props, children: [children, _jsx(Icon, { name: "chevron-right", className: "cr-submenu-chevron" })] }));
}
function GroupLabel(props) {
    return _jsx(Base.GroupLabel, { ...props, className: part("cr-group-label", props.className) });
}
export const Menu = {
    Root,
    Trigger,
    Popup,
    CheckboxItem,
    RadioItem,
    SubmenuTrigger,
    GroupLabel,
    Item: Base.Item,
    LinkItem: Base.LinkItem,
    Group: Base.Group,
    Separator,
    RadioGroup: Base.RadioGroup,
    SubmenuRoot: Base.SubmenuRoot,
};
