"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Children } from "react";
import { Button, IconButton } from "./button.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";
import { Scope } from "../scope.js";
import { cx } from "../shared.js";
export function Breadcrumbs({ color, className, children, ...props }) {
    const items = Children.toArray(children);
    return (_jsx(Scope, { color: color, children: _jsx("nav", { className: cx("cr cr-crumbs", className), "aria-label": "Breadcrumbs", "data-crayon": useCrayon(color), ...props, children: _jsx("ol", { children: items.map((item, index) => (_jsxs("li", { children: [index > 0 && _jsx(Icon, { name: "chevron-right" }), item] }, index))) }) }) }));
}
/** Keep the first, last and neighboring pages visible even in very large lists. */
function pages(count, current) {
    if (count <= 6)
        return Array.from({ length: count }, (_, i) => i + 1);
    const center = Math.max(3, Math.min(current, count - 2));
    return [1, center - 1, center, center + 1, count];
}
export function Pagination({ page, pageCount, onPageChange, className, color, previousLabel = "Previous page", nextLabel = "Next page", getPageLabel = (value) => "Page " + value, ...props }) {
    const activeColor = useCrayon(color);
    if (!Number.isSafeInteger(pageCount) || pageCount < 1)
        return null;
    const current = Number.isSafeInteger(page) ? Math.max(1, Math.min(page, pageCount)) : 1;
    const visible = pages(pageCount, current);
    return (_jsx(Scope, { color: color, children: _jsxs("nav", { className: cx("cr cr-pages", className), "data-crayon": activeColor, "aria-label": "Pagination", ...props, children: [_jsx(IconButton, { size: "sm", icon: "chevron-left", "aria-label": previousLabel, disabled: current === 1, onClick: () => onPageChange(current - 1) }), visible.map((entry, i) => (_jsxs("span", { className: "cr-page", children: [entry > (visible[i - 1] ?? 0) + 1 && _jsx("span", { "aria-hidden": "true", children: "\u2026" }), _jsx(Button, { size: "sm", "aria-current": entry === current ? "page" : undefined, variant: entry === current ? "solid" : "ghost", onClick: () => onPageChange(entry), "aria-label": getPageLabel(entry), children: entry })] }, entry))), _jsx(IconButton, { size: "sm", icon: "chevron-right", "aria-label": nextLabel, disabled: current === pageCount, onClick: () => onPageChange(current + 1) })] }) }));
}
