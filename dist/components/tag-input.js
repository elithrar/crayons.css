"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState, } from "react";
import { Field } from "@base-ui/react/field";
import { useFormControl } from "../form-context.js";
import { cx } from "../shared.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";
const separators = /[,\r\n]/;
const noTags = [];
/** Submit one form entry per accepted tag. A rejected draft remains editable. */
export function TagInput({ label, description, value, defaultValue = noTags, onValueChange, maxTags, validate, disabled: disabledProp, readOnly, name, id, labels, color, form, className, onKeyDown, onBlur, onPaste, required, "aria-describedby": describedBy, ...props }) {
    const generated = useId();
    const inputId = id ?? generated;
    const frame = useRef(null);
    const composing = useRef(false);
    const [local, setLocal] = useState(defaultValue);
    const [draft, setDraft] = useState("");
    const [error, setError] = useState("");
    const tags = [...new Set(value ?? local)].filter((tag) => tag.trim().length > 0);
    const { disabled, revision } = useFormControl(disabledProp);
    const editable = !disabled && !readOnly;
    const crayon = useCrayon(color);
    useEffect(() => {
        const input = frame.current?.querySelector("input");
        if (!input)
            return;
        const reset = (event) => {
            if (event.target !== input.form || event.defaultPrevented)
                return;
            composing.current = false;
            setLocal(defaultValue);
            setDraft("");
            setError("");
        };
        const root = input.getRootNode();
        root.addEventListener("reset", reset);
        return () => root.removeEventListener("reset", reset);
    }, [defaultValue, revision]);
    useEffect(() => {
        // Native forms and fields associated by ID use the constraint API.
        // Descendants of a Crayons Form already register their Field validator.
        const input = frame.current?.querySelector("input");
        if (input?.form && (form || !input.form.noValidate))
            input.setCustomValidity(error);
    }, [error, form, revision]);
    function update(next) {
        if (value === undefined)
            setLocal(next);
        onValueChange?.(next);
    }
    function commit(text) {
        const known = new Set(tags);
        const rejected = [];
        let message = "";
        for (const fragment of text.split(separators)) {
            const tag = fragment.trim();
            if (!tag || known.has(tag))
                continue;
            const limit = maxTags !== undefined && known.size >= maxTags;
            const issue = limit
                ? (labels?.limit?.(maxTags) ?? "You can add up to " + maxTags + " tags.")
                : validate?.(tag);
            if (issue) {
                rejected.push(tag);
                message ||= issue;
            }
            else
                known.add(tag);
        }
        if (known.size > tags.length)
            update([...known]);
        setDraft(rejected.join(", "));
        setError(message);
    }
    function remove(index) {
        if (!editable)
            return;
        update(tags.filter((_, i) => i !== index));
        setError("");
        frame.current?.querySelector("input")?.focus();
    }
    const help = [describedBy, description && generated + "-help", error && generated + "-error"]
        .filter(Boolean)
        .join(" ") || undefined;
    return (_jsxs(Field.Root, { className: "cr cr-field cr-tags", "data-crayon": crayon, disabled: disabled, validate: () => error || null, children: [_jsx("label", { className: "cr-label", htmlFor: inputId, children: label }), _jsxs("div", { ref: frame, className: "cr cr-input cr-chips cr-chip-list", "data-disabled": disabled || undefined, "data-invalid": error ? "" : undefined, children: [tags.map((tag, index) => (_jsxs("span", { className: "cr cr-chip", "data-crayon": crayon, children: [_jsx("span", { children: tag }), !readOnly && (_jsx("button", { className: "cr cr-chip-remove", type: "button", "aria-label": labels?.remove?.(tag) ?? "Remove " + tag, disabled: disabled, onMouseDown: (e) => e.preventDefault(), onClick: () => remove(index), children: _jsx(Icon, { name: "close" }) }))] }, tag))), _jsx(Field.Control, { ...props, "data-cr-tags": name ?? "", type: "text", id: inputId, form: form, className: cx("cr cr-chip-input", className), disabled: disabled, readOnly: readOnly, required: required && tags.length === 0, value: draft, "aria-describedby": help, "aria-invalid": error ? true : props["aria-invalid"], onCompositionStart: (event) => {
                            composing.current = true;
                            props.onCompositionStart?.(event);
                        }, onCompositionEnd: (event) => {
                            composing.current = false;
                            props.onCompositionEnd?.(event);
                        }, onChange: (event) => {
                            setDraft(event.currentTarget.value);
                            setError("");
                        }, onKeyDown: (event) => {
                            onKeyDown?.(event);
                            if (!editable ||
                                event.defaultPrevented ||
                                composing.current ||
                                event.nativeEvent.isComposing ||
                                event.keyCode === 229)
                                return;
                            if ((event.key === "Enter" && draft) || event.key === ",") {
                                event.preventDefault();
                                commit(draft);
                            }
                            else if (event.key === "Backspace" && !draft && tags.length && !event.repeat) {
                                event.preventDefault();
                                remove(tags.length - 1);
                            }
                        }, onBlur: (event) => {
                            onBlur?.(event);
                            // Committing on blur also handles Tab without ever trapping focus.
                            if (editable && !event.defaultPrevented && !composing.current && draft)
                                commit(draft);
                        }, onPaste: (event) => {
                            onPaste?.(event);
                            if (!editable || event.defaultPrevented || composing.current)
                                return;
                            const paste = event.clipboardData.getData("text/plain");
                            if (!separators.test(paste))
                                return;
                            event.preventDefault();
                            const { selectionStart, selectionEnd, value: text } = event.currentTarget;
                            commit(text.slice(0, selectionStart ?? text.length) +
                                paste +
                                text.slice(selectionEnd ?? text.length));
                        } })] }), name &&
                tags.map((tag) => (_jsx("input", { type: "hidden", name: name, form: form, disabled: disabled, value: tag }, tag))), description && (_jsx("span", { className: "cr-description", id: generated + "-help", children: description })), !error && _jsx(Field.Error, { className: "cr-error" }), error && (_jsx("span", { className: "cr-error", id: generated + "-error", role: "alert", children: error })), _jsx("span", { className: "cr-sr-only", role: "status", children: labels?.count?.(tags.length) ?? (tags.length === 1 ? "1 tag" : tags.length + " tags") })] }, revision));
}
