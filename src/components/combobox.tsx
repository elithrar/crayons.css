"use client";

import { Combobox as Base } from "@base-ui/react/combobox";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { Popup, List, Empty, type OptionsPopupProps } from "../option-list.js";
import { Scope, type Tint } from "../scope.js";
import { useFormControl } from "../form-context.js";
import { part, type Painted } from "../shared.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";

export type ComboboxProps<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
> = Base.Root.Props<Value, Multiple, Item> & Tint;

function Root<Value, Multiple extends boolean | undefined = false, Item = Value>({
  color,
  ...props
}: ComboboxProps<Value, Multiple, Item>) {
  const control = useFormControl(props.disabled);
  return (
    <Scope color={color}>
      <Base.Root<Value, Multiple, Item>
        key={control.revision}
        {...props}
        disabled={control.disabled}
      />
    </Scope>
  );
}

export type ComboboxInputProps = Painted<ComponentPropsWithRef<typeof Base.Input>> & {
  triggerLabel?: string;
};

function Input({ color, className, triggerLabel = "Show options", ...props }: ComboboxInputProps) {
  return (
    <Base.InputGroup className="cr cr-combobox" data-crayon={useCrayon(color)}>
      <Base.Input className={part("cr cr-input", className)} {...props} />
      <Base.Trigger className="cr cr-select-icon" aria-label={triggerLabel}>
        <Icon name="chevron-down" />
      </Base.Trigger>
    </Base.InputGroup>
  );
}

export type ComboboxChipsProps<Value = string> = Omit<ComboboxInputProps, "children"> & {
  /** Render one keyed Combobox.Chip for each value selected in a multiple combobox. */
  children: (value: Value) => ReactNode;
};

function Chips<Value = string>({
  children,
  color,
  className,
  triggerLabel = "Show options",
  ...props
}: ComboboxChipsProps<Value>) {
  return (
    <Scope color={color}>
      <Base.InputGroup className="cr cr-input cr-combobox cr-chips" data-crayon={useCrayon(color)}>
        <Base.Chips className="cr-chip-list">
          <Base.Value>
            {(values: readonly Value[]) => (Array.isArray(values) ? values.map(children) : null)}
          </Base.Value>
          <Base.Input {...props} className={part("cr cr-chip-input", className)} />
        </Base.Chips>
        <Base.Trigger className="cr cr-select-icon" aria-label={triggerLabel}>
          <Icon name="chevron-down" />
        </Base.Trigger>
      </Base.InputGroup>
    </Scope>
  );
}

export type ComboboxChipProps = Painted<ComponentPropsWithRef<typeof Base.Chip>> & {
  /** Include the item name so the remove buttons can be distinguished by ear. */
  removeLabel: string;
};

function Chip({ color, className, children, removeLabel, ...props }: ComboboxChipProps) {
  return (
    <Base.Chip {...props} data-crayon={useCrayon(color)} className={part("cr cr-chip", className)}>
      <span>{children}</span>
      <Base.ChipRemove aria-label={removeLabel} className="cr cr-chip-remove">
        <Icon name="close" />
      </Base.ChipRemove>
    </Base.Chip>
  );
}

export type ComboboxPopupProps = OptionsPopupProps;

function Item({ children, ...props }: ComponentPropsWithRef<typeof Base.Item>) {
  return (
    <Base.Item {...props}>
      {children}
      <Base.ItemIndicator keepMounted className="cr-selected">
        <Icon name="check" />
      </Base.ItemIndicator>
    </Base.Item>
  );
}

export const Combobox = {
  Root,
  Input,
  Chips,
  Chip,
  Popup,
  List,
  Item,
  Empty,
  Value: Base.Value,
  Collection: Base.Collection,
  Status: Base.Status,
  Group: Base.Group,
  GroupLabel: Base.GroupLabel,
  Clear: Base.Clear,
  Separator: Base.Separator,
};
