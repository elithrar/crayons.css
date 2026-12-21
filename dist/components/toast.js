"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Toast as Base } from "@base-ui/react/toast";
import { Button, IconButton } from "./button.js";
import { useCrayon } from "./palette.js";
import { Scope } from "../scope.js";
function Viewport({ closeLabel }) {
    const { toasts } = Base.useToastManager();
    const color = useCrayon();
    return (_jsx(Base.Portal, { children: _jsx(Base.Viewport, { className: "cr cr-toasts", children: toasts.map((toast) => (_jsxs(Base.Root, { toast: toast, "data-crayon": color, className: "cr cr-popup cr-toast", children: [_jsxs(Base.Content, { className: "cr-toast-copy", children: [_jsx(Base.Title, { className: "cr-label" }), _jsx(Base.Description, {})] }), toast.actionProps && _jsx(Base.Action, { render: _jsx(Button, { size: "sm" }) }), _jsx(Base.Close, { "aria-hidden": false, render: _jsx(IconButton, { icon: "close", "aria-label": closeLabel, size: "sm" }) })] }, toast.id))) }) }));
}
function Provider({ color, closeLabel = "Dismiss", children, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsxs(Base.Provider, { ...props, children: [children, _jsx(Viewport, { closeLabel: closeLabel })] }) }));
}
export const Toast = {
    Provider,
    useToastManager: Base.useToastManager,
    createToastManager: Base.createToastManager,
};
