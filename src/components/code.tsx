"use client";

import { useEffect, useRef, useState, type ComponentPropsWithRef } from "react";
import { cx, type Painted } from "../shared.js";
import { Scope, useCrayon } from "../scope.js";
import { Button, type ButtonProps } from "./button.js";
import { Icon } from "./icon.js";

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
export function CopyButton({
  text,
  label = "Copy",
  iconOnly,
  className,
  copiedLabel = "Copied",
  errorLabel = "Copy failed",
  onCopyError,
  onClick,
  ...props
}: CopyButtonProps) {
  const [result, setResult] = useState<{ text: string; status: "copied" | "error" }>();
  const latest = useRef(0);
  const status = result?.text === text ? result.status : "ready";

  const compact = iconOnly && status !== "error";
  const message = status === "copied" ? copiedLabel : status === "error" ? errorLabel : label;

  useEffect(() => {
    if (result?.status !== "copied") return;
    const timer = setTimeout(() => setResult(undefined), 2400);
    return () => clearTimeout(timer);
  }, [result]);

  async function copy() {
    // A permission prompt can outlive a later copy of different text.
    const request = ++latest.current;
    try {
      await navigator.clipboard.writeText(text);
      if (request === latest.current) setResult({ text, status: "copied" });
    } catch (reason) {
      if (request !== latest.current) return;
      setResult({ text, status: "error" });
      onCopyError?.(reason);
    }
  }

  return (
    <Button
      aria-live="polite"
      className={cx(compact && "cr-icon-button", className)}
      title={compact ? message : undefined}
      {...props}
      type="button"
      data-copy-state={status}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) void copy();
      }}
    >
      <Icon name={status === "copied" ? "check" : status === "error" ? "warning" : "copy"} />
      {compact ? <span className="cr-sr-only">{message}</span> : message}
    </Button>
  );
}

export type CodeBlockProps = Omit<
  Painted<ComponentPropsWithRef<"div">>,
  "children" | "dangerouslySetInnerHTML"
> & {
  /** Display source literally. No HTML parsing or highlighting dependencies. */
  source: string;
  language?: string;
  /** Customize the button or pass false to hide it. */
  copyButtonProps?: Omit<CopyButtonProps, "text"> | false;
};

export function CodeBlock({
  color,
  source,
  language,
  copyButtonProps,
  className,
  ...props
}: CodeBlockProps) {
  return (
    <Scope color={color}>
      <div className={cx("cr cr-code", className)} data-crayon={useCrayon(color)} {...props}>
        {(language || copyButtonProps !== false) && (
          <div className="cr-code-heading">
            {language && <span>{language}</span>}
            {copyButtonProps !== false && (
              <CopyButton
                size="sm"
                variant="outline"
                errorLabel="Select the text to copy"
                {...copyButtonProps}
                text={source}
              />
            )}
          </div>
        )}
        <pre tabIndex={0} role="region" aria-label={language || "Code"}>
          <code>{source}</code>
        </pre>
      </div>
    </Scope>
  );
}

export type ClipboardTextProps = Omit<
  Painted<ComponentPropsWithRef<"span">>,
  "children" | "dangerouslySetInnerHTML"
> & {
  text: string;
  inline?: boolean;
  copyButtonProps?: Omit<CopyButtonProps, "text">;
};

/** Keep the displayed and copied strings identical, including whitespace. */
export function ClipboardText({
  text,
  inline,
  copyButtonProps,
  color,
  className,
  ...props
}: ClipboardTextProps) {
  return (
    <Scope color={color}>
      <span
        className={cx("cr cr-clipboard", className)}
        data-inline={inline || undefined}
        data-crayon={useCrayon(color)}
        {...props}
      >
        <code dir="auto">{text}</code>
        <CopyButton
          size="sm"
          variant={inline ? "ghost" : "outline"}
          iconOnly={inline}
          {...copyButtonProps}
          text={text}
        />
      </span>
    </Scope>
  );
}
