"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { cx } from "../shared.js";
import { Scope, useCrayon } from "../scope.js";
import { Button } from "./button.js";
import { Icon } from "./icon.js";
/** Writes to the clipboard only when pressed. Keep the text visible for manual copying. */
export function CopyButton({ text, label = "Copy", iconOnly, className, copiedLabel = "Copied", errorLabel = "Copy failed", onCopyError, onClick, ...props }) {
    const [result, setResult] = useState();
    const latest = useRef(0);
    const status = result?.text === text ? result.status : "ready";
    const compact = iconOnly && status !== "error";
    const message = status === "copied" ? copiedLabel : status === "error" ? errorLabel : label;
    useEffect(() => {
        if (result?.status !== "copied")
            return;
        const timer = setTimeout(() => setResult(undefined), 2400);
        return () => clearTimeout(timer);
    }, [result]);
    async function copy() {
        // A permission prompt can outlive a later copy of different text.
        const request = ++latest.current;
        try {
            await navigator.clipboard.writeText(text);
            if (request === latest.current)
                setResult({ text, status: "copied" });
        }
        catch (reason) {
            if (request !== latest.current)
                return;
            setResult({ text, status: "error" });
            onCopyError?.(reason);
        }
    }
    return (_jsxs(Button, { "aria-live": "polite", className: cx(compact && "cr-icon-button", className), title: compact ? message : undefined, ...props, type: "button", "data-copy-state": status, onClick: (event) => {
            onClick?.(event);
            if (!event.defaultPrevented)
                void copy();
        }, children: [_jsx(Icon, { name: status === "copied" ? "check" : status === "error" ? "warning" : "copy" }), compact ? _jsx("span", { className: "cr-sr-only", children: message }) : message] }));
}
export function CodeBlock({ color, source, language, copyButtonProps, className, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsxs("div", { className: cx("cr cr-code", className), "data-crayon": useCrayon(color), ...props, children: [(language || copyButtonProps !== false) && (_jsxs("div", { className: "cr-code-heading", children: [language && _jsx("span", { children: language }), copyButtonProps !== false && (_jsx(CopyButton, { size: "sm", variant: "outline", errorLabel: "Select the text to copy", ...copyButtonProps, text: source }))] })), _jsx("pre", { tabIndex: 0, role: "region", "aria-label": language || "Code", children: _jsx("code", { children: source }) })] }) }));
}
/** Keep the displayed and copied strings identical, including whitespace. */
export function ClipboardText({ text, inline, copyButtonProps, color, className, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsxs("span", { className: cx("cr cr-clipboard", className), "data-inline": inline || undefined, "data-crayon": useCrayon(color), ...props, children: [_jsx("code", { dir: "auto", children: text }), _jsx(CopyButton, { size: "sm", variant: inline ? "ghost" : "outline", iconOnly: inline, ...copyButtonProps, text: text })] }) }));
}
