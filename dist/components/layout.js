"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Scope, useCrayon } from "../scope.js";
import { cx } from "../shared.js";
import { Icon } from "./icon.js";
import { Highlight } from "./content.js";
const gaps = { none: "0px", sm: "0.5rem", md: "1rem", lg: "1.5rem" };
export function Grid({ columns = "auto", minColumnWidth = "12rem", gap = "md", align, color, className, style, ...props }) {
    // Include each gap in the minimum so a row of n equal columns fits exactly.
    const space = gaps[gap];
    const track = columns === "auto"
        ? minColumnWidth
        : "max(" + minColumnWidth + ", (100% + " + space + ") / " + columns + " - " + space + ")";
    return (_jsx(Scope, { color: color, children: _jsx("div", { className: cx("cr cr-grid", className), "data-crayon": useCrayon(color), style: {
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, " + track + "), 1fr))",
                gap: space,
                alignItems: align,
                ...style,
            }, ...props }) }));
}
function Root({ className, color, ...props }) {
    const classes = cx("cr cr-flow", className);
    const crayon = useCrayon(color);
    return (_jsx(Scope, { color: color, children: _jsx("ol", { role: "list", className: classes, "data-crayon": crayon, ...props }) }));
}
function Node({ children, className, color, icon, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsxs("li", { className: cx("cr cr-flow-step", className), "data-crayon": useCrayon(color), ...props, children: [_jsx(Icon, { className: "cr-flow-arrow", name: "arrow-right" }), _jsxs("div", { className: "cr-flow-node", children: [icon && _jsx(Icon, { name: icon }), _jsx("div", { children: children })] })] }) }));
}
/** Put a Flow.Root inside for each independent branch. */
function Parallel({ label, children, className, color, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsxs("li", { className: cx("cr cr-flow-step", className), "data-crayon": useCrayon(color), ...props, children: [_jsx(Icon, { className: "cr-flow-arrow", name: "arrow-right" }), _jsxs("div", { className: "cr-flow-parallel", role: "group", "aria-label": label, children: [_jsx("div", { className: "cr-label", children: _jsx(Highlight, { children: label }) }), _jsx(Grid, { minColumnWidth: "9rem", children: children })] })] }) }));
}
export const Flow = { Root, Node, Parallel };
