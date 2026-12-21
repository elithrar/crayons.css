import {
  Avatar,
  AvatarBuilder,
  AvatarPortrait,
  Badge,
  Card,
  Heading,
  Highlight,
  Kbd,
  Link,
  Paper,
  Separator,
  Sticker,
  Table,
  Text,
} from "crayons.css";
import "crayons.css/styles.css";

export default function Content() {
  return (
    <>
      <section>
        <h2>Type &amp; links</h2>
        <Heading level={3}>
          Draw a <Highlight>little louder</Highlight>
        </Heading>
        <Text>
          You can get to the <Link href="#studio">postcard studio</Link> with <Kbd>Tab</Kbd> and{" "}
          <Kbd>Enter</Kbd>.
        </Text>
      </section>
      <section>
        <h2>Paper &amp; cards</h2>
        <Paper>
          <Card tape color="blue">
            <Heading level={3}>
              <Sticker name="note" size={28} /> Side A
            </Heading>
            <Text>Four bars, two spoons and a broken piano.</Text>
          </Card>
        </Paper>
      </section>
      <section>
        <h2>Avatars</h2>
        <div className="example-row">
          <Avatar color="pink" name="Maxine Melody" />
          <Avatar color="blue" name="Kara Keys" />
          <Avatar color="orange" name="Lou" />
        </div>
        <Separator color="purple" />
        <Badge>3 musicians</Badge>
      </section>
      <section>
        <h2>Table</h2>
        <Table caption="Recording log">
          <thead>
            <tr>
              <th scope="col">Take</th>
              <th scope="col">Instrument</th>
              <th scope="col">Time</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1</th>
              <td>Drums</td>
              <td>2:03</td>
            </tr>
            <tr>
              <th scope="row">2</th>
              <td>Bass</td>
              <td>1:54</td>
            </tr>
            <tr>
              <th scope="row">3</th>
              <td>Piano</td>
              <td>2:22</td>
            </tr>
          </tbody>
        </Table>
      </section>
      <section>
        <h2>Band photos</h2>
        <div className="example-row">
          <AvatarPortrait
            alt="Maxine"
            size={88}
            value={{
              hair: "mohawk",
              hairColor: "pink",
              shirt: "biker",
              mouth: "fangs",
              background: "blue",
            }}
          />
          <AvatarPortrait
            alt="Kara"
            size={88}
            value={{
              skinTone: "umber",
              hair: "puffs",
              hairColor: "black",
              brows: "raised",
              glasses: "round",
              mouth: "braces",
              shirt: "floral",
              background: "teal",
            }}
          />
          <AvatarPortrait
            alt="Lou"
            size={88}
            value={{
              face: "chiseled",
              hair: "curtains",
              hairColor: "ginger",
              brows: "angled",
              beard: "walrus",
              shirt: "bowTie",
              background: "purple",
            }}
          />
        </div>
      </section>
      <section style={{ gridColumn: "1 / -1" }}>
        <h2>Avatar builder</h2>
        <AvatarBuilder sketchIn />
      </section>
    </>
  );
}
