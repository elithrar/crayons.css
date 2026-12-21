"use client";

import { createContext, useContext } from "react";

// The browser resets native inputs, but composite controls also keep state
// in React. Remount the field primitives when a form reset succeeds.
export const FormRevision = createContext(0);

// Non-native checkbox, switch and radio controls must honor disabled fieldsets
// even when the control isn't wrapped in a Field.
export const FieldsetDisabled = createContext(false);

export function useDisabled(disabled?: boolean) {
  const inherited = useContext(FieldsetDisabled);
  return inherited || disabled;
}

export function useFormControl(disabled?: boolean) {
  return { revision: useContext(FormRevision), disabled: useDisabled(disabled) };
}
