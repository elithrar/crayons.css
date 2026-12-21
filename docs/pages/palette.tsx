import { useState } from "react";
import {
  Badge,
  Button,
  ColorPicker,
  Crayons,
  Highlight,
  Icon,
  PlayButton,
  Slider,
  colors,
  useCrayon,
  type CrayonColor,
} from "crayons.css";
import "crayons.css/styles.css";

function Swatch() {
  return <Highlight>{useCrayon()}</Highlight>;
}

export default function Palette() {
  const [color, setColor] = useState<CrayonColor>("purple");
  const [playing, setPlaying] = useState(false);
  const [favorite, setFavorite] = useState<CrayonColor>("pink");
  return (
    <>
      <section>
        <h2>One color for a group</h2>
        <Crayons color={color}>
          <ColorPicker aria-label="Group color" value={color} onValueChange={setColor} />
          <div className="example-row">
            <PlayButton playing={playing} onClick={() => setPlaying(!playing)} />
            <Swatch />
            <Badge>
              <Icon name="heart" /> Same color
            </Badge>
          </div>
          <Slider label="Strength" defaultValue={62} />
        </Crayons>
      </section>
      <section>
        <h2>Local overrides</h2>
        <div className="example-row">
          {colors.map((name) => (
            <Button
              key={name}
              color={name}
              size="sm"
              onClick={() => setFavorite(name)}
              aria-pressed={favorite === name}
            >
              {favorite === name && <Icon name="check" />}
              {name}
            </Button>
          ))}
        </div>
        <output>Favorite color · {favorite}</output>
      </section>
    </>
  );
}
