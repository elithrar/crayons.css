"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { useMemo } from "react";
import { designFrom } from "../avatar/design.js";
import { dataUrl, portrait } from "../avatar/portrait.js";
import { cx } from "../shared.js";
export function AvatarPortrait({ value, alt, size = 128, className, ...props }) {
    const src = useMemo(() => dataUrl(portrait(designFrom(value))), [value]);
    return (_jsx("img", { ...props, className: cx("cr cr-avatar-portrait", className), width: size, height: size, src: src, alt: alt }));
}
