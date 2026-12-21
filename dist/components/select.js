"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Select as Base } from "@base-ui/react/select";
import { Scope } from "../scope.js";
import { useFormControl } from "../form-context.js";
import { part } from "../shared.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";
function Root({ color, ...props }) {
    const control = useFormControl(props.disabled);
    return (_jsx(Scope, { color: color, children: _jsx(Base.Root, { ...props, disabled: control.disabled }, control.revision) }));
}
function Trigger({ color, className, children, placeholder, ...props }) {
    return (_jsxs(Base.Trigger, { className: part("cr cr-input cr-select", className), "data-crayon": useCrayon(color), ...props, children: [children ?? _jsx(Base.Value, { placeholder: placeholder }), _jsx(Base.Icon, { className: "cr-select-icon", children: _jsx(Icon, { name: "chevron-down" }) })] }));
}
function Popup({ color, className, container, positionerProps, width = "anchor", children, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(Base.Portal, { container: container, children: _jsx(Base.Positioner, { className: "cr-positioner", alignItemWithTrigger: false, sideOffset: 6, align: "start", ...positionerProps, children: _jsx(Base.Popup, { className: part("cr cr-popup cr-listbox", className), "data-crayon": useCrayon(color), "data-width": width, ...props, children: _jsx(Base.List, { className: "cr-options", children: children }) }) }) }) }));
}
function Item({ children, ...props }) {
    return (_jsxs(Base.Item, { ...props, children: [_jsx(Base.ItemText, { children: children }), _jsx(Base.ItemIndicator, { keepMounted: true, className: "cr-selected", children: _jsx(Icon, { name: "check" }) })] }));
}
function GroupLabel(props) {
    return _jsx(Base.GroupLabel, { ...props, className: part("cr-group-label", props.className) });
}
export const Select = {
    Root,
    Trigger,
    Popup,
    Item,
    GroupLabel,
    Value: Base.Value,
    Group: Base.Group,
    Separator: Base.Separator,
};
