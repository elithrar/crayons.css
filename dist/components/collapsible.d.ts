import { Collapsible as Base } from "@base-ui/react/collapsible";
import type { ComponentPropsWithRef } from "react";
import { type Painted } from "../shared.js";
export type CollapsibleProps = Painted<ComponentPropsWithRef<typeof Base.Root>>;
declare function Root({ className, color, ...props }: CollapsibleProps): import("react").JSX.Element;
declare function Trigger({ children, className, ...props }: ComponentPropsWithRef<typeof Base.Trigger>): import("react").JSX.Element;
declare function Panel({ className, ...props }: ComponentPropsWithRef<typeof Base.Panel>): import("react").JSX.Element;
export declare const Collapsible: {
    Root: typeof Root;
    Trigger: typeof Trigger;
    Panel: typeof Panel;
};
export {};
