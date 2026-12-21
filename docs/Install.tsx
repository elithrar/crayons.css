import { CodeBlock, Heading, Highlight, Link } from "crayons.css";
import { Amp } from "./examples/Amp.js";
import source from "./examples/Amp.tsx?raw";
import { follow, pageHref } from "./directory.js";

export default function Install() {
  return (
    <section className="install-page">
      <Heading level={1}>
        <Highlight>Install Crayons</Highlight>
      </Heading>
      <p>
        For now, you can install Crayons straight from the tip of <code>main</code> on GitHub.
        You’ll need React 19, React DOM 19 and a bundler that supports ES modules and CSS imports.
      </p>
      <CodeBlock
        className="install-command"
        language="npm"
        source="npm install github:elithrar/crayons.css#main"
      />
      <CodeBlock
        className="install-command"
        language="pnpm"
        source="pnpm add github:elithrar/crayons.css#main && pnpm up crayons.css"
      />
      <h2>These go to 11</h2>
      <p>
        Here’s a volume slider with a shortcut for the impatient. Import{" "}
        <code>crayons.css/styles.css</code> once in your app and you’ll get the fonts and artwork
        along with the styles.
      </p>
      <div className="install-example">
        <Amp />
      </div>
      <CodeBlock language="tsx" source={source.trim()} />
      <p>
        If you prefer individual imports, <code>Button</code> is also available from{" "}
        <code>crayons.css/components/button</code>.
      </p>
      <h2>Using Astro?</h2>
      <p>
        This site uses Astro and <code>@astrojs/react</code>. With that integration set up, save the
        example as <code>src/components/Amp.tsx</code> and drop the following into{" "}
        <code>src/pages/index.astro</code>.
      </p>
      <CodeBlock
        language="astro"
        source={'---\nimport { Amp } from "../components/Amp";\n---\n\n<Amp client:load />'}
      />
      <p>
        The <code>client:load</code> bit is what makes the slider work in the browser.
      </p>
      <Link href={pageHref("catalog")} onClick={follow}>
        Browse the components
      </Link>
    </section>
  );
}
