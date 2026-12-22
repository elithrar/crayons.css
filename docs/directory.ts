import type { GuideName } from "./Guide.js";
import type { MouseEvent } from "react";

// A new public export needs a home in the guide, too.
type Entry = [guide: GuideName | "install", description: string, ...keywords: string[]];
export const directory = {
  Accordion: ["navigation", "Expand and collapse a list of sections."],
  AlertDialog: ["dialogs", "Ask for confirmation before deleting a track."],
  AudioPlayer: ["player", "A music player with seek, volume and repeat controls.", "sketchIn"],
  Autocomplete: ["forms", "Suggest a few options without making anyone pick from the list."],
  Avatar: ["content", "Show a photo or fall back to initials."],
  AvatarBuilder: [
    "content",
    "Try on a questionable haircut and take it home as a PNG or SVG.",
    "portrait",
    "face",
    "jaw",
    "hairstyle",
    "eyebrows",
    "mouth",
    "shirt",
    "skin tone",
    "beard",
    "glasses",
    "profile picture",
    "sketchIn",
  ],
  AvatarPortrait: ["content", "Show a portrait you saved with AvatarBuilder.", "profile picture"],
  Badge: ["feedback", "Label an item with its status."],
  Banner: ["feedback", "A notice you can act on or dismiss."],
  Breadcrumbs: ["navigation", "Links back to each parent page."],
  Button: ["buttons", "A native button in solid, outline and ghost styles."],
  ButtonGroup: ["buttons", "Keep related actions together."],
  Callout: ["feedback", "Draw attention to a warning or a tip."],
  Card: ["content", "Frame a note and tape it to the page."],
  Checkbox: [
    "controls",
    "Check one item or show a mixed state when only some are selected.",
    "sketchIn",
  ],
  CheckboxGroup: ["controls", "Pick several items from a list."],
  ClipboardText: ["content", "A file path, code or other bit of text with its own copy button."],
  CodeBlock: ["install", "Show a snippet with a copy button."],
  Collapsible: ["navigation", "Show or hide one section with a button."],
  ColorPicker: ["palette", "Choose a color from a box of crayons."],
  colors: ["palette", "All nine crayon names in box order."],
  Combobox: ["forms", "Search a dropdown and select one or more options."],
  CommandPalette: ["dialogs", "Filter actions by name or keyword and run one from the keyboard."],
  CopyButton: ["art", "Copy plain text to the clipboard."],
  Crayons: ["palette", "Set a shared color for a group of controls."],
  DatePicker: ["forms", "Pick a day on a paper calendar with the mouse or keyboard."],
  Dialog: ["dialogs", "Open a window over the page."],
  DirectionProvider: ["controls", "Set up keyboard and pointer controls for right-to-left text."],
  Drawer: ["dialogs", "Slide a panel in from any edge."],
  Empty: ["feedback", "What to show when there’s nothing in the list yet."],
  Field: ["forms", "Connect a label, a hint and an error to a control."],
  Fieldset: ["forms", "Group inputs under a legend."],
  Flow: ["content", "Map a sequence and show steps that happen in parallel."],
  Form: ["forms", "Validate, submit and reset fields."],
  Grid: ["content", "Fit a responsive row of columns to its container."],
  Heading: ["content", "Headings from h1 to h6 in the same lettering as the buttons."],
  Help: ["menus", "Tap a question mark to open a short note."],
  Highlight: ["content", "Swipe a stripe of color behind a word."],
  Icon: ["art", "Recolor and resize a single glyph."],
  IconButton: ["buttons", "A button with an icon and an accessible name."],
  iconNames: ["art", "Every icon name, from play to settings."],
  Input: ["forms", "Enter a single line of text."],
  InputGroup: ["forms", "Put an icon or action inside an input frame."],
  Kbd: ["content", "Show a keyboard shortcut."],
  Label: ["forms", "Give a native control a clickable name."],
  LayerCard: ["content", "Frame an inset card with a colored heading and footer."],
  LayerDialog: ["dialogs", "Keep a title and actions in view while a long dialog scrolls."],
  Link: ["content", "A link with an underline that goes wavy on hover."],
  Menu: ["menus", "Open a dropdown of actions and submenus."],
  Meter: ["feedback", "Show a reading, like a mic level, within a fixed range.", "sketchIn"],
  NumberField: ["forms", "Type a number or step it up and down."],
  Pagination: ["navigation", "Move between pages of results."],
  Paper: ["content", "Add a textured paper background."],
  PlayButton: ["buttons", "Switch between play and pause."],
  Popover: ["menus", "Anchor a small panel to a button."],
  Progress: ["feedback", "Track how much work is done.", "sketchIn"],
  Radio: ["controls", "Offer one choice in a group."],
  RadioGroup: ["controls", "Select exactly one option."],
  SegmentedControl: ["controls", "Switch between adjacent choices.", "sketchIn"],
  Select: ["forms", "Choose from a dropdown of fixed options."],
  SensitiveInput: ["forms", "A password field with a button to show or hide what you’ve typed."],
  Separator: ["content", "Draw a line between two sections."],
  Sidebar: ["navigation", "Page links with an optional drawer for mobile."],
  Skeleton: ["feedback", "Hold a spot for an image or a few lines of text while they load."],
  Slider: ["controls", "Drag one handle for a value or two for a range.", "sketchIn"],
  Spinner: ["feedback", "A loading indicator with a status message for screen readers."],
  Sticker: ["art", "Add a little full-color drawing."],
  stickerNames: ["art", "All the drawings on the sticker sheet."],
  Switch: ["controls", "Turn a setting on or off."],
  Table: ["content", "Line up rows of data under a caption."],
  TableOfContents: ["navigation", "Jump to a heading on the current page."],
  Tabs: ["navigation", "Flip between views in the same space.", "sketchIn"],
  TagInput: ["forms", "Turn typed or pasted text into removable tags."],
  Text: ["content", "A paragraph in the same lettering you’re reading now."],
  Textarea: ["forms", "Enter several lines of text."],
  Toast: ["feedback", "A short notification with room for an action like Undo."],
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
