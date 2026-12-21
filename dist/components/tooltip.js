"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Tooltip as Base } from "@base-ui/react/tooltip";
import { cloneElement, useId, useState, } from "react";
import { cx } from "../shared.js";
import { useCrayon } from "./palette.js";
export function Tooltip({ content, children, color, className, side = "top", delay = 350, ...props }) {
    const id = useId();
    const [visible, setVisible] = useState(props.defaultOpen ?? false);
    const description = [children.props["aria-describedby"], id].filter(Boolean).join(" ");
    return (_jsxs(Base.Root, { ...props, onOpenChange: (open, details) => {
            props.onOpenChange?.(open, details);
            if (!details.isCanceled && props.open === undefined)
                setVisible(open);
        }, children: [_jsx(Base.Trigger, { delay: delay, render: (props.open ?? visible)
                    ? cloneElement(children, { "aria-describedby": description })
                    : children }), _jsx(Base.Portal, { children: _jsx(Base.Positioner, { side: side, sideOffset: 8, className: "cr-positioner", children: _jsx(Base.Popup, { id: id, role: "tooltip", "data-crayon": useCrayon(color), className: cx("cr cr-popup cr-tooltip", className), children: content }) }) })] }));
}
