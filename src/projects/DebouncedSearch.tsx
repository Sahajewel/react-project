import React, { useEffect, useState } from "react";

const products: string[] = [
  "iPhone 16",
  "iPhone 16 Pro",
  "Samsung Galaxy S25",
  "Samsung Galaxy A55",
  "MacBook Pro",
  "MacBook Air",
  "iPad Pro",
  "iPad Air",
  "Sony Headphones",
  "Apple Watch",
];

export default function DebouncedSearch() {
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  const filteredSearch = products.filter((product) => {
    return product.toLowerCase().includes(debouncedSearch.toLowerCase());
  });
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearch(e.target.value);
  };
  return (
    <div>
      <h1>Search Products</h1>
      <input
        type="text"
        value={search}
        onChange={handleSearch}
        placeholder="search products..."
      />
      <p>products result: </p>
      {debouncedSearch && filteredSearch.length > 0 ? (
        <ul>
          {filteredSearch.map((product) => (
            <li key={product}>{product}</li>
          ))}
        </ul>
      ) : debouncedSearch ? (
        <p>No found product</p>
      ) : (
        <p>Search products</p>
      )}
    </div>
  );
}
