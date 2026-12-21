import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import * as Crayons from "crayons.css";

const {
  Accordion,
  AudioPlayer,
  Avatar,
  Button,
  ButtonGroup,
  Callout,
  Card,
  Checkbox,
  CheckboxGroup,
  Field,
  Fieldset,
  Icon,
  IconButton,
  Input,
  InputGroup,
  Pagination,
  PlayButton,
  Radio,
  RadioGroup,
  SegmentedControl,
  Slider,
  Sticker,
  Table,
  Tabs,
  ToggleButton,
  ToggleGroup,
  Tooltip,
} = Crayons;

test("only an explicit sketchIn emits the selection animation attribute", () => {
  for (const control of [
    (props) => h(Checkbox, props, "Tune"),
    (props) => h(Tabs.Root, props),
    (props) => h(SegmentedControl, { options: [{ value: "a", label: "A" }], ...props }),
  ]) {
    assert.doesNotMatch(render(control({})), /sketch/i);
    assert.doesNotMatch(render(control({ sketchIn: false })), /sketch/i);
    const enabled = render(control({ sketchIn: true }));
    assert.match(enabled, /data-sketch-in="true"/);
    assert.doesNotMatch(enabled, /sketchin=/i);
  }
});

test("component paths and the package root export the same implementations", async () => {
  const components = readdirSync("src/components").filter((path) => path.endsWith(".tsx"));
  const names = new Set();
  for (const file of components) {
    const name = file.slice(0, -4);
    const module = await import("crayons.css/components/" + name);
    for (const [key, implementation] of Object.entries(module)) {
      assert.equal(Crayons[key], implementation, key);
      names.add(key);
    }
  }
  assert.deepEqual(names, new Set(Object.keys(Crayons)));
});

test("groups inherit the nearest explicit color, and a single child can override it", () => {
  const groups = /** @type {const} */ ([
    [ButtonGroup, {}, Button, {}],
    [ToggleGroup, {}, ToggleButton, { value: "next" }],
    [Card, {}, Button, {}],
    [Callout, { tone: "info" }, Button, {}],
    [Field, { label: "Title" }, Input, {}],
    [InputGroup, {}, Input, {}],
    [Fieldset, { legend: "Title" }, Input, {}],
    [CheckboxGroup, {}, Checkbox, { value: "drums" }],
    [RadioGroup, {}, Radio, { value: "drums" }],
  ]);
  for (const [group, groupProps, child, childProps] of groups) {
    function palette(override) {
      const html = render(
        h(
          Crayons.Crayons,
          { color: "red" },
          h(group, { ...groupProps, color: "blue" }, h(child, { ...childProps, color: override })),
        ),
      );
      return [...html.matchAll(/data-crayon="(.*?)"/g)].map((match) => match[1]);
    }
    assert.deepEqual(palette(), ["blue", "blue"], group.name);
    assert.deepEqual(palette("green"), ["blue", "green"], group.name);
  }
});

test("controls in table cells and notices inherit the local color", () => {
  const save = h(Button, null, "Save");
  const notice = h(Callout, { tone: "success" }, save);
  const table = h(
    Table,
    { color: "green", caption: "Tracks" },
    h("tbody", null, h("tr", null, h("td", null, save))),
  );
  for (const container of [notice, table]) {
    const html = render(h(Crayons.Crayons, { color: "blue" }, container));
    assert.match(html, /<button[^>]*data-crayon="green"/);
  }
});

test("native actions retain form semantics and guard repeated clicks while loading", () => {
  const idle = render(h(Button, { form: "record", name: "action", value: "preview" }, "Preview"));
  assert.match(idle, /type="button"/);
  assert.match(idle, /form="record"/);
  assert.match(idle, /name="action"/);
  assert.match(idle, /value="preview"/);
  assert.doesNotMatch(idle, /disabled|aria-busy/);
  const busy = render(h(Button, { loading: true, type: "submit" }, "Save"));
  assert.match(busy, /type="submit"/);
  assert.match(busy, /disabled=""/);
  assert.match(busy, /aria-busy="true"/);
  assert.match(busy, /Save<\/button>/);
  const icon = render(h(IconButton, { icon: "play", "aria-label": "Play sound", loading: true }));
  assert.match(icon, /aria-label="Play sound"/);
  assert.match(icon, /data-icon="loading"/);
  assert.doesNotMatch(icon, /data-icon="play"/);
  const player = render(h(PlayButton, { playing: true }));
  assert.match(player, /aria-label="Pause"/);
  assert.match(player, /data-icon="pause"/);
});

test("plain and state-dependent classes extend the built-in styles", () => {
  const tabs = render(
    h(
      Tabs.Root,
      { defaultValue: "a" },
      h(
        Tabs.List,
        { className: "custom" },
        h(
          Tabs.Tab,
          { value: "a", className: (state) => (state.active ? "selected" : undefined) },
          "Selected",
        ),
        h(
          Tabs.Tab,
          { value: "b", className: (state) => (state.active ? "selected" : undefined) },
          "Other",
        ),
      ),
      h(Tabs.Panel, { value: "a", className: "my-view" }, "A"),
    ),
  );
  assert.match(tabs, /class="cr cr-tab-list custom"/);
  assert.match(tabs, /class="cr cr-tab selected"/);
  assert.match(tabs, /class="cr cr-tab"/);
  assert.match(tabs, /class="cr cr-tab-panel my-view"/);
  const accordion = render(
    h(
      Accordion.Root,
      { defaultValue: ["a"] },
      h(
        Accordion.Item,
        { value: "a", className: "body" },
        h(Accordion.Trigger, { className: "header" }, "Heading"),
        h(Accordion.Panel, { className: "copy" }, "Copy"),
      ),
    ),
  );
  assert.match(accordion, /class="cr cr-fold body"/);
  assert.match(accordion, /class="cr cr-fold-trigger header"/);
  assert.match(accordion, /class="cr cr-fold-panel copy"/);
});

test("fields bind a label and expose external errors in server-rendered HTML", () => {
  const html = render(
    h(Field, { label: "Band", error: "Already taken" }, h(Input, { name: "band" })),
  );
  const id = html.match(/<input[^>]*\sid="([^"]+)"/)?.[1];
  assert.ok(id);
  assert.ok(html.includes('for="' + id + '"'));
  assert.match(html, /aria-invalid="true"/);
  assert.match(html, /class="cr-error">Already taken/);
});

test("each thumb has its own accessible name and posts its own form value", () => {
  const range = render(
    h(Slider, { name: "loop", label: "Loop", defaultValue: [12, 80], thumbLabels: ["In", "Out"] }),
  );
  const inputs = range.match(/<input[^>]+>/g);
  assert.equal(inputs.length, 2);
  for (const [index, tag] of inputs.entries()) {
    assert.match(tag, /name="loop"/);
    assert.match(tag, /type="range"/);
    assert.match(tag, /tabindex="0"/i);
    assert.ok(tag.includes('aria-label="' + ["In", "Out"][index] + '"'));
    assert.ok(tag.includes('aria-valuenow="' + [12, 80][index] + '"'));
  }
});

test("tooltips keep an existing description and attach their own only while open", () => {
  const trigger = h(Button, { "aria-describedby": "instructions" }, "Next");
  const closed = render(h(Tooltip, { content: "Next song" }, trigger));
  const open = render(h(Tooltip, { content: "Next song", defaultOpen: true }, trigger));
  assert.match(closed, /aria-describedby="instructions"/);
  assert.match(open, /aria-describedby="instructions [^" ]+"/);
});

test("icons and stickers distinguish labels from purely decorative drawings", () => {
  for (const [component, name] of [
    [Icon, "play"],
    [Sticker, "star"],
  ]) {
    assert.match(render(h(component, { name })), /aria-hidden="true"/);
    const html = render(h(component, { name, label: "Listen", size: 32, style: { margin: 3 } }));
    assert.match(html, /role="img"/);
    assert.match(html, /aria-label="Listen"/);
    assert.match(html, /font-size:32px/);
    assert.match(html, /margin:3px/);
  }
  const avatar = render(
    h(Avatar, { name: "  Gwen    Joy  ", size: 52, style: () => ({ margin: 3 }) }),
  );
  assert.match(avatar, /font-size:52px/);
  assert.match(avatar, /margin:3px/);
  assert.match(avatar, />GJ</);
});

test("pagination bounds visible work, clamps the current page and skips empty lists", () => {
  const pages = (pageCount, page = 1) =>
    render(h(Pagination, { pageCount, page, onPageChange: () => {} }));
  for (const count of [-1, 0, 1.5, NaN, Infinity]) assert.equal(pages(count), "");
  assert.match(pages(8, 0), /aria-current="page"[^>]*>1</);
  assert.match(pages(8, 9), /aria-current="page"[^>]*>8</);
  const large = pages(Number.MAX_SAFE_INTEGER, 22);
  assert.equal(large.match(/<button/g).length, 7);
  assert.match(large, /aria-current="page"[^>]*>22</);
  assert.ok(large.includes(String(Number.MAX_SAFE_INTEGER)));
});

test("a standalone player has an audio source, no phantom skip controls and a disabled seek bar", () => {
  const player = render(h(AudioPlayer, { src: "/tune.wav", title: "Station One" }));
  assert.match(player, /<audio[^>]*src="\/tune.wav"/);
  assert.match(player, /aria-label="Station One"/);
  assert.match(player, /<input(?=[^>]*aria-label="Seek")(?=[^>]*disabled="")/);
  assert.doesNotMatch(player, /Previous track|Next track/);
});
