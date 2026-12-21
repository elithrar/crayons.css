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
        You’ll need React 19 and an ESM bundler with CSS imports. Either command installs the latest
        commit from GitHub.
      </p>
      <CodeBlock language="npm" source="npm install github:elithrar/crayons.css" />
      <CodeBlock language="pnpm" source="pnpm add github:elithrar/crayons.css" />
      <h2>Import the styles once</h2>
      <div className="install-example">
        <Amp />
      </div>
      <CodeBlock language="tsx" source={source.trim()} />
      <h2>Use it in Astro</h2>
      <p>
        Add <code>@astrojs/react</code> to your Astro project. Save the example above as{" "}
        <code>src/components/Amp.tsx</code> and use it in <code>src/pages/index.astro</code>.
      </p>
      <CodeBlock
        language="astro"
        source={'---\nimport { Amp } from "../components/Amp";\n---\n\n<Amp client:load />'}
      />
      <p>
        For an explicit component import, use <code>crayons.css/components/button</code>. React and
        React DOM are peer dependencies. The fonts and artwork are local.
      </p>
      <Link href={pageHref("catalog")} onClick={follow}>
        Find a component and build your import
      </Link>
    </section>
  );
}
