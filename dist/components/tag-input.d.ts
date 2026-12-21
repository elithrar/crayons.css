import { type ComponentPropsWithRef, type ReactNode } from "react";
import { type Painted } from "../shared.js";
export type TagInputLabels = {
    remove?: (tag: string) => string;
    limit?: (max: number) => string;
    count?: (total: number) => string;
};
export type TagInputProps = Omit<Painted<ComponentPropsWithRef<"input">>, "type" | "value" | "defaultValue" | "children" | "onChange" | "size"> & {
    label: string;
    description?: ReactNode;
    value?: readonly string[];
    defaultValue?: readonly string[];
    onValueChange?: (tags: string[]) => void;
    maxTags?: number;
    /** Return an error message for a tag that needs editing. */
    validate?: (tag: string) => string | null | undefined;
    labels?: TagInputLabels;
};
/** Submit one form entry per accepted tag. A rejected draft remains editable. */
export declare function TagInput({ label, description, value, defaultValue, onValueChange, maxTags, validate, disabled: disabledProp, readOnly, name, id, labels, color, form, className, onKeyDown, onBlur, onPaste, required, "aria-describedby": describedBy, ...props }: TagInputProps): import("react").JSX.Element;
