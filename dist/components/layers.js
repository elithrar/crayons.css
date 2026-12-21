"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { cx, part } from "../shared.js";
import { Card } from "./content.js";
import { Dialog } from "./dialog.js";
import { IconButton } from "./button.js";
/** A paper insert on a second, colored sheet. */
export function LayerCard({ header, children, footer, className, ...props }) {
    return (_jsxs(Card, { className: cx("cr-layer", className), ...props, children: [_jsx("div", { className: "cr-layer-heading", children: header }), _jsx(Card, { className: "cr-layer-body", children: children }), footer && _jsx("div", { className: "cr-layer-footer", children: footer })] }));
}
function Popup({ title, children, description, actions, closeLabel = "Close", className, ...props }) {
    const titleId = useId();
    return (_jsxs(Dialog.Popup, { className: part("cr-layer cr-layer-dialog", className), ...props, children: [_jsxs("div", { className: "cr-layer-heading", children: [_jsxs("div", { children: [_jsx(Dialog.Title, { id: titleId, children: title }), description && _jsx(Dialog.Description, { children: description })] }), _jsx(Dialog.Close, { render: _jsx(IconButton, { icon: "close", "aria-label": closeLabel }) })] }), _jsx(Card, { className: "cr-layer-body", role: "region", "aria-labelledby": titleId, tabIndex: 0, children: children }), actions && _jsx(Dialog.Actions, { className: "cr-layer-footer", children: actions })] }));
}
export const LayerDialog = {
    Root: Dialog.Root,
    Trigger: Dialog.Trigger,
    Popup,
    Close: Dialog.Close,
};
