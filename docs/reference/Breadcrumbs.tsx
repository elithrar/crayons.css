import { Breadcrumbs, Link } from "crayons.css";
import "crayons.css/styles.css";

export default function Trail() {
  return (
    <Breadcrumbs>
      <Link href="/">Sampler</Link>
      <Link href="/components/">Components</Link>
      <span aria-current="page">Breadcrumbs</span>
    </Breadcrumbs>
  );
}
