import { Autocomplete as Base } from "@base-ui/react/autocomplete";
import type { ComponentPropsWithRef } from "react";
import { Popup, List, Empty, type OptionsPopupProps } from "../option-list.js";
import { type Tint } from "../scope.js";
import { type Painted } from "../shared.js";
export type AutocompleteProps<Item = string> = Omit<Base.Root.Props<Item>, "items"> & Tint & {
    items?: readonly Item[];
};
declare function Root<Item = string>({ color, ...props }: AutocompleteProps<Item>): import("react").JSX.Element;
export type AutocompleteInputProps = Painted<ComponentPropsWithRef<typeof Base.Input>>;
export type AutocompletePopupProps = OptionsPopupProps;
declare function Input({ color, className, ...props }: AutocompleteInputProps): import("react").JSX.Element;
/** Suggestions help complete free text. Users may always keep their own input. */
export declare const Autocomplete: {
    Root: typeof Root;
    Input: typeof Input;
    Popup: typeof Popup;
    List: typeof List;
    Empty: typeof Empty;
    Item: Base.Item;
    Clear: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/autocomplete").AutocompleteClearProps, "ref"> & import("react").RefAttributes<HTMLButtonElement>>;
    Value: typeof Base.Value;
    Collection: typeof Base.Collection;
    Group: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/autocomplete").AutocompleteGroupProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    GroupLabel: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/autocomplete").AutocompleteGroupLabelProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    Trigger: Base.Trigger;
    Status: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/autocomplete").AutocompleteStatusProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
};
export {};
