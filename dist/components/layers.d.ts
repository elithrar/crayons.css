import { type ReactNode } from "react";
import { type CardProps } from "./content.js";
import { type DialogPopupProps } from "./dialog.js";
export type LayerCardProps = CardProps & {
    header: ReactNode;
    footer?: ReactNode;
};
/** A paper insert on a second, colored sheet. */
export declare function LayerCard({ header, children, footer, className, ...props }: LayerCardProps): import("react").JSX.Element;
export type LayerDialogPopupProps = Omit<DialogPopupProps, "title" | "children"> & {
    title: ReactNode;
    description?: ReactNode;
    children: ReactNode;
    actions?: ReactNode;
    closeLabel?: string;
};
declare function Popup({ title, children, description, actions, closeLabel, className, ...props }: LayerDialogPopupProps): import("react").JSX.Element;
export declare const LayerDialog: {
    Root: <Payload = unknown>({ color, ...props }: import("./dialog.js").DialogProps<Payload>) => import("react").JSX.Element;
    Trigger: <Payload = unknown>({ render, ...props }: import("@base-ui/react").DialogTrigger.Props<Payload> & {
        ref?: import("react").Ref<HTMLElement>;
    }) => import("react").JSX.Element;
    Popup: typeof Popup;
    Close: ({ render, ...props }: import("react").ComponentPropsWithRef<typeof import("@base-ui/react").DialogClose>) => import("react").JSX.Element;
};
export {};
