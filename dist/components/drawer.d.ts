import { Drawer as Base } from "@base-ui/react/drawer";
import { type ComponentPropsWithRef } from "react";
import { type Tint } from "../scope.js";
import { type Painted } from "../shared.js";
declare const swipes: {
    readonly bottom: "down";
    readonly top: "up";
    readonly left: "left";
    readonly right: "right";
};
export type DrawerSide = keyof typeof swipes;
export type DrawerProps<Payload = unknown> = Omit<Base.Root.Props<Payload>, "swipeDirection" | "snapPoint" | "defaultSnapPoint" | "onSnapPointChange" | "snapPoints" | "snapToSequentialPoints"> & Tint & {
    /** Physical edge of the window. Drag the grip toward this edge to close. */
    side?: DrawerSide;
};
declare function Root<Payload = unknown>({ color, side, ...props }: DrawerProps<Payload>): import("react").JSX.Element;
export type DrawerPopupProps = Painted<ComponentPropsWithRef<typeof Base.Popup>> & {
    container?: Base.Portal.Props["container"];
};
declare function Popup({ color, className, container, children, ...props }: DrawerPopupProps): import("react").JSX.Element;
export declare const Drawer: {
    Trigger: <Payload = unknown>({ render, ...props }: import("@base-ui/react").DialogTrigger.Props<Payload> & {
        ref?: import("react").Ref<HTMLElement>;
    }) => import("react").JSX.Element;
    Title: (props: ComponentPropsWithRef<typeof import("@base-ui/react").DialogTitle>) => import("react").JSX.Element;
    Description: (props: ComponentPropsWithRef<typeof import("@base-ui/react").DialogDescription>) => import("react").JSX.Element;
    Actions: ({ className, ...props }: ComponentPropsWithRef<"div">) => import("react").JSX.Element;
    Close: ({ render, ...props }: ComponentPropsWithRef<typeof import("@base-ui/react").DialogClose>) => import("react").JSX.Element;
    Root: typeof Root;
    Popup: typeof Popup;
};
export {};
