import { Toolbar as Base } from "@base-ui/react/toolbar";
import type { ComponentPropsWithRef } from "react";
import { type Painted } from "../shared.js";
export type ToolbarProps = Painted<ComponentPropsWithRef<typeof Base.Root>>;
declare function Root({ color, className, ...props }: ToolbarProps): import("react").JSX.Element;
declare function Button({ render, ...props }: ComponentPropsWithRef<typeof Base.Button>): import("react").JSX.Element;
declare function Separator(props: ComponentPropsWithRef<typeof Base.Separator>): import("react").JSX.Element;
declare function Group(props: ComponentPropsWithRef<typeof Base.Group>): import("react").JSX.Element;
declare function Link(props: ComponentPropsWithRef<typeof Base.Link>): import("react").JSX.Element;
declare function Input(props: ComponentPropsWithRef<typeof Base.Input>): import("react").JSX.Element;
export declare const Toolbar: {
    Root: typeof Root;
    Button: typeof Button;
    Separator: typeof Separator;
    Group: typeof Group;
    Link: typeof Link;
    Input: typeof Input;
};
export {};
