"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { Autocomplete as Base } from "@base-ui/react/autocomplete";
import { useFormControl } from "../form-context.js";
import { Popup, List, Empty } from "../option-list.js";
import { Scope, useCrayon } from "../scope.js";
import { part } from "../shared.js";
function Root({ color, ...props }) {
    const control = useFormControl(props.disabled);
    return (_jsx(Scope, { color: color, children: _jsx(Base.Root, { ...props, disabled: control.disabled }, control.revision) }));
}
function Input({ color, className, ...props }) {
    return (_jsx(Base.Input, { ...props, "data-crayon": useCrayon(color), className: part("cr cr-input", className) }));
}
/** Suggestions help complete free text. Users may always keep their own input. */
export const Autocomplete = {
    Root,
    Input,
    Popup,
    List,
    Empty,
    Item: Base.Item,
    Clear: Base.Clear,
    Value: Base.Value,
    Collection: Base.Collection,
    Group: Base.Group,
    GroupLabel: Base.GroupLabel,
    Trigger: Base.Trigger,
    Status: Base.Status,
};
