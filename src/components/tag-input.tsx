"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type ReactNode,
} from "react";
import { Field } from "@base-ui/react/field";
import { useFormControl } from "../form-context.js";
import { cx, type Painted } from "../shared.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";

export type TagInputLabels = {
  remove?: (tag: string) => string;
  limit?: (max: number) => string;
  count?: (total: number) => string;
};

export type TagInputProps = Omit<
  Painted<ComponentPropsWithRef<"input">>,
  "type" | "value" | "defaultValue" | "children" | "onChange" | "size"
> & {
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

const separators = /[,\r\n]/;
const noTags: readonly string[] = [];

/** Submit one form entry per accepted tag. A rejected draft remains editable. */
export function TagInput({
  label,
  description,
  value,
  defaultValue = noTags,
  onValueChange,
  maxTags,
  validate,
  disabled: disabledProp,
  readOnly,
  name,
  id,
  labels,
  color,
  form,
  className,
  onKeyDown,
  onBlur,
  onPaste,
  required,
  "aria-describedby": describedBy,
  ...props
}: TagInputProps) {
  const generated = useId();
  const inputId = id ?? generated;
  const frame = useRef<HTMLDivElement>(null);
  const composing = useRef(false);
  const [local, setLocal] = useState<readonly string[]>(defaultValue);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const tags = [...new Set(value ?? local)].filter((tag) => tag.trim().length > 0);
  const { disabled, revision } = useFormControl(disabledProp);
  const editable = !disabled && !readOnly;
  const crayon = useCrayon(color);

  useEffect(() => {
    const input = frame.current?.querySelector("input");
    if (!input) return;
    const reset = (event: Event) => {
      if (event.target !== input.form || event.defaultPrevented) return;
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
    if (input?.form && (form || !input.form.noValidate)) input.setCustomValidity(error);
  }, [error, form, revision]);

  function update(next: string[]) {
    if (value === undefined) setLocal(next);
    onValueChange?.(next);
  }

  function commit(text: string) {
    const known = new Set(tags);
    const rejected: string[] = [];
    let message = "";
    for (const fragment of text.split(separators)) {
      const tag = fragment.trim();
      if (!tag || known.has(tag)) continue;
      const limit = maxTags !== undefined && known.size >= maxTags;
      const issue = limit
        ? (labels?.limit?.(maxTags) ?? "You can add up to " + maxTags + " tags.")
        : validate?.(tag);
      if (issue) {
        rejected.push(tag);
        message ||= issue;
      } else known.add(tag);
    }
    if (known.size > tags.length) update([...known]);
    setDraft(rejected.join(", "));
    setError(message);
  }

  function remove(index: number) {
    if (!editable) return;
    update(tags.filter((_, i) => i !== index));
    setError("");
    frame.current?.querySelector("input")?.focus();
  }

  const help =
    [describedBy, description && generated + "-help", error && generated + "-error"]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <Field.Root
      key={revision}
      className="cr cr-field cr-tags"
      data-crayon={crayon}
      disabled={disabled}
      validate={() => error || null}
    >
      <label className="cr-label" htmlFor={inputId}>
        {label}
      </label>
      <div
        ref={frame}
        className="cr cr-input cr-chips cr-chip-list"
        data-disabled={disabled || undefined}
        data-invalid={error ? "" : undefined}
      >
        {tags.map((tag, index) => (
          <span className="cr cr-chip" key={tag} data-crayon={crayon}>
            <span>{tag}</span>
            {!readOnly && (
              <button
                className="cr cr-chip-remove"
                type="button"
                aria-label={labels?.remove?.(tag) ?? "Remove " + tag}
                disabled={disabled}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => remove(index)}
              >
                <Icon name="close" />
              </button>
            )}
          </span>
        ))}
        <Field.Control
          {...props}
          data-cr-tags={name ?? ""}
          type="text"
          id={inputId}
          form={form}
          className={cx("cr cr-chip-input", className)}
          disabled={disabled}
          readOnly={readOnly}
          required={required && tags.length === 0}
          value={draft}
          aria-describedby={help}
          aria-invalid={error ? true : props["aria-invalid"]}
          onCompositionStart={(event) => {
            composing.current = true;
            props.onCompositionStart?.(event);
          }}
          onCompositionEnd={(event) => {
            composing.current = false;
            props.onCompositionEnd?.(event);
          }}
          onChange={(event) => {
            setDraft(event.currentTarget.value);
            setError("");
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (
              !editable ||
              event.defaultPrevented ||
              composing.current ||
              event.nativeEvent.isComposing ||
              event.keyCode === 229
            )
              return;
            if ((event.key === "Enter" && draft) || event.key === ",") {
              event.preventDefault();
              commit(draft);
            } else if (event.key === "Backspace" && !draft && tags.length && !event.repeat) {
              event.preventDefault();
              remove(tags.length - 1);
            }
          }}
          onBlur={(event) => {
            onBlur?.(event);
            // Committing on blur also handles Tab without ever trapping focus.
            if (editable && !event.defaultPrevented && !composing.current && draft) commit(draft);
          }}
          onPaste={(event) => {
            onPaste?.(event);
            if (!editable || event.defaultPrevented || composing.current) return;
            const paste = event.clipboardData.getData("text/plain");
            if (!separators.test(paste)) return;
            event.preventDefault();
            const { selectionStart, selectionEnd, value: text } = event.currentTarget;
            commit(
              text.slice(0, selectionStart ?? text.length) +
                paste +
                text.slice(selectionEnd ?? text.length),
            );
          }}
        />
      </div>
      {name &&
        tags.map((tag) => (
          <input key={tag} type="hidden" name={name} form={form} disabled={disabled} value={tag} />
        ))}
      {description && (
        <span className="cr-description" id={generated + "-help"}>
          {description}
        </span>
      )}
      {!error && <Field.Error className="cr-error" />}
      {error && (
        <span className="cr-error" id={generated + "-error"} role="alert">
          {error}
        </span>
      )}
      <span className="cr-sr-only" role="status">
        {labels?.count?.(tags.length) ?? (tags.length === 1 ? "1 tag" : tags.length + " tags")}
      </span>
    </Field.Root>
  );
}
