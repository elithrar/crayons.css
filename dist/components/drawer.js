"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Drawer as Base } from "@base-ui/react/drawer";
import { use } from "react";
import { IsModal } from "../modal-context.js";
import { Scope } from "../scope.js";
import { part } from "../shared.js";
import { Dialog } from "./dialog.js";
import { useCrayon } from "./palette.js";
const swipes = { bottom: "down", top: "up", left: "left", right: "right" };
function Root({ color, side = "bottom", ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx(IsModal, { value: (props.modal ?? true) === true, children: _jsx(Base.Root, { ...props, swipeDirection: swipes[side] }) }) }));
}
function Popup({ color, className, container, children, ...props }) {
    const modal = use(IsModal);
    return (_jsx(Scope, { color: color, children: _jsxs(Base.Portal, { container: container, children: [modal && _jsx(Base.Backdrop, { className: "cr-backdrop cr-drawer-backdrop" }), _jsx(Base.Viewport, { className: "cr-drawer-viewport", "data-modal": modal, children: _jsxs(Base.Popup, { ...props, className: part("cr cr-popup cr-drawer", className), "data-crayon": useCrayon(color), children: [_jsx("span", { className: "cr-drawer-grip", "aria-hidden": "true" }), _jsx(Base.Content, { className: "cr-drawer-content", children: children })] }) })] }) }));
}
// Base UI shares these dialog parts, including the title and description IDs.
export const Drawer = { ...Dialog, Root, Popup };
