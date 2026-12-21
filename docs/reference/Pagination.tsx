import { useState } from "react";
import { Pagination } from "crayons.css";
import "crayons.css/styles.css";

export default function Songbook() {
  const [page, setPage] = useState(1);
  return (
    <>
      <Pagination page={page} pageCount={12} onPageChange={setPage} />
      <output>Page {page} of 12</output>
    </>
  );
}
