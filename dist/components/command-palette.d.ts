import { type ReactElement, type ReactNode } from "react";
import { type Tint } from "../scope.js";
import { type IconName } from "./icon.js";
export type CommandItem = {
    id: string;
    label: string;
    description?: string;
    keywords?: readonly string[];
    icon?: IconName;
    disabled?: boolean;
};
export type CommandPaletteProps<Item extends CommandItem = CommandItem> = Tint & {
    items: readonly Item[];
    onSelect: (item: Item) => void;
    trigger?: ReactElement;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    title?: string;
    placeholder?: string;
    empty?: ReactNode;
    closeLabel?: string;
    filter?: (item: Item, query: string) => boolean;
};
/** The host decides which shortcuts open the palette. No global listener is installed. */
export declare function CommandPalette<Item extends CommandItem>({ items, onSelect, trigger, open, defaultOpen, onOpenChange, color, title, placeholder, empty, closeLabel, filter, }: CommandPaletteProps<Item>): import("react").JSX.Element;
