"use client";

import { Field } from "@base-ui/react/field";
import { Input as BaseInput } from "@base-ui/react/input";
import type { ComponentPropsWithRef } from "react";
import { useFormControl } from "../form-context.js";
import { Scope } from "../scope.js";
import { cx, part, type Painted } from "../shared.js";
import { useCrayon } from "./palette.js";

export type InputProps = Painted<ComponentPropsWithRef<typeof BaseInput>>;
export function Input({ color, className, ...props }: InputProps) {
  const control = useFormControl(props.disabled);
  return (
    <BaseInput
      key={control.revision}
      className={part("cr cr-input", className)}
      data-crayon={useCrayon(color)}
      {...props}
      disabled={control.disabled}
    />
  );
}

export type InputGroupProps = Painted<ComponentPropsWithRef<"div">>;

/** Place one Input alongside an icon, a unit or an independently labelled action. */
export function InputGroup({ color, className, ...props }: InputGroupProps) {
  return (
    <Scope color={color}>
      <div
        className={cx("cr cr-input cr-input-group", className)}
        data-crayon={useCrayon(color)}
        {...props}
      />
    </Scope>
  );
}

export type TextareaProps = Painted<ComponentPropsWithRef<"textarea">>;
export function Textarea({
  color,
  className,
  value,
  defaultValue,
  disabled,
  required,
  name,
  id,
  ...props
}: TextareaProps) {
  const control = useFormControl(disabled);
  return (
    <Field.Control
      key={control.revision}
      className={cx("cr cr-input cr-textarea", className)}
      data-crayon={useCrayon(color)}
      value={value}
      defaultValue={defaultValue}
      disabled={control.disabled}
      required={required}
      name={name}
      id={id}
      render={<textarea rows={3} {...props} />}
    />
  );
}
