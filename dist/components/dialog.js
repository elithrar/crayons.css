"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Dialog as Base } from "@base-ui/react/dialog";
import { AlertDialog as Alert } from "@base-ui/react/alert-dialog";
import { use } from "react";
import { IsModal } from "../modal-context.js";
import { Scope } from "../scope.js";
import { cx, part } from "../shared.js";
import { Button } from "./button.js";
import { useCrayon } from "./palette.js";
function Root({ color, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(IsModal, { value: (props.modal ?? true) === true, children: _jsx(Base.Root, { ...props }) }) }));
}
function Trigger({ render = _jsx(Button, { variant: "outline" }), ...props }) {
    return _jsx(Base.Trigger, { render: render, ...props });
}
function Popup({ color, className, container, ...props }) {
    const modal = use(IsModal);
    return (_jsx(Scope, { color: color, children: _jsxs(Base.Portal, { container: container, children: [modal && _jsx(Base.Backdrop, { className: "cr-backdrop" }), _jsx(Base.Viewport, { className: "cr-viewport", "data-modal": modal, children: _jsx(Base.Popup, { className: part("cr cr-popup cr-dialog", className), "data-crayon": useCrayon(color), ...props }) })] }) }));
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
function Actions({ className, ...props }) {
    return _jsx("div", { className: cx("cr cr-actions", className), ...props });
}
export const Dialog = { Root, Trigger, Popup, Title, Description, Actions, Close };
function AlertRoot({ color, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(IsModal, { value: true, children: _jsx(Alert.Root, { ...props }) }) }));
}
function AlertTrigger({ render = _jsx(Button, { variant: "outline" }), ...props }) {
    return _jsx(Alert.Trigger, { render: render, ...props });
}
export const AlertDialog = {
    Root: AlertRoot,
    Trigger: AlertTrigger,
    Popup,
    Title,
    Description,
    Actions,
    Close,
};
