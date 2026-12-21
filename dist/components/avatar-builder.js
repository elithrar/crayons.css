"use client";
import { createElement as _createElement } from "react";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useMemo, useState } from "react";
import { choices, designFrom, initial, keys, optionLabel, optionsFor, shuffled, } from "../avatar/design.js";
import { download } from "../avatar/download.js";
import { portrait } from "../avatar/portrait.js";
import { swatch, thumbnail } from "../avatar/thumbnail.js";
import { useFormControl } from "../form-context.js";
import { Scope, useCrayon } from "../scope.js";
import { cx } from "../shared.js";
import { AvatarPortrait } from "./avatar-portrait.js";
import { Button, IconButton } from "./button.js";
import { Icon } from "./icon.js";
import { Tabs } from "./tabs.js";
const panels = {
    Face: ["face", "skinTone", "cheeks"],
    Hair: ["hair", "hairColor", "beard"],
    Features: ["eyes", "brows", "nose", "mouth"],
    Extras: ["glasses", "shirt", "background"],
};
const labels = {
    face: "Face shape",
    skinTone: "Skin tone",
    cheeks: "Cheeks",
    hair: "Hairstyle",
    hairColor: "Hair color",
    beard: "Facial hair",
    eyes: "Eyes",
    brows: "Eyebrows",
    nose: "Nose",
    mouth: "Mouth",
    glasses: "Glasses",
    shirt: "Shirt",
    background: "Background",
};
function Options({ trait, design, change, disabled, }) {
    const { skinTone, hairColor } = design;
    const eyes = trait === "brows" ? design.eyes : initial.eyes;
    const options = useMemo(() => optionsFor(trait).map((value) => {
        const sample = { ...initial, skinTone, hairColor, eyes, [trait]: value };
        const color = swatch(trait, sample);
        return {
            value,
            title: optionLabel(trait, value),
            color,
            src: color ? undefined : thumbnail(trait, sample),
        };
    }), [trait, skinTone, hairColor, eyes]);
    return (_jsxs("div", { className: "cr-av-trait", children: [_jsxs("div", { className: "cr-av-label", "aria-hidden": "true", children: [_jsx("span", { children: labels[trait] }), _jsx("span", { children: optionLabel(trait, design[trait]) })] }), _jsx(RadioGroup, { className: "cr cr-av-choices", "data-trait": trait, "aria-label": labels[trait], value: design[trait], disabled: disabled, onValueChange: (value) => change({ ...design, [trait]: value }), children: options.map(({ value, title, src, color }) => (_jsxs(Radio.Root, { value: value, className: "cr cr-av-option", "aria-label": title, title: title, children: [color ? (_jsx("span", { className: "cr-av-swatch", style: { color } })) : (_jsx("img", { draggable: false, src: src, alt: "" })), _jsx(Radio.Indicator, { className: "cr-av-tick", children: _jsx(Icon, { name: "check" }) })] }, value))) })] }));
}
function start(present) {
    return { past: [], present, future: [] };
}
function Editor({ value, defaultValue, onValueChange, fileName = "avatar", onExportError, color, className, disabled, sketchIn, ...props }) {
    const [history, setHistory] = useState(() => start(designFrom(value ?? defaultValue)));
    // Keep the panel in place even when a fieldset disables every tab.
    const [tab, setTab] = useState("Face");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const controlled = useMemo(() => value && designFrom(value), [value]);
    // An external replacement is a new starting point. Don't undo across profiles.
    const { past, present, future } = controlled && keys(choices).some((key) => controlled[key] !== history.present[key])
        ? start(controlled)
        : history;
    function commit(next) {
        setError("");
        setHistory(next);
        onValueChange?.({ ...next.present });
    }
    function change(next) {
        commit({ past: [...past.slice(-29), present], present: next, future: [] });
    }
    async function save(format) {
        setError("");
        setSaving(true);
        try {
            await download(portrait(present), format, fileName);
        }
        catch (failure) {
            setError(`Couldn't save the ${format.toUpperCase()}. Try again or choose the other format.`);
            onExportError?.(failure, format);
        }
        finally {
            setSaving(false);
        }
    }
    const description = keys(labels)
        .map((key) => labels[key] + " – " + optionLabel(key, present[key]))
        .join(". ");
    const undo = past.at(-1);
    const redo = future.at(0);
    return (_jsx(Scope, { color: color, children: _jsx("div", { role: "group", "aria-label": "Avatar builder", ...props, className: cx("cr cr-avatar-builder", className), "data-crayon": useCrayon(color), "data-disabled": disabled || undefined, children: _jsxs("div", { className: "cr-av-studio", children: [_jsxs("div", { className: "cr-av-drawing", children: [_jsx(AvatarPortrait, { className: "cr-av-preview", value: present, alt: "Avatar preview", "aria-description": description }), _jsxs("div", { className: "cr-av-actions", children: [_jsx(IconButton, { icon: "undo", "aria-label": "Undo", title: "Undo", disabled: disabled || !undo, onClick: () => undo &&
                                            commit({ past: past.slice(0, -1), present: undo, future: [present, ...future] }) }), _jsxs(Button, { disabled: disabled, onClick: () => change(shuffled()), children: [_jsx(Icon, { name: "shuffle" }), " Shuffle"] }), _jsx(IconButton, { icon: "redo", "aria-label": "Redo", title: "Redo", disabled: disabled || !redo, onClick: () => redo &&
                                            commit({ past: [...past, present], present: redo, future: future.slice(1) }) })] }), _jsx("div", { className: "cr-av-downloads", children: ["png", "svg"].map((format) => (_jsxs(Button, { size: "sm", variant: "outline", "aria-label": `Download ${format.toUpperCase()}`, disabled: disabled || saving, onClick: () => void save(format), children: [_jsx(Icon, { name: "download" }), " ", format.toUpperCase()] }, format))) }), error && (_jsx("div", { role: "alert", className: "cr-av-error", children: error }))] }), _jsxs(Tabs.Root, { value: tab, onValueChange: (next) => {
                            if (typeof next === "string")
                                setTab(next);
                        }, sketchIn: sketchIn, children: [_jsx(Tabs.List, { "aria-label": "Avatar options", children: keys(panels).map((panel) => (_jsx(Tabs.Tab, { value: panel, disabled: disabled, children: panel }, panel))) }), keys(panels).map((panel) => (_jsx(Tabs.Panel, { value: panel, children: panels[panel].map((trait) => (_jsx(Options, { trait: trait, design: present, change: change, disabled: disabled }, trait))) }, panel)))] })] }) }) }));
}
export function AvatarBuilder(props) {
    const control = useFormControl(props.disabled);
    return _createElement(Editor, { ...props, key: control.revision, disabled: control.disabled });
}
