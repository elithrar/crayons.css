import type { ReactNode } from "react";
import {
  Button,
  Checkbox,
  ColorPicker,
  Help,
  Icon,
  Menu,
  PlayButton,
  Slider,
  Sticker,
  Switch,
} from "crayons.css";
import logo from "../../docs/public/crayons.webp?url";

type PieceProps = { x: number; y: number; angle?: number; size?: number; children: ReactNode };

function Piece({ x, y, angle = 0, size = 1, children }: PieceProps) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        display: "flex",
        width: "max-content",
        transform: `translate(-50%, -50%) rotate(${angle}deg) scale(${size})`,
      }}
    >
      {children}
    </div>
  );
}

// The wordmark stays legible even in a narrow crop of the 1200 × 630 card.
export default function Social() {
  return (
    <div
      className="cr"
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        background: "var(--cr-paper) var(--cr-grain) center / 422px",
      }}
    >
      <Piece x={600} y={307} angle={-3}>
        <img src={logo} alt="Crayons" width={725} />
      </Piece>
      <Piece x={211} y={123} angle={-12} size={1.92}>
        <Button color="yellow">
          <Icon name="bolt" /> Press me
        </Button>
      </Piece>
      <Piece x={615} y={97} angle={5} size={1.28}>
        <ColorPicker defaultValue="purple" />
      </Piece>
      <Piece x={1043} y={112} angle={13} size={3.3}>
        <Switch color="green" aria-label="Tape" defaultChecked />
      </Piece>
      <Piece x={139} y={333} angle={-10} size={2}>
        <PlayButton color="red" playing={false} />
      </Piece>
      <Piece x={1053} y={304} angle={12} size={3.4}>
        <Help label="How to play">Press play!</Help>
      </Piece>
      <Piece x={197} y={516} angle={8} size={1.92}>
        <Menu.Root>
          <Menu.Trigger>
            <Icon name="list" /> Songs
          </Menu.Trigger>
        </Menu.Root>
      </Piece>
      <Piece x={615} y={524} angle={-7} size={1.85}>
        <div style={{ width: 241 }}>
          <Slider color="purple" defaultValue={64} aria-label="Ink level" />
        </div>
      </Piece>
      <Piece x={1014} y={507} angle={-9} size={2.3}>
        <Checkbox defaultChecked color="yellow">
          Doodles
        </Checkbox>
      </Piece>
      <Piece x={382} y={188} angle={11}>
        <Sticker name="star" size={73} />
      </Piece>
      <Piece x={873} y={121} angle={-9}>
        <Sticker name="note" size={88} />
      </Piece>
      <Piece x={867} y={421} angle={14}>
        <Sticker name="heart" size={73} />
      </Piece>
      <Piece x={1030} y={413} angle={-16}>
        <Sticker name="zigzag" size={90} />
      </Piece>
      <Piece x={385} y={503} angle={-12}>
        <Sticker name="sparkle" size={57} />
      </Piece>
    </div>
  );
}
