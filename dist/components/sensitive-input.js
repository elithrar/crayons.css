"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { PasswordFieldPreview as Base } from "@base-ui/react/password-field";
import { useFormControl } from "../form-context.js";
import { useCrayon } from "../scope.js";
import { part } from "../shared.js";
import { Button } from "./button.js";
/** Keeps the native input mounted when changing visibility. */
export function SensitiveInput({ color, id, disabled, className, revealed, defaultRevealed, onRevealedChange, showLabel = "Show", hideLabel = "Hide", ...props }) {
    const control = useFormControl(disabled);
    const crayon = useCrayon(color);
    return (_jsx(Base.Root, { id: id, disabled: control.disabled, revealed: revealed, defaultRevealed: defaultRevealed, onRevealedChange: onRevealedChange, children: _jsxs(Base.Group, { className: "cr cr-input cr-input-group cr-sensitive", "data-crayon": crayon, children: [_jsx(Base.Input, { className: part("cr cr-input", className), "data-crayon": crayon, ...props }), _jsxs(Base.Toggle, { "aria-label": showLabel, render: _jsx(Button, { size: "sm", variant: "ghost", color: crayon }), children: [_jsx(Base.ToggleIndicator, { match: "off", children: showLabel }), _jsx(Base.ToggleIndicator, { match: "on", children: hideLabel })] })] }) }, control.revision));
}
