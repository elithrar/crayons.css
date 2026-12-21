"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Field as BaseField } from "@base-ui/react/field";
import { Form as BaseForm } from "@base-ui/react/form";
import { useState } from "react";
import { FormRevision, FieldsetDisabled, useDisabled, useFormControl } from "../form-context.js";
import { cx, part } from "../shared.js";
import { Scope } from "../scope.js";
import { useCrayon } from "./palette.js";
export function Form({ color, children, onReset, onSubmitCapture, onFormSubmit, ...props }) {
    const [revision, setRevision] = useState(0);
    return (_jsx(Scope, { color: color, children: _jsx(BaseForm, { ...props, "data-crayon": useCrayon(color), onSubmitCapture: (event) => {
                onSubmitCapture?.(event);
                const form = event.currentTarget;
                if (!form.id)
                    return;
                // An external TagInput belongs to form.elements but has no React
                // field registration. Check it before Base UI dispatches either submit callback.
                for (const control of form.elements) {
                    if (control instanceof HTMLInputElement &&
                        control.matches("[data-cr-tags][form]:invalid")) {
                        event.preventDefault();
                        event.stopPropagation();
                        control.reportValidity();
                        return;
                    }
                }
            }, onFormSubmit: onFormSubmit &&
                ((values, details) => {
                    // Field.Control registers a single string. TagInput submits repeated
                    // entries, including tags associated with this form by ID.
                    const form = details.event.target;
                    if (!(form instanceof HTMLFormElement))
                        return onFormSubmit(values, details);
                    const names = new Set();
                    for (const control of form.elements) {
                        const name = control.getAttribute("data-cr-tags");
                        if (name && control.matches(":enabled"))
                            names.add(name);
                    }
                    if (!names.size)
                        return onFormSubmit(values, details);
                    const data = new FormData(form);
                    const tags = Object.fromEntries(Array.from(names, (name) => [name, data.getAll(name)]));
                    onFormSubmit({ ...values, ...tags }, details);
                }), onReset: (event) => {
                onReset?.(event);
                if (!event.defaultPrevented)
                    setRevision((current) => current + 1);
            }, children: _jsx(FormRevision, { value: revision, children: children }) }) }));
}
export function Field({ className, label, description, error, children, color, invalid, ...props }) {
    const control = useFormControl(props.disabled);
    return (_jsx(Scope, { color: color, children: _jsxs(BaseField.Root, { className: part("cr cr-field", className), "data-crayon": useCrayon(color), invalid: error ? true : invalid, ...props, disabled: control.disabled, children: [_jsx(BaseField.Label, { className: "cr-label", children: label }), children, description && (_jsx(BaseField.Description, { className: "cr-description", children: description })), error ? (_jsx(BaseField.Error, { className: "cr-error", match: true, children: error })) : (_jsx(BaseField.Error, { className: "cr-error" }))] }, control.revision) }));
}
export function Fieldset({ legend, children, className, color, ...props }) {
    const disabled = useDisabled(props.disabled);
    return (_jsx(Scope, { color: color, children: _jsxs("fieldset", { className: cx("cr cr-fieldset", className), "data-crayon": useCrayon(color), ...props, disabled: disabled, children: [_jsx("legend", { className: "cr-label", children: legend }), _jsx(FieldsetDisabled, { value: Boolean(disabled), children: children })] }) }));
}
/** Use htmlFor for a native control, or place the control inside the label. */
export function Label({ color, className, htmlFor, ...props }) {
    return (_jsx(Scope, { color: color, children: _jsx("label", { className: cx("cr cr-label", className), htmlFor: htmlFor, "data-crayon": useCrayon(color), ...props }) }));
}
