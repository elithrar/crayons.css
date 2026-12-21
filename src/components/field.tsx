"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { Form as BaseForm } from "@base-ui/react/form";
import { useState, type ComponentPropsWithRef, type ReactNode, type Ref } from "react";
import { FormRevision, FieldsetDisabled, useDisabled, useFormControl } from "../form-context.js";
import { cx, part, type Painted } from "../shared.js";
import { Scope } from "../scope.js";
import { useCrayon, type CrayonColor } from "./palette.js";

export type FormProps<Values extends object = Record<string, unknown>> = BaseForm.Props<Values> & {
  color?: CrayonColor;
  ref?: Ref<HTMLFormElement>;
};

export function Form<Values extends object = Record<string, unknown>>({
  color,
  children,
  onReset,
  onSubmitCapture,
  onFormSubmit,
  ...props
}: FormProps<Values>) {
  const [revision, setRevision] = useState(0);
  return (
    <Scope color={color}>
      <BaseForm<Values>
        {...props}
        data-crayon={useCrayon(color)}
        onSubmitCapture={(event) => {
          onSubmitCapture?.(event);
          const form = event.currentTarget;
          if (!form.id) return;
          // An external TagInput belongs to form.elements but has no React
          // field registration. Check it before Base UI dispatches either submit callback.
          for (const control of form.elements) {
            if (
              control instanceof HTMLInputElement &&
              control.matches("[data-cr-tags][form]:invalid")
            ) {
              event.preventDefault();
              event.stopPropagation();
              control.reportValidity();
              return;
            }
          }
        }}
        onFormSubmit={
          onFormSubmit &&
          ((values, details) => {
            // Field.Control registers a single string. TagInput submits repeated
            // entries, including tags associated with this form by ID.
            const form = details.event.target;
            if (!(form instanceof HTMLFormElement)) return onFormSubmit(values, details);
            const names = new Set<string>();
            for (const control of form.elements) {
              const name = control.getAttribute("data-cr-tags");
              if (name && control.matches(":enabled")) names.add(name);
            }
            if (!names.size) return onFormSubmit(values, details);
            const data = new FormData(form);
            const tags = Object.fromEntries(Array.from(names, (name) => [name, data.getAll(name)]));
            onFormSubmit({ ...values, ...tags }, details);
          })
        }
        onReset={(event) => {
          onReset?.(event);
          if (!event.defaultPrevented) setRevision((current) => current + 1);
        }}
      >
        <FormRevision value={revision}>{children}</FormRevision>
      </BaseForm>
    </Scope>
  );
}

export type FieldProps = Painted<ComponentPropsWithRef<typeof BaseField.Root>> & {
  label: ReactNode;
  description?: ReactNode;
  /** A server or form-library error, in addition to built-in validation. */
  error?: ReactNode;
};

export function Field({
  className,
  label,
  description,
  error,
  children,
  color,
  invalid,
  ...props
}: FieldProps) {
  const control = useFormControl(props.disabled);
  return (
    <Scope color={color}>
      <BaseField.Root
        key={control.revision}
        className={part("cr cr-field", className)}
        data-crayon={useCrayon(color)}
        invalid={error ? true : invalid}
        {...props}
        disabled={control.disabled}
      >
        <BaseField.Label className="cr-label">{label}</BaseField.Label>
        {children}
        {description && (
          <BaseField.Description className="cr-description">{description}</BaseField.Description>
        )}
        {error ? (
          <BaseField.Error className="cr-error" match>
            {error}
          </BaseField.Error>
        ) : (
          <BaseField.Error className="cr-error" />
        )}
      </BaseField.Root>
    </Scope>
  );
}

export type FieldsetProps = Painted<ComponentPropsWithRef<"fieldset">> & { legend: ReactNode };
export function Fieldset({ legend, children, className, color, ...props }: FieldsetProps) {
  const disabled = useDisabled(props.disabled);
  return (
    <Scope color={color}>
      <fieldset
        className={cx("cr cr-fieldset", className)}
        data-crayon={useCrayon(color)}
        {...props}
        disabled={disabled}
      >
        <legend className="cr-label">{legend}</legend>
        <FieldsetDisabled value={Boolean(disabled)}>{children}</FieldsetDisabled>
      </fieldset>
    </Scope>
  );
}

export type LabelProps = Painted<ComponentPropsWithRef<"label">>;

/** Use htmlFor for a native control, or place the control inside the label. */
export function Label({ color, className, htmlFor, ...props }: LabelProps) {
  return (
    <Scope color={color}>
      <label
        className={cx("cr cr-label", className)}
        htmlFor={htmlFor}
        data-crayon={useCrayon(color)}
        {...props}
      />
    </Scope>
  );
}
