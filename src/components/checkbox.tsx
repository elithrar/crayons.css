"use client";

import { Checkbox as Base } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseGroup } from "@base-ui/react/checkbox-group";
import type { ComponentPropsWithRef } from "react";
import { useFormControl } from "../form-context.js";
import { part, type Painted, type SketchProps } from "../shared.js";
import { Icon } from "./icon.js";
import { Scope } from "../scope.js";
import { useCrayon } from "./palette.js";

export type CheckboxProps = Painted<ComponentPropsWithRef<typeof Base.Root>> & SketchProps;

export function Checkbox({ children, color, className, sketchIn, ...props }: CheckboxProps) {
  const control = useFormControl(props.disabled);
  return (
    <label className="cr cr-choice">
      <Base.Root
        key={control.revision}
        className={part("cr cr-check", className)}
        data-crayon={useCrayon(color)}
        data-sketch-in={sketchIn || undefined}
        {...props}
        disabled={control.disabled}
      >
        <Base.Indicator className="cr-check-mark">
          <Icon name={props.indeterminate ? "minus" : "check"} />
        </Base.Indicator>
      </Base.Root>
      {children}
    </label>
  );
}

export type CheckboxGroupProps = Painted<ComponentPropsWithRef<typeof BaseGroup>>;
export function CheckboxGroup({ color, className, ...props }: CheckboxGroupProps) {
  const control = useFormControl(props.disabled);
  return (
    <Scope color={color}>
      <BaseGroup
        key={control.revision}
        className={part("cr cr-choice-group", className)}
        data-crayon={useCrayon(color)}
        {...props}
        disabled={control.disabled}
      />
    </Scope>
  );
}
