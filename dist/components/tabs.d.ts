import { Tabs as Base } from "@base-ui/react/tabs";
import type { ComponentPropsWithRef } from "react";
import { type Painted, type SketchProps } from "../shared.js";
export type TabsProps = Painted<ComponentPropsWithRef<typeof Base.Root>> & SketchProps;
declare function Root({ color, className, sketchIn, ...props }: TabsProps): import("react").JSX.Element;
declare function List(props: ComponentPropsWithRef<typeof Base.List>): import("react").JSX.Element;
declare function Tab(props: ComponentPropsWithRef<typeof Base.Tab>): import("react").JSX.Element;
declare function Panel(props: ComponentPropsWithRef<typeof Base.Panel>): import("react").JSX.Element;
export declare const Tabs: {
    Root: typeof Root;
    List: typeof List;
    Tab: typeof Tab;
    Panel: typeof Panel;
};
export {};
