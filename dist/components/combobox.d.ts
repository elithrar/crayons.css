import { Combobox as Base } from "@base-ui/react/combobox";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { Popup, List, Empty, type OptionsPopupProps } from "../option-list.js";
import { type Tint } from "../scope.js";
import { type Painted } from "../shared.js";
export type ComboboxProps<Value, Multiple extends boolean | undefined = false, Item = Value> = Base.Root.Props<Value, Multiple, Item> & Tint;
declare function Root<Value, Multiple extends boolean | undefined = false, Item = Value>({ color, ...props }: ComboboxProps<Value, Multiple, Item>): import("react").JSX.Element;
export type ComboboxInputProps = Painted<ComponentPropsWithRef<typeof Base.Input>> & {
    triggerLabel?: string;
};
declare function Input({ color, className, triggerLabel, ...props }: ComboboxInputProps): import("react").JSX.Element;
export type ComboboxChipsProps<Value = string> = Omit<ComboboxInputProps, "children"> & {
    /** Render one keyed Combobox.Chip for each value selected in a multiple combobox. */
    children: (value: Value) => ReactNode;
};
declare function Chips<Value = string>({ children, color, className, triggerLabel, ...props }: ComboboxChipsProps<Value>): import("react").JSX.Element;
export type ComboboxChipProps = Painted<ComponentPropsWithRef<typeof Base.Chip>> & {
    /** Include the item name so the remove buttons can be distinguished by ear. */
    removeLabel: string;
};
declare function Chip({ color, className, children, removeLabel, ...props }: ComboboxChipProps): import("react").JSX.Element;
export type ComboboxPopupProps = OptionsPopupProps;
declare function Item({ children, ...props }: ComponentPropsWithRef<typeof Base.Item>): import("react").JSX.Element;
export declare const Combobox: {
    Root: typeof Root;
    Input: typeof Input;
    Chips: typeof Chips;
    Chip: typeof Chip;
    Popup: typeof Popup;
    List: typeof List;
    Item: typeof Item;
    Empty: typeof Empty;
    Value: typeof Base.Value;
    Collection: typeof Base.Collection;
    Status: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/combobox").ComboboxStatusProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    Group: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/combobox").ComboboxGroupProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    GroupLabel: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/combobox").ComboboxGroupLabelProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    Clear: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/combobox").ComboboxClearProps, "ref"> & import("react").RefAttributes<HTMLButtonElement>>;
    Separator: import("react").ForwardRefExoticComponent<import("@base-ui/react/combobox").ComboboxSeparatorProps & import("react").RefAttributes<HTMLDivElement>>;
};
export {};
