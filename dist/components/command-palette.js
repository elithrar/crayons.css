"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState } from "react";
import {} from "../scope.js";
import { Autocomplete } from "./autocomplete.js";
import { Dialog } from "./dialog.js";
import { IconButton } from "./button.js";
import { Icon } from "./icon.js";
function matches(item, query) {
    const text = [item.label, item.description, ...(item.keywords ?? [])].join(" ").toLowerCase();
    return query
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .every((term) => text.includes(term));
}
/** The host decides which shortcuts open the palette. No global listener is installed. */
export function CommandPalette({ items, onSelect, trigger, open, defaultOpen = false, onOpenChange, color, title = "Commands", placeholder = "Find a command", empty = "No commands found.", closeLabel = "Close", filter = matches, }) {
    const [local, setLocal] = useState(defaultOpen);
    const input = useRef(null);
    function change(next) {
        if (open === undefined)
            setLocal(next);
        onOpenChange?.(next);
    }
    return (_jsxs(Dialog.Root, { color: color, open: open ?? local, onOpenChange: change, children: [trigger && _jsx(Dialog.Trigger, { render: trigger }), _jsxs(Dialog.Popup, { className: "cr-command", initialFocus: input, children: [_jsxs("div", { className: "cr-command-heading", children: [_jsx(Dialog.Title, { children: title }), _jsx(Dialog.Close, { render: _jsx(IconButton, { icon: "close", "aria-label": closeLabel }) })] }), _jsxs(Autocomplete.Root, { inline: true, open: true, autoHighlight: "always", keepHighlight: true, items: items, itemToStringValue: (item) => item.label, filter: filter, children: [_jsxs("div", { className: "cr-command-search", children: [_jsx(Icon, { name: "search" }), _jsx(Autocomplete.Input, { "aria-label": placeholder, ref: input, placeholder: placeholder, autoComplete: "off", spellCheck: false })] }), _jsx(Autocomplete.Empty, { children: empty }), _jsx(Autocomplete.List, { className: "cr-listbox cr-command-list", "aria-label": title, children: (item) => (_jsxs(Autocomplete.Item, { value: item, disabled: item.disabled, onClick: () => {
                                        if (item.disabled)
                                            return;
                                        change(false);
                                        onSelect(item);
                                    }, children: [item.icon && _jsx(Icon, { name: item.icon }), _jsxs("span", { children: [item.label, item.description && _jsx("small", { children: item.description })] })] }, item.id)) })] })] })] }));
}
