import { Collapsible } from "@base-ui/react/collapsible";
import { type TextDirection } from "@base-ui/react/direction-provider";
import { type ComponentPropsWithRef, type Ref } from "react";
import { type Painted } from "../shared.js";
import { type IconName } from "./icon.js";
type NavProps = Omit<Painted<ComponentPropsWithRef<"nav">>, "aria-label">;
export type SidebarProps = Omit<NavProps, "dir"> & {
    /** Accessible navigation name and mobile drawer title. */
    label: string;
    /** Keep navigation inline unless a drawer is requested. */
    mobile?: "inline" | "drawer";
    /** A viewport media query, evaluated only with mobile="drawer". */
    mobileQuery?: string;
    dir?: TextDirection;
    /** Override the physical drawer edge. Defaults to the start of the line. */
    side?: "left" | "right";
    closeLabel?: string;
};
declare function Root({ label, mobile, mobileQuery, side, closeLabel, dir, lang, color, className, children, ...props }: SidebarProps): import("react").JSX.Element;
export type SidebarGroupProps = Painted<ComponentPropsWithRef<"div">> & {
    label: string;
    /** Turn the group label into a disclosure button. */
    collapsible?: boolean;
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: Collapsible.Root.Props["onOpenChange"];
    listRef?: Ref<HTMLUListElement>;
};
declare function Group({ label, collapsible, defaultOpen, open, onOpenChange, listRef, color, children, className, ...props }: SidebarGroupProps): import("react").JSX.Element;
type NavLinkProps = Painted<ComponentPropsWithRef<"a">> & {
    href: string;
    current?: boolean;
};
export type SidebarLinkProps = NavLinkProps & {
    icon?: IconName;
};
declare function SidebarLink({ href, icon, children, current, color, className, onClick, ...props }: SidebarLinkProps): import("react").JSX.Element;
export declare const Sidebar: {
    Root: typeof Root;
    Group: typeof Group;
    Link: typeof SidebarLink;
};
export type TableOfContentsProps = NavProps & {
    label?: string;
};
declare function Contents({ label, color, className, children, ...props }: TableOfContentsProps): import("react").JSX.Element;
export type TableOfContentsLinkProps = NavLinkProps & {
    /** Indent a subsection without changing its link target. */
    nested?: boolean;
};
declare function ContentsLink({ href, children, current, nested, color, className, ...props }: TableOfContentsLinkProps): import("react").JSX.Element;
export declare const TableOfContents: {
    Root: typeof Contents;
    Link: typeof ContentsLink;
};
export {};
