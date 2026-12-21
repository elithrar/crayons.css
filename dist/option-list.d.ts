import { Combobox as Base } from "@base-ui/react/combobox";
import type { ComponentPropsWithRef } from "react";
import { type Painted } from "./shared.js";
export type OptionsPopupProps = Painted<ComponentPropsWithRef<typeof Base.Popup>> & {
    width?: "anchor" | "content";
    positionerProps?: Omit<Base.Positioner.Props, "children" | "className">;
    container?: Base.Portal.Props["container"];
};
export declare function Popup({ color, className, container, positionerProps, width, ...props }: OptionsPopupProps): import("react").JSX.Element;
export declare function List(props: ComponentPropsWithRef<typeof Base.List>): import("react").JSX.Element;
export declare function Empty(props: ComponentPropsWithRef<typeof Base.Empty>): import("react").JSX.Element;
