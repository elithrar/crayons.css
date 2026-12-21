"use client";

import { useRef, useState, type ReactElement, type ReactNode } from "react";
import { type Tint } from "../scope.js";
import { Autocomplete } from "./autocomplete.js";
import { Dialog } from "./dialog.js";
import { IconButton } from "./button.js";
import { Icon, type IconName } from "./icon.js";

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

function matches(item: CommandItem, query: string) {
  const text = [item.label, item.description, ...(item.keywords ?? [])].join(" ").toLowerCase();
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((term) => text.includes(term));
}

/** The host decides which shortcuts open the palette. No global listener is installed. */
export function CommandPalette<Item extends CommandItem>({
  items,
  onSelect,
  trigger,
  open,
  defaultOpen = false,
  onOpenChange,
  color,
  title = "Commands",
  placeholder = "Find a command",
  empty = "No commands found.",
  closeLabel = "Close",
  filter = matches,
}: CommandPaletteProps<Item>) {
  const [local, setLocal] = useState(defaultOpen);
  const input = useRef<HTMLInputElement>(null);
  function change(next: boolean) {
    if (open === undefined) setLocal(next);
    onOpenChange?.(next);
  }
  return (
    <Dialog.Root color={color} open={open ?? local} onOpenChange={change}>
      {trigger && <Dialog.Trigger render={trigger} />}
      <Dialog.Popup className="cr-command" initialFocus={input}>
        <div className="cr-command-heading">
          <Dialog.Title>{title}</Dialog.Title>
          <Dialog.Close render={<IconButton icon="close" aria-label={closeLabel} />} />
        </div>
        <Autocomplete.Root<Item>
          inline
          open
          autoHighlight="always"
          keepHighlight
          items={items}
          itemToStringValue={(item) => item.label}
          filter={filter}
        >
          <div className="cr-command-search">
            <Icon name="search" />
            <Autocomplete.Input
              aria-label={placeholder}
              ref={input}
              placeholder={placeholder}
              autoComplete="off"
              spellCheck={false}
            />
          </div>
          <Autocomplete.Empty>{empty}</Autocomplete.Empty>
          <Autocomplete.List className="cr-listbox cr-command-list" aria-label={title}>
            {(item: Item) => (
              <Autocomplete.Item
                key={item.id}
                value={item}
                disabled={item.disabled}
                onClick={() => {
                  if (item.disabled) return;
                  change(false);
                  onSelect(item);
                }}
              >
                {item.icon && <Icon name={item.icon} />}
                <span>
                  {item.label}
                  {item.description && <small>{item.description}</small>}
                </span>
              </Autocomplete.Item>
            )}
          </Autocomplete.List>
        </Autocomplete.Root>
      </Dialog.Popup>
    </Dialog.Root>
  );
}
