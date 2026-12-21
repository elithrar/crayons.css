"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { cx, part } from "../shared.js";
import { Scope } from "../scope.js";
import { useCrayon } from "./palette.js";
export function Paper({ color, className, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx("div", { className: cx("cr cr-paper", className), "data-crayon": useCrayon(color), ...props }) }));
}
export function Card({ color, className, tape, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx("div", { className: cx("cr cr-card", className), "data-crayon": useCrayon(color), "data-tape": tape || undefined, ...props }) }));
}
const tags = { 1: "h1", 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" };
export function Heading({ level = 2, color, className, ...props }) {
    const Tag = tags[level];
    return _jsx(Tag, { className: cx("cr cr-heading", className), "data-crayon": color, ...props });
}
export function Text({ color, className, ...props }) {
    return _jsx("p", { className: cx("cr cr-text", className), "data-crayon": color, ...props });
}
export function Highlight({ color, className, ...props }) {
    return (_jsx("mark", { className: cx("cr cr-highlight", className), "data-crayon": useCrayon(color), ...props }));
}
export function Link({ color, className, children, ...props }) {
    return (_jsx("a", { className: cx("cr cr-link", className), "data-crayon": useCrayon(color), ...props, children: children }));
}
export function Badge({ color, className, ...props }) {
    return (_jsx("span", { className: cx("cr cr-badge", className), "data-crayon": useCrayon(color), ...props }));
}
export function Kbd({ className, ...props }) {
    return _jsx("kbd", { className: cx("cr cr-kbd", className), ...props });
}
export function Avatar({ name, src, color, className, size, style, ...props }) {
    const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => Array.from(word)[0])
        .join("")
        .toUpperCase();
    return (_jsxs(BaseAvatar.Root, { className: part("cr cr-avatar", className), "data-crayon": useCrayon(color), role: "img", "aria-label": name, style: typeof style === "function"
            ? (state) => ({ fontSize: size, ...style(state) })
            : { fontSize: size, ...style }, ...props, children: [src && _jsx(BaseAvatar.Image, { alt: "", className: "cr-avatar-image", src: src }), _jsx(BaseAvatar.Fallback, { className: "cr-avatar-fallback", children: initials })] }));
}
export function Separator({ color, className, orientation = "horizontal", ...props }) {
    return (_jsx("div", { role: "separator", "aria-orientation": orientation, className: cx("cr cr-separator", className), "data-crayon": color, ...props }));
}
export function Table({ color, caption, children, className, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx("div", { className: "cr cr-table-scroll", tabIndex: 0, role: "region", "aria-label": caption, children: _jsxs("table", { className: cx("cr cr-table", className), "data-crayon": useCrayon(color), ...props, children: [_jsx("caption", { children: caption }), children] }) }) }));
}
