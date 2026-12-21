import { useState } from "react";
import { Button } from "crayons.css";
import "crayons.css/styles.css";

export default function Encore() {
  const [cheers, setCheers] = useState(0);
  return <Button onClick={() => setCheers(cheers + 1)}>Cheers · {cheers}</Button>;
}
