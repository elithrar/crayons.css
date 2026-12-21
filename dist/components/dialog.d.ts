import { Dialog as Base } from "@base-ui/react/dialog";
import { AlertDialog as Alert } from "@base-ui/react/alert-dialog";
import { type ComponentPropsWithRef, type Ref } from "react";
import { type Tint } from "../scope.js";
import { type Painted } from "../shared.js";
export type DialogProps<Payload = unknown> = Base.Root.Props<Payload> & Tint;
declare function Root<Payload = unknown>({ color, ...props }: DialogProps<Payload>): import("react").JSX.Element;
declare function Trigger<Payload = unknown>({ render, ...props }: Base.Trigger.Props<Payload> & {
    ref?: Ref<HTMLElement>;
}): import("react").JSX.Element;
export type DialogPopupProps = Painted<ComponentPropsWithRef<typeof Base.Popup>> & {
    container?: Base.Portal.Props["container"];
};
declare function Popup({ color, className, container, ...props }: DialogPopupProps): import("react").JSX.Element;
declare function Title(props: ComponentPropsWithRef<typeof Base.Title>): import("react").JSX.Element;
declare function Description(props: ComponentPropsWithRef<typeof Base.Description>): import("react").JSX.Element;
declare function Close({ render, ...props }: ComponentPropsWithRef<typeof Base.Close>): import("react").JSX.Element;
declare function Actions({ className, ...props }: ComponentPropsWithRef<"div">): import("react").JSX.Element;
export declare const Dialog: {
    Root: typeof Root;
    Trigger: typeof Trigger;
    Popup: typeof Popup;
    Title: typeof Title;
    Description: typeof Description;
    Actions: typeof Actions;
    Close: typeof Close;
};
export type AlertDialogProps<Payload = unknown> = Alert.Root.Props<Payload> & Tint;
declare function AlertRoot<Payload = unknown>({ color, ...props }: AlertDialogProps<Payload>): import("react").JSX.Element;
declare function AlertTrigger<Payload = unknown>({ render, ...props }: Alert.Trigger.Props<Payload> & {
    ref?: Ref<HTMLElement>;
}): import("react").JSX.Element;
export declare const AlertDialog: {
    Root: typeof AlertRoot;
    Trigger: typeof AlertTrigger;
    Popup: typeof Popup;
    Title: typeof Title;
    Description: typeof Description;
    Actions: typeof Actions;
    Close: typeof Close;
};
export {};
