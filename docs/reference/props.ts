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
    ["Close.onClick", "Run the confirmed action on this button. Leave Cancel without a handler."],
    ["Close.render", "Use a Button with a different color for the destructive action."],
  ],
  AudioPlayer: [
    ["src", "The URL of a recording the browser can play."],
    ["title", "The track name, shown above the player and used as its accessible name."],
    ["artist", "A second line for the performer."],
    [
      "onPrevious, onNext",
      "Each callback adds a skip button. Change src in the callback to switch tracks.",
    ],
    ["captions", "Supply a WebVTT track with src, srcLang and an optional label."],
    ["labels", "Translate the controls, time announcement and playback errors."],
  ],
  Autocomplete: [
    ["Root.items", "Supply strings or objects. Arbitrary text is also allowed."],
    ["Root.itemToStringValue", "Convert each object to the text shown in the input."],
    ["Root.value, Root.onValueChange", "Control the typed string."],
    ["Root.mode", "Choose list, inline, both or none for filtering and completion."],
    ["Root.openOnInputClick", "Open the suggestions when someone clicks the input."],
  ],
  Avatar: [
    ["name", "The accessible name. The first two words supply the fallback initials."],
    ["src", "Optional photo URL. Initials appear while it loads or if it fails."],
    ["size", "Diameter in pixels or a CSS length. Defaults to 3rem."],
    ["color", "Sets the crayon behind the initials."],
  ],
  Badge: [
    ["children", "A short label, optionally paired with an Icon."],
    ["color", "Use a palette name for the background. The text stays dark."],
  ],
  Banner: [
    ["tone", "Pick info, success, warning or error. A color overrides the tone’s crayon."],
    ["title, children", "Lead with a short title and add details below."],
    ["icon, action", "Choose a glyph or pass false. Add a link or button for the next step."],
    [
      "onDismiss",
      "Show a close button and update your own visibility state. Use dismissLabel to localize it.",
    ],
  ],
  Breadcrumbs: [
    ["children", "Each child becomes one step. Set aria-current to page on the current step."],
    ["aria-label", "Names this trail. The default is Breadcrumbs."],
  ],
  Button: [
    ["onClick", "Run an action when the button is activated."],
    ["variant", "Choose solid, outline or ghost. Solid is the default."],
    ["size", "Choose sm, md or lg. The default is md."],
    ["color", "Pick a named crayon or inherit the surrounding color."],
    ["loading", "Show a spinner and disable repeated clicks."],
    ["type", "Defaults to button. Set submit or reset inside a form."],
  ],
  ButtonGroup: [
    ["children", "Place related buttons together. They wrap when space runs out."],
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
    ["source", "The exact text to display and copy. Markup is shown literally."],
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
    ["CrayonColor", "The TypeScript union of names in the palette. Use it to type state or props."],
  ],
  Combobox: [
    ["Root.items", "The collection to filter as the user types."],
    ["Root.onValueChange", "Receives the selected value, or an array in multiple mode."],
    ["Root.multiple", "Allow several choices. Pair Chips with Chip to show removable selections."],
    ["Input.placeholder", "A hint about what to search for."],
    ["Item.value", "The value selected when the user picks a result."],
  ],
  CommandPalette: [
    [
      "items",
      "Give each command a unique id and a label. Add an icon, description, keywords or disabled state.",
    ],
    ["onSelect", "Receives the complete command, including your extra fields."],
    [
      "trigger",
      "Supply a button, or control the dialog with open and onOpenChange. Your app owns its shortcuts.",
    ],
    ["filter", "Replace the default all-words search with your own matching function."],
    [
      "title, placeholder, empty, closeLabel",
      "Customize the dialog, search field, empty results and close button.",
    ],
  ],
  CopyButton: [
    ["iconOnly", "Show a compact copy icon. Its label stays available to assistive technology."],
    ["text", "The plain text written to the clipboard on click."],
    ["label, copiedLabel", "Button text before and after a successful copy."],
    ["errorLabel", "Text to show if the browser blocks clipboard access."],
    ["onCopyError", "Receives the failure reason. Keep the original text available to select."],
  ],
  Crayons: [
    [
      "color",
      "Set a named crayon for descendants, including menus in portals. A child’s own color takes priority.",
    ],
    ["children", "Wrap any part of the tree without adding an HTML element."],
  ],
  DatePicker: [
    ["label", "Names the date button and calendar."],
    [
      "value, onValueChange",
      "Use a local date in YYYY-MM-DD form. Clearing sends an empty string.",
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
    ["Root.modal", "Defaults to true. Use false to keep the rest of the page interactive."],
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
    ["Root.side", "Choose top, right, bottom or left. The default is bottom."],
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
    ["validationMode", "Validate onSubmit, onBlur or onChange. The default is onSubmit."],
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
    ["level", "A number from 1 to 6. Defaults to 2. Match the document hierarchy."],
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
    ["children", "The name of one key. Use a Kbd for each key in a shortcut."],
    ["title", "Optionally expand an abbreviation such as Esc."],
  ],
  Label: [
    ["htmlFor", "Use the id of the control. Use Field when you also need validation or hints."],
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
    ["Popup.positionerProps", "Choose a preferred side, alignment or offset."],
    ["Item.onClick", "Run an action when someone picks the item."],
    ["CheckboxItem.checked", "Keep a setting on or off. Use onCheckedChange to update it."],
    ["RadioGroup.value", "Pair with onValueChange for one choice among several RadioItems."],
    [
      "RadioItem.closeOnClick",
      "Close the menu after a selection. Radio items stay open by default.",
    ],
  ],
  Meter: [
    ["value", "The current numeric reading."],
    ["min, max", "Lower and upper bounds. The default range is 0 to 100."],
    ["label", "Give the reading a visible name."],
    ["showValue", "Print the current reading beside the label."],
    ["format", "Pass Intl.NumberFormat options for units and precision."],
  ],
  NumberField: [
    ["min, max", "Limit the accepted range."],
    ["step", "Amount to add or subtract with each button press."],
    ["value, onValueChange", "Control a number. The value can be null when the input is empty."],
    ["inputProps", "Pass input-specific attributes such as a placeholder."],
    ["incrementLabel, decrementLabel", "Name the two step buttons in your language."],
  ],
  Pagination: [
    ["page", "The current page, starting at 1."],
    ["pageCount", "Total number of pages. Set this to zero to hide the navigation."],
    ["onPageChange", "Receives the requested page number. Update page in response."],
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
    ["defaultValue", "The initially selected option."],
    ["value, onValueChange", "Control the selection using a string from options."],
    ["aria-label", "Describe what the choice changes."],
  ],
  Select: [
    ["Root.defaultValue", "Set the initial selection to an Item value."],
    [
      "Root.value, Root.onValueChange",
      "Control the selection. With multiple enabled, use an array.",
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
    ["autoComplete", "Provide an autofill hint for your form. The example uses made-up text."],
  ],
  Separator: [
    ["orientation", "Choose horizontal or vertical. Vertical lines stretch in a flex row."],
    ["color", "Set the stroke color. Omit it for dark ink."],
  ],
  Sidebar: [
    ["Root.label", "Name the navigation and its mobile button."],
    [
      "Root.mobile",
      "Choose drawer to move navigation into a drawer on small screens. Adjust the breakpoint with mobileQuery.",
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
    ["value, onValueChange", "Control the current number or array as the handles move."],
    ["min, max, step", "Set the endpoints and the size of each step."],
    ["thumbLabels", "Give each handle a distinct accessible name."],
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
    ["children", "Use thead, tbody and the usual table elements. Set scope on header cells."],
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
    ["Root.value, Root.onValueChange", "Control the current tab."],
    ["Tab.value, Panel.value", "Use matching values to connect a tab and its content."],
    ["Root.orientation", "Choose horizontal or vertical for the layout and arrow keys."],
  ],
  TagInput: [
    ["label, description", "Name the input and add optional instructions."],
    [
      "value, onValueChange",
      "Control the list of strings. Enter, comma and blur commit the draft.",
    ],
    ["defaultValue", "Initial tags for an uncontrolled input. The form reset restores them."],
    [
      "name",
      "Submit one form entry per tag. Form’s onFormSubmit receives an array, even when empty.",
    ],
    [
      "validate, maxTags",
      "Return a message for a rejected tag or limit the list. Unaccepted text stays in the input.",
    ],
    ["labels", "Translate the remove, count and limit messages."],
  ],
  Text: [
    ["children", "The contents of a paragraph. Links and inline highlights work here."],
    ["color", "Use a named crayon’s darker accent instead of the default ink."],
  ],
  Textarea: [
    ["rows", "Number of visible lines. Defaults to 3."],
    ["value, onChange", "Read event.currentTarget.value to keep the text in state."],
    ["maxLength", "Limit how much text can be entered."],
    ["name", "The key for this text in a submitted form."],
  ],
  Toast: [
    ["Provider.limit", "Maximum visible notifications. Defaults to 3."],
    [
      "Provider.timeout",
      "Milliseconds before dismissal. The default is 5000. Use 0 to keep toasts open.",
    ],
    ["Provider.closeLabel", "Translate the dismiss button."],
    ["useToastManager()", "Call inside the provider to get add, update and close."],
    [
      "add({ title })",
      "Send a notification. Include description for a second line or actionProps for a button.",
    ],
  ],
  ToggleButton: [
    ["pressed, onPressedChange", "Control a boolean that stays set after the click."],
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
    ["Root.loopFocus", "Wrap arrow-key focus from the last tool to the first. Defaults to true."],
    ["Root.aria-label", "Name the set of tools."],
    ["Button.render", "Use your own button, such as an IconButton with an accessible name."],
  ],
  Tooltip: [
    ["content", "A short hint shown on hover or keyboard focus."],
    ["children", "One focusable trigger that forwards props and a ref."],
    ["delay", "Wait this many milliseconds on hover. Defaults to 350."],
    ["side", "Choose the preferred side. Defaults to top."],
  ],
  useCrayon: [
    ["useCrayon()", "Read the nearest Crayons color. Returns undefined if no color was set."],
    [
      "useCrayon(color)",
      "Pass an optional color to give a local choice priority over the surrounding group.",
    ],
    ["CrayonColor", "The TypeScript union of the nine names the hook can return."],
  ],
} satisfies Record<ComponentName, PropHints>;
