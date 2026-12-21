import type { GuideName } from "./Guide.js";
import type { MouseEvent } from "react";

// A new public export needs a home in the guide, too.
type Entry = [guide: GuideName | "install", description: string];
export const directory = {
  Accordion: ["navigation", "Expand and collapse a list of sections."],
  AlertDialog: ["dialogs", "Ask before deleting a track."],
  AudioPlayer: ["player", "Play music with seek, volume and repeat."],
  Autocomplete: ["forms", "Offer suggestions while keeping the text people type."],
  Avatar: ["content", "Show a photo or fall back to initials."],
  Badge: ["feedback", "Label an item with its status."],
  Banner: ["feedback", "Place a notice with an action and optional close button."],
  Breadcrumbs: ["navigation", "Trace a path back to the parent page."],
  Button: ["buttons", "Trigger an action with a click or a tap."],
  ButtonGroup: ["buttons", "Keep related actions together."],
  Callout: ["feedback", "Draw attention to a warning or a tip."],
  Card: ["content", "Frame a note and tape it to the page."],
  Checkbox: ["controls", "Show checked, unchecked or mixed state."],
  CheckboxGroup: ["controls", "Pick several items from a list."],
  ClipboardText: ["content", "Show a copyable value on a line or inside a sentence."],
  CodeBlock: ["install", "Show a snippet with a copy button."],
  Collapsible: ["navigation", "Show or hide one section with a button."],
  ColorPicker: ["palette", "Choose a color from a box of crayons."],
  colors: ["palette", "All nine crayon names in box order."],
  Combobox: ["forms", "Search a dropdown and select one or more options."],
  CommandPalette: ["dialogs", "Filter actions by name or keyword and run one from the keyboard."],
  CopyButton: ["art", "Copy plain text to the clipboard."],
  Crayons: ["palette", "Set a shared color for a group of controls."],
  DatePicker: ["forms", "Choose a day from a keyboard-friendly paper calendar."],
  Dialog: ["dialogs", "Open a window over the page."],
  DirectionProvider: ["controls", "Set the direction of right-to-left controls."],
  Drawer: ["dialogs", "Slide a panel in from any edge."],
  Empty: ["feedback", "Explain why a collection is empty and offer a next step."],
  Field: ["forms", "Connect a label, a hint and an error to a control."],
  Fieldset: ["forms", "Group inputs under a legend."],
  Flow: ["content", "Map a sequence and show steps that happen in parallel."],
  Form: ["forms", "Validate, submit and reset fields."],
  Grid: ["content", "Fit a responsive row of columns to its container."],
  Heading: ["content", "Write a title in six heading levels."],
  Help: ["menus", "Tap a question mark to open a short note."],
  Highlight: ["content", "Swipe a stripe of color behind a word."],
  Icon: ["art", "Recolor and resize a single glyph."],
  IconButton: ["buttons", "Give a small action an accessible name."],
  iconNames: ["art", "Every icon name, from play to settings."],
  Input: ["forms", "Enter a single line of text."],
  InputGroup: ["forms", "Put an icon or action inside an input frame."],
  Kbd: ["content", "Show a keyboard shortcut."],
  Label: ["forms", "Give a native control a clickable name."],
  LayerCard: ["content", "Frame an inset card with a colored heading and footer."],
  LayerDialog: ["dialogs", "Keep a title and actions in view while a long dialog scrolls."],
  Link: ["content", "Underline a destination."],
  Menu: ["menus", "Open a dropdown of actions and submenus."],
  Meter: ["feedback", "Display a reading within a range."],
  NumberField: ["forms", "Type a number or step it up and down."],
  Pagination: ["navigation", "Move between pages of results."],
  Paper: ["content", "Add a textured paper background."],
  PlayButton: ["buttons", "Switch between play and pause."],
  Popover: ["menus", "Anchor a small panel to a button."],
  Progress: ["feedback", "Track how much work is done."],
  Radio: ["controls", "Offer one choice in a group."],
  RadioGroup: ["controls", "Select exactly one option."],
  SegmentedControl: ["controls", "Switch between adjacent choices."],
  Select: ["forms", "Choose from a dropdown of fixed options."],
  SensitiveInput: ["forms", "Mask an editable value and let the user reveal it."],
  Separator: ["content", "Draw a line between two sections."],
  Sidebar: ["navigation", "Group page links in a rail or an optional mobile drawer."],
  Skeleton: ["feedback", "Reserve space while content loads."],
  Slider: ["controls", "Drag one handle for a value or two for a range."],
  Spinner: ["feedback", "Announce that work is in progress."],
  Sticker: ["art", "Add a little full-color drawing."],
  stickerNames: ["art", "All the drawings on the sticker sheet."],
  Switch: ["controls", "Turn a setting on or off."],
  Table: ["content", "Line up rows of data under a caption."],
  TableOfContents: ["navigation", "Jump to a heading on the current page."],
  Tabs: ["navigation", "Flip between views in the same space."],
  TagInput: ["forms", "Turn typed or pasted text into removable tags."],
  Text: ["content", "Set a paragraph in the body typeface."],
  Textarea: ["forms", "Enter several lines of text."],
  Toast: ["feedback", "Send a brief notification with an undo action."],
  ToggleButton: ["buttons", "Keep a button pressed until the next click."],
  ToggleGroup: ["buttons", "Select one or more buttons."],
  Toolbar: ["navigation", "Move between tools with the arrow keys."],
  Tooltip: ["menus", "Show a hint on hover or focus."],
  useCrayon: ["palette", "Read the nearest crayon color in React."],
} satisfies Record<keyof typeof import("crayons.css"), Entry>;

export type ComponentName = keyof typeof directory;

export function isComponentName(name: string): name is ComponentName {
  return Object.hasOwn(directory, name);
}

export const componentNames = Object.keys(directory).filter(isComponentName);

export function searchComponents(query: string) {
  const words = query.trim().toLowerCase().split(/\s+/);
  return componentNames.filter((name) => {
    const text = [name, ...directory[name]].join(" ").toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

export function componentSlug(name: ComponentName) {
  return name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}

export function componentHref(name: ComponentName) {
  return typeof location !== "undefined" && location.protocol === "file:"
    ? "#" + name
    : "/components/" + componentSlug(name) + "/";
}

export function pageHref(name: string) {
  if (typeof location !== "undefined" && location.protocol === "file:") return "#" + name;
  if (name === "catalog") return "/components/";
  return name === "sampler" ? "/" : "/#" + name;
}

// Keep the palette and import list when moving between examples. Normal links
// still work in a fresh tab, and the offline gallery uses fragments throughout.
export function follow(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    location.protocol === "file:"
  )
    return;
  event.preventDefault();
  navigate(event.currentTarget.href);
}
export function navigate(href: string) {
  if (location.protocol === "file:") {
    location.hash = href;
    return;
  }
  if (location.href !== new URL(href, location.href).href) {
    history.pushState(null, "", href);
    window.dispatchEvent(new Event("crayons:navigate"));
  }
}
