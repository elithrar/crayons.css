import { Menu as Base } from "@base-ui/react/menu";
import type { ComponentPropsWithRef, Ref } from "react";
import { type Tint } from "../scope.js";
import { type Painted } from "../shared.js";
export type MenuProps<Payload = unknown> = Base.Root.Props<Payload> & Tint;
declare function Root<Payload = unknown>({ color, ...props }: MenuProps<Payload>): import("react").JSX.Element;
declare function Trigger<Payload = unknown>({ render, children, ...props }: Base.Trigger.Props<Payload> & {
    ref?: Ref<HTMLElement>;
}): import("react").JSX.Element;
export type MenuPopupProps = Painted<ComponentPropsWithRef<typeof Base.Popup>> & {
    positionerProps?: Omit<Base.Positioner.Props, "children" | "className">;
    container?: Base.Portal.Props["container"];
};
declare function Popup({ color, className, container, positionerProps, ...props }: MenuPopupProps): import("react").JSX.Element;
declare function CheckboxItem({ children, ...props }: ComponentPropsWithRef<typeof Base.CheckboxItem>): import("react").JSX.Element;
declare function RadioItem({ children, ...props }: ComponentPropsWithRef<typeof Base.RadioItem>): import("react").JSX.Element;
declare function SubmenuTrigger({ children, ...props }: ComponentPropsWithRef<typeof Base.SubmenuTrigger>): import("react").JSX.Element;
declare function GroupLabel(props: ComponentPropsWithRef<typeof Base.GroupLabel>): import("react").JSX.Element;
export declare const Menu: {
    Root: typeof Root;
    Trigger: typeof Trigger;
    Popup: typeof Popup;
    CheckboxItem: typeof CheckboxItem;
    RadioItem: typeof RadioItem;
    SubmenuTrigger: typeof SubmenuTrigger;
    GroupLabel: typeof GroupLabel;
    Item: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/menu").MenuItemProps, "ref"> & import("react").RefAttributes<HTMLElement>>;
    LinkItem: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/menu").MenuLinkItemProps, "ref"> & import("react").RefAttributes<Element>>;
    Group: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/menu").MenuGroupProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    Separator: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react/separator").SeparatorProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    RadioGroup: <Value = any>(props: Base.RadioGroup.Props<Value>) => import("react").JSX.Element;
    SubmenuRoot: typeof Base.SubmenuRoot;
};
export {};
