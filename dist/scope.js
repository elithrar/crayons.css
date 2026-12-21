"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext } from "react";
const Palette = createContext(undefined);
export function useCrayon(color) {
    const inherited = useContext(Palette);
    return color ?? inherited;
}
/** Keep this provider mounted when an override is added or removed. Otherwise
 * React remounts the children and resets focus and uncontrolled field values. */
export function Scope({ color, children }) {
    return _jsx(Palette, { value: useCrayon(color), children: children });
}
