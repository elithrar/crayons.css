import type { ComponentName } from "../directory.js";

export type PropHints = readonly (readonly [name: string, detail: string])[];

export const props = {
  Accordion: [
    ["Root.defaultValue", "An array of item values to open at first."],
    ["Root.multiple", "Let several sections stay open together."],
    ["Item.value", "Give each section its own stable value."],
    ["Root.onValueChange", "Receives the array of open sections."],
  ],
  AlertDialog: [
    ["Root.open", "Control whether the confirmation is visible."],
    ["Root.onOpenChange", "Update your open state when the dialog closes or opens."],
    [
      "Close.onClick",
      "Attach the handler to the confirmation button so Cancel just closes the dialog.",
    ],
    ["Close.render", "Use a Button with a different color for the destructive action."],
  ],
  AudioPlayer: [
    ["src", "The URL of a recording the browser can play."],
    ["sketchIn", "Sketch in the seek and volume bars as you drag. Off by default."],
    ["title", "The track name, shown above the player and used as its accessible name."],
    ["artist", "A second line for the performer."],
    [
      "onPrevious, onNext",
      "Each callback adds its own skip button. Switch tracks by updating src in the callback.",
    ],
    ["captions", "Supply a WebVTT track with src, srcLang and an optional label."],
    ["labels", "Translate the controls, time announcement and playback errors."],
  ],
  Autocomplete: [
    [
      "Root.items",
      "Suggestions can be strings or objects, and you can still type something that isn’t on the list.",
    ],
    ["Root.itemToStringValue", "Convert each object to the text shown in the input."],
    ["Root.value, Root.onValueChange", "Control the typed string."],
    ["Root.mode", "Choose list, inline, both or none for filtering and completion."],
    ["Root.openOnInputClick", "Open the suggestions when someone clicks the input."],
  ],
  Avatar: [
    ["name", "The avatar uses the first two words of this name for the initials."],
    ["src", "The initials stand in while the photo loads or if the URL doesn’t work."],
    ["size", "The diameter in pixels or any CSS length (3rem by default)."],
    ["color", "Sets the crayon behind the initials."],
  ],
  AvatarBuilder: [
    [
      "defaultValue",
      'Try { hair: "mullet", shirt: "bowTie" } if you’ve got somewhere fancy to be.',
    ],
    [
      "value, onValueChange",
      "Keep the portrait in React state. You get the full AvatarDesign back with each edit, including Undo and Redo.",
    ],
    [
      "fileName",
      "Defaults to avatar. The builder adds .png or .svg for you. The PNG is 1024 × 1024.",
    ],
    ["color", "Changes the controls. Pick the background for your portrait under Extras."],
    ["sketchIn", "Color in the selected tab over 300 ms. Off by default."],
    [
      "onExportError",
      "Get the browser error and the requested format if you need to log a failed export.",
    ],
    ["disabled", "Turn off editing and downloads."],
  ],
  AvatarPortrait: [
    [
      "value",
      'Pass the AvatarDesign you got from AvatarBuilder, or just the parts you want. Leave out brows to follow the eyes, or try { face: "chiseled", brows: "angled" }.',
    ],
    ["alt", "Give the image a name, or use an empty string when it’s decorative."],
    ["size", "Side length in pixels. The default is 128."],
  ],
  Badge: [
    ["children", "A short label, optionally paired with an Icon."],
    ["color", "Use a palette name for the background. The text stays dark."],
  ],
  Banner: [
    ["tone", "Pick info, success, warning or error. A color overrides the tone’s crayon."],
    ["title, children", "Lead with a short title and add details below."],
    [
      "icon, action",
      "You can add a link or button with action, or hide the icon with icon={false}.",
    ],
    [
      "onDismiss",
      "Show a close button and update your own visibility state. Use dismissLabel to localize it.",
    ],
  ],
  Breadcrumbs: [
    [
      "children",
      'Each child is one step in the trail. Mark the current one with aria-current="page".',
    ],
    ["aria-label", "The name of the trail, which defaults to “Breadcrumbs”."],
  ],
  Button: [
    ["onClick", "The usual React click handler, which also works from the keyboard."],
    ["variant", "solid (the default), outline or ghost."],
    ["size", "sm, md (the default) or lg."],
    ["color", "Pick a named crayon or inherit the surrounding color."],
    ["loading", "Show a spinner and disable repeated clicks."],
    [
      "type",
      "Defaults to button so you won’t accidentally submit a form. You can also pass submit or reset.",
    ],
  ],
  ButtonGroup: [
    ["children", "The buttons wrap onto another line when they run out of room."],
    ["aria-label", "Name the group so its purpose is clear."],
    ["color", "Set a shared crayon for the buttons inside."],
  ],
  Callout: [
    ["tone", "Choose info, success, warning or error for the icon and color."],
    ["title", "An optional heading above the message."],
    ["color", "Override the tone’s color while keeping its icon."],
  ],
  Card: [
    ["tape", "Add a strip of tape along the top edge."],
    ["color", "Tint the tape and set the default crayon for content inside."],
    ["children", "Place your own headings, text or controls in the frame."],
  ],
  Checkbox: [
    ["children", "The visible, clickable label."],
    [
      "sketchIn",
      "When true, the check appears right away and the crayon fills in behind it over 300 ms. Defaults to false.",
    ],
    ["defaultChecked", "Start checked and let the checkbox manage later changes."],
    ["checked, onCheckedChange", "Provide a boolean and receive the next checked state."],
    ["indeterminate", "Show a mixed selection, such as some tracks in a group."],
    ["value", "The value submitted when checked, or the option name in a group."],
  ],
  CheckboxGroup: [
    ["value", "An array of the checked option values."],
    ["onValueChange", "Receives the next array when a checkbox changes."],
    ["defaultValue", "Set the initial selection for an uncontrolled group."],
    ["disabled", "Disable every checkbox in the group."],
  ],
  ClipboardText: [
    ["text", "Display and copy this string, preserving spaces and line breaks."],
    ["inline", "Fit a short value into running text."],
    ["copyButtonProps", "Change the labels, appearance or error handler for the copy button."],
  ],
  CodeBlock: [
    ["source", "The code appears exactly as you pass it in, including any HTML tags."],
    ["language", "A short label above the code, such as tsx or sh."],
    [
      "copyButtonProps",
      "Customize CopyButton or pass false to hide it. The copied text always matches source.",
    ],
  ],
  Collapsible: [
    ["Root", "Use defaultOpen for the initial state or open and onOpenChange to control it."],
    ["Trigger", "Name the content that will unfold."],
    ["Panel", "Pass keepMounted to preserve state while closed."],
  ],
  ColorPicker: [
    ["value, onValueChange", "Control the selected crayon by name."],
    ["colors", "Pass a subset of the nine colors in the order you want."],
    ["getLabel", "Return the name to announce for each crayon."],
    ["aria-label", "Give each picker a distinct name when a page has several."],
  ],
  colors: [
    ["colors", "The nine names in the same order as the default ColorPicker."],
    [
      "CrayonColor",
      "The TypeScript union of all nine color names, handy for typing props or state.",
    ],
  ],
  Combobox: [
    ["Root.items", "The collection to filter as the user types."],
    ["Root.onValueChange", "Receives the selected value, or an array in multiple mode."],
    [
      "Root.multiple",
      "For multiple selections, use Chips and Chip to let people remove individual items.",
    ],
    ["Input.placeholder", "A hint about what to search for."],
    ["Item.value", "The value selected when the user picks a result."],
  ],
  CommandPalette: [
    [
      "items",
      "Give each command a unique id and a label. Add an icon, description, keywords or disabled state.",
    ],
    ["onSelect", "Receives the complete command, including your extra fields."],
    ["trigger", "Pass a button, or wire up your own keyboard shortcut with open and onOpenChange."],
    ["filter", "Replace the default all-words search with your own matching function."],
    [
      "title, placeholder, empty, closeLabel",
      "Customize the dialog, search field, empty results and close button.",
    ],
  ],
  CopyButton: [
    ["iconOnly", "Hide the visible label but keep it available to screen readers."],
    ["text", "The plain text written to the clipboard on click."],
    ["label, copiedLabel", "Button text before and after a successful copy."],
    ["errorLabel", "Text to show if the browser blocks clipboard access."],
    ["onCopyError", "Receives the failure reason. Keep the original text available to select."],
  ],
  Crayons: [
    [
      "color",
      "Nested components inherit this color, even in a portal, unless you give them a color of their own.",
    ],
    ["children", "Wrap any part of the tree without adding an HTML element."],
  ],
  DatePicker: [
    ["label", "Names the date button and calendar."],
    [
      "value, onValueChange",
      "You’ll get a local date in YYYY-MM-DD format, or an empty string if you clear it.",
    ],
    ["defaultValue", "The initial date to restore on form reset."],
    ["min, max", "Set inclusive bounds in the same date format."],
    ["name, form", "Submit the date with the nearest form or a form ID."],
    [
      "locale, weekStartsOn",
      "Localize dates and weekdays. Override the first weekday from Sunday (0) to Saturday (6).",
    ],
    ["labels", "Translate navigation, Today and Clear."],
  ],
  Dialog: [
    ["Root.open", "Control whether the dialog is visible."],
    ["Root.onOpenChange", "Receives the next open state."],
    [
      "Root.modal",
      "Dialogs are modal by default. Pass false if you want to interact with the rest of the page.",
    ],
    ["Popup.initialFocus", "Choose which element receives focus when the dialog opens."],
  ],
  DirectionProvider: [
    ["direction", "Use rtl or ltr to set the direction of keyboard and pointer interactions."],
    [
      "children",
      "Match the child’s HTML dir to the provider’s direction. Set lang on translated content.",
    ],
  ],
  Drawer: [
    ["Root.side", "The drawer opens from the bottom unless you specify top, right or left."],
    ["Root.open, Root.onOpenChange", "Control the panel from your own state."],
    ["Root.modal", "Set false to keep controls outside the drawer interactive."],
    ["Popup.initialFocus", "Direct focus to a particular control on open."],
  ],
  Empty: [
    ["title, level", "Name the empty state and choose its heading level."],
    ["sticker", "Choose an illustration or pass false to hide it."],
    ["children, action", "Add a brief explanation and a useful link or button."],
  ],
  Field: [
    ["label", "The visible name connected to the control inside."],
    ["description", "A hint announced with the control."],
    ["error", "Show an application error and mark the field invalid."],
    ["validate", "Return a message for invalid input or null for a valid value."],
    ["name", "The field’s key in submitted form values."],
  ],
  Fieldset: [
    ["legend", "The visible name for this group of related controls."],
    ["disabled", "Disable inputs and composite controls throughout the fieldset."],
    ["color", "Share one crayon across the fields."],
  ],
  Flow: [
    ["Root", "Name each ordered path with aria-label."],
    ["Node", "Add a step with optional icon, color and custom content."],
    [
      "Parallel",
      "Give the group a label and nest a Flow.Root for each branch. Branches stack in narrow spaces.",
    ],
  ],
  Form: [
    ["onFormSubmit", "Receives the named values after validation succeeds."],
    [
      "validationMode",
      "Validation runs onSubmit by default, but you can opt into onBlur or onChange.",
    ],
    ["errors", "Supply a map of field names to messages from your server."],
    ["onReset", "Handle reset or call preventDefault() to keep the current values."],
  ],
  Grid: [
    ["columns", "Limit a row to 1–6 tracks or choose auto to fit as many as possible."],
    [
      "minColumnWidth",
      "Specify a CSS length for the narrowest column. A single track always fits the available width.",
    ],
    ["gap, align", "Choose none, sm, md or lg for spacing. Set align for vertical alignment."],
  ],
  Heading: [
    ["level", "Pick the heading level that fits your page, from 1 to 6 (the default is 2)."],
    ["color", "Use a named crayon’s darker accent for the lettering."],
    ["children", "A short heading. Add Highlight for a stripe behind a phrase."],
  ],
  Help: [
    ["label", "Names the question-mark button and supplies the default popup title."],
    ["title", "Override the visible heading in the popup."],
    ["children", "A brief explanation for the person using the control."],
    ["side", "Choose the preferred position. The default is top."],
    ["closeLabel", "Translate the close button’s accessible name."],
  ],
  Highlight: [
    ["children", "Wrap a word or short phrase. The surrounding type stays the same."],
    ["color", "Choose the color of the stripe behind the text."],
  ],
  Icon: [
    ["name", "Pick a glyph from iconNames."],
    ["size", "A number of pixels or a CSS length. Defaults to 1em."],
    ["color", "Choose a crayon or omit this to inherit the text color."],
    ["label", "Name an informative icon. Leave decorative icons unlabelled."],
  ],
  IconButton: [
    ["icon", "Choose a glyph from iconNames."],
    ["aria-label", "Provide an accessible name, or point aria-labelledby at visible text."],
    ["aria-pressed", "For a toggle, expose its boolean state and keep the name stable."],
    ["variant", "Choose ghost, outline or solid. The default is ghost."],
  ],
  iconNames: [
    ["iconNames", "The ordered list of names accepted by Icon and IconButton."],
    ["IconName", "The TypeScript union of all supported glyph names."],
  ],
  Input: [
    ["type", "Use a native input type such as text, email, search or file."],
    ["defaultValue", "Set the initial text of an uncontrolled input."],
    ["value, onValueChange", "Control the text with a string and a callback."],
    ["name", "The key for this value in a form."],
  ],
  InputGroup: [
    [
      "children",
      "Pair one Input with an icon, suffix or named action. Use Field for the visible label.",
    ],
    ["color", "Set a shared crayon for the field and its controls."],
  ],
  Kbd: [
    ["children", "Wrap each key in its own Kbd, e.g. one for Shift and one for Tab."],
    ["title", "Optionally expand an abbreviation such as Esc."],
  ],
  Label: [
    [
      "htmlFor",
      "The id of the control you’re labeling. If you need hints or validation, Field wires these up for you.",
    ],
    ["children", "Supply the text or place the control inside the label."],
  ],
  LayerCard: [
    ["header", "Add a title, badge or shortcut to the colored sheet."],
    ["children", "Place the main content on the paper insert."],
    ["footer, tape", "Include actions below the insert or pin the card with a strip of tape."],
  ],
  LayerDialog: [
    ["Root, Trigger", "Use the same open state and trigger as Dialog."],
    ["Popup.title", "Name the dialog and the scrollable body."],
    [
      "Popup.description, closeLabel",
      "Provide optional instructions and localize the close button.",
    ],
    [
      "Popup.actions",
      "Place actions under the body. Use LayerDialog.Close for actions that dismiss the dialog.",
    ],
  ],
  Link: [
    ["href", "The page, file or fragment to visit."],
    ["children", "Use link text that makes the destination clear."],
    ["color", "Choose the accent for the text and underline."],
  ],
  Menu: [
    ["Root.open, Root.onOpenChange", "Control whether the menu is open."],
    [
      "Popup.positionerProps",
      "Where to open the menu relative to the trigger, including side, alignment and offset.",
    ],
    ["Item.onClick", "Run an action when someone picks the item."],
    ["CheckboxItem.checked", "Pair this with onCheckedChange for settings like Repeat."],
    ["RadioGroup.value", "Pair with onValueChange for one choice among several RadioItems."],
    [
      "RadioItem.closeOnClick",
      "By default, selecting a radio item leaves the menu open. Pass true to close it.",
    ],
  ],
  Meter: [
    ["value", "The current numeric reading."],
    ["sketchIn", "Give the crayon a second pass as the level rises. Off by default."],
    ["min, max", "Lower and upper bounds. The default range is 0 to 100."],
    ["label", "Give the reading a visible name."],
    ["showValue", "Print the current reading beside the label."],
    ["format", "Pass Intl.NumberFormat options for units and precision."],
  ],
  NumberField: [
    ["min, max", "Limit the accepted range."],
    ["step", "Amount to add or subtract with each button press."],
    ["value, onValueChange", "The value is a number, or null when the field is empty."],
    ["inputProps", "Pass input-specific attributes such as a placeholder."],
    ["incrementLabel, decrementLabel", "Name the two step buttons in your language."],
  ],
  Pagination: [
    ["page", "The current page, starting at 1."],
    ["pageCount", "The total page count, or zero to hide the navigation."],
    ["onPageChange", "Receives the page number you can pass straight to your state setter."],
    ["getPageLabel", "Return the accessible label for each numbered button."],
    ["previousLabel, nextLabel", "Rename the two arrow buttons."],
  ],
  Paper: [
    ["children", "Place content on a warm, textured background."],
    ["color", "Set a crayon for descendant controls."],
    ["style", "Set padding and dimensions for your page or panel."],
  ],
  PlayButton: [
    ["playing", "Show Pause when true and Play when false."],
    ["onClick", "Start or stop your clock, animation or recording."],
    ["size", "Choose sm, md or lg."],
    ["loading", "Show a spinner while waiting for playback to start."],
  ],
  Popover: [
    ["Root.open, Root.onOpenChange", "Control the panel from your own state."],
    ["Trigger.render", "Supply a custom trigger, such as an IconButton."],
    ["Popup.positionerProps", "Pass positioning options such as side, align or sideOffset."],
    ["Popup.container", "Choose the element where the portal renders."],
  ],
  Progress: [
    ["value", "Pass a number for known progress or null while the total is unknown."],
    ["sketchIn", "Color in just the new bit of the bar over 300 ms. Off by default."],
    ["min, max", "Set the start and finish values. The defaults are 0 and 100."],
    ["label", "Name the task in progress."],
    ["showValue", "Show the formatted amount beside the label when progress is known."],
  ],
  Radio: [
    ["value", "Give each option a unique value in its RadioGroup."],
    ["children", "A visible label that can also be clicked."],
    ["disabled", "Keep an unavailable option visible."],
    ["color", "Override the group’s color for this option."],
  ],
  RadioGroup: [
    ["value, onValueChange", "Keep the selected option in your own state."],
    ["defaultValue", "Set the initial choice for an uncontrolled group."],
    ["name", "The form key shared by the options."],
    ["aria-label", "Give the group a name, or reference visible text with aria-labelledby."],
  ],
  SegmentedControl: [
    ["options", "An array of objects with value, label and an optional disabled flag."],
    ["sketchIn", "Set to true to color in the new choice over 300 ms. Defaults to false."],
    ["defaultValue", "The initially selected option."],
    ["value, onValueChange", "Control the selection using a string from options."],
    ["aria-label", "Describe what the choice changes."],
  ],
  Select: [
    ["Root.defaultValue", "Set the initial selection to an Item value."],
    [
      "Root.value, Root.onValueChange",
      "Pass a single value, or an array if you’ve enabled multiple.",
    ],
    ["Root.items", "Map values to labels if the trigger should display a different name."],
    ["Trigger.placeholder", "A prompt for an empty selection."],
    ["Popup.width", "Use anchor to match the trigger or content to fit the options."],
  ],
  SensitiveInput: [
    ["defaultValue", "Start with text hidden behind password dots."],
    ["value, onValueChange", "Read and update the field like an Input."],
    [
      "revealed, onRevealedChange",
      "Control visibility. The toggle and form events request changes.",
    ],
    [
      "showLabel, hideLabel",
      "Translate the reveal button. Its pressed state tells screen readers when the text is visible.",
    ],
    ["autoComplete", "A browser autofill hint, e.g. current-password or new-password."],
  ],
  Separator: [
    ["orientation", "Choose horizontal or vertical. Vertical lines stretch in a flex row."],
    ["color", "The line defaults to dark ink unless you pick another crayon."],
  ],
  Sidebar: [
    ["Root.label", "Name the navigation and its mobile button."],
    [
      "Root.mobile",
      "Set mobile to drawer for smaller screens and use mobileQuery to choose the breakpoint.",
    ],
    [
      "Group",
      "Use collapsible to make a section toggle. Set defaultOpen for its initial state, or pair open with onOpenChange.",
    ],
    ["Link", "Use href for a destination, icon for a glyph and current to mark the active page."],
  ],
  Skeleton: [
    ["style", "Set width and height to match the content that will appear."],
    ["color", "Choose a tint for the placeholder. It is hidden from assistive technology."],
  ],
  Slider: [
    ["defaultValue", "Pass one number for a single handle or an array for a range."],
    [
      "sketchIn",
      "Fill in the line behind the handle as you drag. Pull it back and the color cuts off immediately. Off by default.",
    ],
    ["value, onValueChange", "Control the current number or array as the handles move."],
    ["min, max, step", "Set the endpoints and the size of each step."],
    ["thumbLabels", "Give each handle its own accessible name, e.g. Start and End for a loop."],
    ["minStepsBetweenValues", "Keep a minimum distance between handles, measured in steps."],
    ["showValue", "Print the current value next to the label."],
  ],
  Spinner: [
    ["label", "A status message for screen readers. Defaults to Loading."],
    ["color", "Choose the crayon for the spinning mark."],
    ["style", "Set fontSize to change the size of the mark."],
  ],
  Sticker: [
    ["name", "Choose an illustration from stickerNames."],
    ["size", "A number of pixels or a CSS length. Defaults to 3rem."],
    ["label", "Supply an accessible name if the illustration adds meaning."],
  ],
  stickerNames: [
    ["stickerNames", "The ordered list of full-color drawings accepted by Sticker."],
    ["StickerName", "The TypeScript union of all supported sticker names."],
  ],
  Switch: [
    ["children", "A stable label for the setting."],
    ["defaultChecked", "Set the initial state of an uncontrolled switch."],
    ["checked, onCheckedChange", "Control the switch with a boolean and receive the next state."],
    ["name", "The form key for the switch’s value when it’s on."],
  ],
  Table: [
    ["caption", "A required title for the table and its scrollable region."],
    ["children", "Use the usual HTML table elements, including scope on your header cells."],
    ["color", "Tint the header row."],
  ],
  TableOfContents: [
    ["Root.label", "Name this navigation. Defaults to “On this page”."],
    ["Link.href", "Use a heading’s fragment, such as #credits."],
    ["Link.current", "Identify the reader’s current location."],
    ["Link.nested", "Indent a subsection."],
  ],
  Tabs: [
    ["Root.defaultValue", "Choose the tab shown at first."],
    [
      "Root.sketchIn",
      "Set to true to scribble behind the new tab over 300 ms. Defaults to false and respects reduced motion.",
    ],
    ["Root.value, Root.onValueChange", "Control the current tab."],
    ["Tab.value, Panel.value", "Use matching values to connect a tab and its content."],
    ["Root.orientation", "Choose horizontal or vertical for the layout and arrow keys."],
  ],
  TagInput: [
    ["label, description", "Name the input and add optional instructions."],
    [
      "value, onValueChange",
      "Pressing Enter, typing a comma or leaving the field adds valid tags to the list.",
    ],
    ["defaultValue", "The tags an uncontrolled input starts with and returns to on reset."],
    [
      "name",
      "Each tag gets its own form entry under this name. In onFormSubmit you’ll get an array, even if it’s empty.",
    ],
    [
      "validate, maxTags",
      "If validate returns an error or you hit maxTags, the rejected text stays in the input so you can edit it.",
    ],
    ["labels", "Translate the remove, count and limit messages."],
  ],
  Text: [
    ["children", "The contents of a paragraph. Links and inline highlights work here."],
    ["color", "Use a named crayon’s darker accent instead of the default ink."],
  ],
  Textarea: [
    ["rows", "The number of lines visible before scrolling (3 by default)."],
    ["value, onChange", "Read event.currentTarget.value to keep the text in state."],
    ["maxLength", "Limit how much text can be entered."],
    ["name", "The key for this text in a submitted form."],
  ],
  Toast: [
    ["Provider.limit", "How many toasts can appear at once (3 by default)."],
    [
      "Provider.timeout",
      "How long a toast stays open in milliseconds (5000 by default), or 0 to wait for someone to dismiss it.",
    ],
    ["Provider.closeLabel", "Translate the dismiss button."],
    ["useToastManager()", "Call inside the provider to get add, update and close."],
    [
      "add({ title })",
      "You can include a description or add a button (e.g. Undo) with actionProps.",
    ],
  ],
  ToggleButton: [
    ["pressed, onPressedChange", "Whether the button stays pressed, e.g. while Shuffle is on."],
    ["defaultPressed", "Set the initial state of an uncontrolled toggle."],
    ["value", "Identifies this button inside a ToggleGroup."],
    ["variant", "Choose outline, solid or ghost. The default is outline."],
  ],
  ToggleGroup: [
    ["multiple", "Allow several buttons to stay pressed together."],
    [
      "value, onValueChange",
      "Control an array of pressed button values, even for a single selection.",
    ],
    ["defaultValue", "An array of values to press initially."],
    ["orientation", "Choose horizontal or vertical for the layout and arrow keys."],
  ],
  Toolbar: [
    ["Root.orientation", "Arrange tools horizontally or vertically."],
    ["Root.loopFocus", "The arrow keys wrap around by default. Pass false to stop at either end."],
    ["Root.aria-label", "Name the set of tools."],
    ["Button.render", "Use your own button, such as an IconButton with an accessible name."],
  ],
  Tooltip: [
    ["content", "A short hint shown on hover or keyboard focus."],
    ["children", "One focusable trigger that forwards props and a ref."],
    ["delay", "How long to hover before the hint appears (350 ms by default)."],
    ["side", "Choose the preferred side. Defaults to top."],
  ],
  useCrayon: [
    ["useCrayon()", "Returns the nearest Crayons color, or undefined if you haven’t set one."],
    [
      "useCrayon(color)",
      "Pass an optional color to give a local choice priority over the surrounding group.",
    ],
    ["CrayonColor", "The TypeScript union of the nine names the hook can return."],
  ],
} satisfies Record<ComponentName, PropHints>;
