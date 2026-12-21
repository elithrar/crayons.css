"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Combobox as Base } from "@base-ui/react/combobox";
import { Popup, List, Empty } from "../option-list.js";
import { Scope } from "../scope.js";
import { useFormControl } from "../form-context.js";
import { part } from "../shared.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";
function Root({ color, ...props }) {
    const control = useFormControl(props.disabled);
    return (_jsx(Scope, { color: color, children: _jsx(Base.Root, { ...props, disabled: control.disabled }, control.revision) }));
}
function Input({ color, className, triggerLabel = "Show options", ...props }) {
    return (_jsxs(Base.InputGroup, { className: "cr cr-combobox", "data-crayon": useCrayon(color), children: [_jsx(Base.Input, { className: part("cr cr-input", className), ...props }), _jsx(Base.Trigger, { className: "cr cr-select-icon", "aria-label": triggerLabel, children: _jsx(Icon, { name: "chevron-down" }) })] }));
}
function Chips({ children, color, className, triggerLabel = "Show options", ...props }) {
    return (_jsx(Scope, { color: color, children: _jsxs(Base.InputGroup, { className: "cr cr-input cr-combobox cr-chips", "data-crayon": useCrayon(color), children: [_jsxs(Base.Chips, { className: "cr-chip-list", children: [_jsx(Base.Value, { children: (values) => (Array.isArray(values) ? values.map(children) : null) }), _jsx(Base.Input, { ...props, className: part("cr cr-chip-input", className) })] }), _jsx(Base.Trigger, { className: "cr cr-select-icon", "aria-label": triggerLabel, children: _jsx(Icon, { name: "chevron-down" }) })] }) }));
}
function Chip({ color, className, children, removeLabel, ...props }) {
    return (_jsxs(Base.Chip, { ...props, "data-crayon": useCrayon(color), className: part("cr cr-chip", className), children: [_jsx("span", { children: children }), _jsx(Base.ChipRemove, { "aria-label": removeLabel, className: "cr cr-chip-remove", children: _jsx(Icon, { name: "close" }) })] }));
}
function Item({ children, ...props }) {
    return (_jsxs(Base.Item, { ...props, children: [children, _jsx(Base.ItemIndicator, { keepMounted: true, className: "cr-selected", children: _jsx(Icon, { name: "check" }) })] }));
}
export const Combobox = {
    Root,
    Input,
    Chips,
    Chip,
    Popup,
    List,
    Item,
    Empty,
    Value: Base.Value,
    Collection: Base.Collection,
    Status: Base.Status,
    Group: Base.Group,
    GroupLabel: Base.GroupLabel,
    Clear: Base.Clear,
    Separator: Base.Separator,
};
