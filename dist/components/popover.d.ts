import { Popover as Base } from "@base-ui/react/popover";
import type { ComponentPropsWithRef, ReactNode, Ref } from "react";
import { type Tint } from "../scope.js";
import { type Painted } from "../shared.js";
export type PopoverProps<Payload = unknown> = Base.Root.Props<Payload> & Tint;
declare function Root<Payload = unknown>({ color, ...props }: PopoverProps<Payload>): import("react").JSX.Element;
declare function Trigger<Payload = unknown>({ render, ...props }: Base.Trigger.Props<Payload> & {
    ref?: Ref<HTMLElement>;
}): import("react").JSX.Element;
export type PopoverPopupProps = Painted<ComponentPropsWithRef<typeof Base.Popup>> & {
    positionerProps?: Omit<Base.Positioner.Props, "children" | "className">;
    container?: Base.Portal.Props["container"];
};
declare function Popup({ color, className, container, positionerProps, ...props }: PopoverPopupProps): import("react").JSX.Element;
declare function Title(props: ComponentPropsWithRef<typeof Base.Title>): import("react").JSX.Element;
declare function Description(props: ComponentPropsWithRef<typeof Base.Description>): import("react").JSX.Element;
declare function Close({ render, ...props }: ComponentPropsWithRef<typeof Base.Close>): import("react").JSX.Element;
export declare const Popover: {
    Root: typeof Root;
    Trigger: typeof Trigger;
    Popup: typeof Popup;
    Title: typeof Title;
    Description: typeof Description;
    Close: typeof Close;
};
export type HelpProps = Tint & {
    /** An accessible name for the question-mark button. */
    label: string;
    title?: ReactNode;
    children: ReactNode;
    side?: Base.Positioner.Props["side"];
    closeLabel?: string;
};
/** A click- and keyboard-operated help note for touch and pointer users. */
export declare function Help({ color, label, title, children, side, closeLabel, }: HelpProps): import("react").JSX.Element;
export {};
