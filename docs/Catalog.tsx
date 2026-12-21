import { useState } from "react";
import {
  Button,
  Checkbox,
  CodeBlock,
  Heading,
  Highlight,
  Icon,
  Input,
  InputGroup,
  Empty,
} from "crayons.css";
import { componentHref, componentNames, directory, follow, searchComponents } from "./directory.js";
import "./catalog.css";

type CatalogProps = { selection: string[]; onSelect: (names: string[]) => void };

export default function Catalog({ selection, onSelect }: CatalogProps) {
  const [query, setQuery] = useState("");
  const matches = searchComponents(query);
  const source = [
    selection.length ? "import { " + selection.join(", ") + ' } from "crayons.css";' : "",
    'import "crayons.css/styles.css";',
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="catalog">
      <div className="catalog-tools">
        <Heading level={1}>
          <Highlight>Component index</Highlight>
        </Heading>
        <InputGroup>
          <Icon name="search" />
          <Input
            type="search"
            aria-label="Find a component"
            placeholder="Try slider, dropdown or music"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </InputGroup>
        <p>
          Click through for a working example, or check the components you want and copy the import
          below.
        </p>
        <CodeBlock language="tsx" source={source} />
        <div className="catalog-status">
          <output>
            {matches.length} of {componentNames.length} shown
          </output>
          {selection.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => onSelect([])}>
              Clear {selection.length} selected
            </Button>
          )}
        </div>
      </div>
      {matches.length ? (
        <ul className="catalog-list">
          {matches.map((name) => (
            <li key={name}>
              <Checkbox
                aria-label={"Import " + name}
                checked={selection.includes(name)}
                onCheckedChange={(checked) =>
                  onSelect(
                    checked
                      ? [...selection, name].sort()
                      : selection.filter((item) => item !== name),
                  )
                }
              />
              <div>
                <a href={componentHref(name)} onClick={follow}>
                  {name} <Icon name="arrow-right" />
                </a>
                <p>{directory[name][1]}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <Empty
          title="Nothing in the box."
          action={<Button onClick={() => setQuery("")}>Show everything</Button>}
        />
      )}
    </div>
  );
}
