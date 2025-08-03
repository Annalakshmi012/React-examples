import React, { useState } from "react";

function SearchFilter() {
  const [query, setQuery] = useState("");
  const names = ["John", "Jane", "Alex", "Mary", "Steve"];

  const filtered = names.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {filtered.map((name, i) => (
          <li key={i}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

export default SearchFilter;
