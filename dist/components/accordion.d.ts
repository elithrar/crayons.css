import { Accordion as Base } from "@base-ui/react/accordion";
import type { ComponentPropsWithRef, Ref } from "react";
import { type Painted } from "../shared.js";
export type AccordionProps<Value = string> = Painted<Base.Root.Props<Value>> & {
    ref?: Ref<HTMLDivElement>;
};
declare function Root<Value = string>({ className, color, ...props }: AccordionProps<Value>): import("react").JSX.Element;
declare function Item(props: ComponentPropsWithRef<typeof Base.Item>): import("react").JSX.Element;
declare function Trigger({ children, ...props }: ComponentPropsWithRef<typeof Base.Trigger>): import("react").JSX.Element;
declare function Panel(props: ComponentPropsWithRef<typeof Base.Panel>): import("react").JSX.Element;
export declare const Accordion: {
    Root: typeof Root;
    Item: typeof Item;
    Trigger: typeof Trigger;
    Panel: typeof Panel;
};
export {};
