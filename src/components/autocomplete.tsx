"use client";

import { Autocomplete as Base } from "@base-ui/react/autocomplete";
import type { ComponentPropsWithRef } from "react";
import { useFormControl } from "../form-context.js";
import { Popup, List, Empty, type OptionsPopupProps } from "../option-list.js";
import { Scope, useCrayon, type Tint } from "../scope.js";
import { part, type Painted } from "../shared.js";

export type AutocompleteProps<Item = string> = Omit<Base.Root.Props<Item>, "items"> &
  Tint & {
    items?: readonly Item[];
  };

function Root<Item = string>({ color, ...props }: AutocompleteProps<Item>) {
  const control = useFormControl(props.disabled);
  return (
    <Scope color={color}>
      <Base.Root<Item> key={control.revision} {...props} disabled={control.disabled} />
    </Scope>
  );
}

export type AutocompleteInputProps = Painted<ComponentPropsWithRef<typeof Base.Input>>;
export type AutocompletePopupProps = OptionsPopupProps;
function Input({ color, className, ...props }: AutocompleteInputProps) {
  return (
    <Base.Input
      {...props}
      data-crayon={useCrayon(color)}
      className={part("cr cr-input", className)}
    />
  );
}

/** Suggestions help complete free text. Users may always keep their own input. */
export const Autocomplete = {
  Root,
  Input,
  Popup,
  List,
  Empty,
  Item: Base.Item,
  Clear: Base.Clear,
  Value: Base.Value,
  Collection: Base.Collection,
  Group: Base.Group,
  GroupLabel: Base.GroupLabel,
  Trigger: Base.Trigger,
  Status: Base.Status,
};
