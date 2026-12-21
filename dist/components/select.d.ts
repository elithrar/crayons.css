import { Select as Base } from "@base-ui/react/select";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { type Tint } from "../scope.js";
import { type Painted } from "../shared.js";
export type SelectProps<Value, Multiple extends boolean | undefined = false> = Base.Root.Props<Value, Multiple> & Tint;
declare function Root<Value, Multiple extends boolean | undefined = false>({ color, ...props }: SelectProps<Value, Multiple>): import("react").JSX.Element;
export type SelectTriggerProps = Painted<ComponentPropsWithRef<typeof Base.Trigger>> & {
    placeholder?: ReactNode;
};
declare function Trigger({ color, className, children, placeholder, ...props }: SelectTriggerProps): import("react").JSX.Element;
export type SelectPopupProps = Painted<ComponentPropsWithRef<typeof Base.Popup>> & {
    width?: "anchor" | "content";
    positionerProps?: Omit<Base.Positioner.Props, "children" | "className">;
    container?: Base.Portal.Props["container"];
};
declare function Popup({ color, className, container, positionerProps, width, children, ...props }: SelectPopupProps): import("react").JSX.Element;
declare function Item({ children, ...props }: ComponentPropsWithRef<typeof Base.Item>): import("react").JSX.Element;
declare function GroupLabel(props: ComponentPropsWithRef<typeof Base.GroupLabel>): import("react").JSX.Element;
export declare const Select: {
    Root: typeof Root;
    Trigger: typeof Trigger;
    Popup: typeof Popup;
    Item: typeof Item;
    GroupLabel: typeof GroupLabel;
    Value: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/select").SelectValueProps, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    Group: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/select").SelectGroupProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    Separator: import("react").ForwardRefExoticComponent<import("@base-ui/react/select").SelectSeparatorProps & import("react").RefAttributes<HTMLDivElement>>;
};
export {};
