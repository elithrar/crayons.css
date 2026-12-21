import { jsx as _jsx } from "react/jsx-runtime";
import { iconNames, stickerNames } from "../art.js";
import { cx } from "../shared.js";
export { iconNames, stickerNames };
/** A monochrome, recolorable wax drawing. It inherits currentColor by default. */
export function Icon({ name, color, size, label, className, style, ...props }) {
    return (_jsx("span", { className: cx("cr cr-icon", className), "data-icon": name, "data-crayon": color, style: { fontSize: size, ...style }, "aria-hidden": label ? undefined : true, role: label ? "img" : undefined, "aria-label": label, ...props }));
}
/** A full-color illustration. */
export function Sticker({ name, size, label, className, style, ...props }) {
    return (_jsx("span", { className: cx("cr cr-sticker", className), "data-sticker": name, style: { fontSize: size, ...style }, "aria-hidden": label ? undefined : true, role: label ? "img" : undefined, "aria-label": label, ...props }));
}
