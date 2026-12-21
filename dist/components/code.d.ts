import { type ComponentPropsWithRef } from "react";
import { type Painted } from "../shared.js";
import { type ButtonProps } from "./button.js";
export type CopyButtonProps = Omit<ButtonProps, "type" | "children" | "dangerouslySetInnerHTML"> & {
    /** Copied as plain text, preserving whitespace. */
    text: string;
    label?: string;
    iconOnly?: boolean;
    copiedLabel?: string;
    errorLabel?: string;
    onCopyError?: (reason: unknown) => void;
};
/** Writes to the clipboard only when pressed. Keep the text visible for manual copying. */
export declare function CopyButton({ text, label, iconOnly, className, copiedLabel, errorLabel, onCopyError, onClick, ...props }: CopyButtonProps): import("react").JSX.Element;
export type CodeBlockProps = Omit<Painted<ComponentPropsWithRef<"div">>, "children" | "dangerouslySetInnerHTML"> & {
    /** Display source literally. No HTML parsing or highlighting dependencies. */
    source: string;
    language?: string;
    /** Customize the button or pass false to hide it. */
    copyButtonProps?: Omit<CopyButtonProps, "text"> | false;
};
export declare function CodeBlock({ color, source, language, copyButtonProps, className, ...props }: CodeBlockProps): import("react").JSX.Element;
export type ClipboardTextProps = Omit<Painted<ComponentPropsWithRef<"span">>, "children" | "dangerouslySetInnerHTML"> & {
    text: string;
    inline?: boolean;
    copyButtonProps?: Omit<CopyButtonProps, "text">;
};
/** Keep the displayed and copied strings identical, including whitespace. */
export declare function ClipboardText({ text, inline, copyButtonProps, color, className, ...props }: ClipboardTextProps): import("react").JSX.Element;
