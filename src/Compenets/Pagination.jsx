import React, { useState } from "react";

function Pagination() {
  const items = Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`);
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;
  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  return (
    <div>
      <ul>
        {items.slice(start, end).map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
      <button disabled={page === items.length / itemsPerPage} onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

export default Pagination;
