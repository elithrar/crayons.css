"use client";

import { Radio as Base } from "@base-ui/react/radio";
import { RadioGroup as BaseGroup } from "@base-ui/react/radio-group";
import type { ReactNode } from "react";
import { useFormControl } from "../form-context.js";
import { part, type Painted, type SketchProps } from "../shared.js";
import { Scope } from "../scope.js";
import { useCrayon } from "./palette.js";

export type RadioGroupProps<Value = string> = Painted<BaseGroup.Props<Value>>;
export function RadioGroup<Value = string>({ color, className, ...props }: RadioGroupProps<Value>) {
  const control = useFormControl(props.disabled);
  return (
    <Scope color={color}>
      <BaseGroup<Value>
        key={control.revision}
        className={part("cr cr-choice-group", className)}
        data-crayon={useCrayon(color)}
        {...props}
        disabled={control.disabled}
      />
    </Scope>
  );
}

export type RadioProps<Value = string> = Painted<Base.Root.Props<Value>>;
export function Radio<Value = string>({ children, color, className, ...props }: RadioProps<Value>) {
  return (
    <label className="cr cr-choice">
      <Base.Root<Value>
        className={part("cr cr-radio", className)}
        data-crayon={useCrayon(color)}
        {...props}
      >
        <Base.Indicator className="cr-radio-dot" />
      </Base.Root>
      {children}
    </label>
  );
}

export type SegmentedControlProps<Value extends string = string> = Omit<
  RadioGroupProps<NoInfer<Value>>,
  "children"
> &
  SketchProps & {
    options: readonly { value: Value; label: ReactNode; disabled?: boolean }[];
  };

/** A single choice that keeps the selected option when pressed again. */
export function SegmentedControl<Value extends string>({
  options,
  color,
  className,
  sketchIn,
  ...props
}: SegmentedControlProps<Value>) {
  const control = useFormControl(props.disabled);
  return (
    <Scope color={color}>
      <BaseGroup<Value>
        key={control.revision}
        className={part("cr cr-segments", className)}
        data-crayon={useCrayon(color)}
        data-sketch-in={sketchIn || undefined}
        {...props}
        disabled={control.disabled}
      >
        {options.map(({ value, label, disabled }) => (
          <Base.Root key={value} value={value} disabled={disabled} className="cr cr-segment">
            {label}
          </Base.Root>
        ))}
      </BaseGroup>
    </Scope>
  );
}
