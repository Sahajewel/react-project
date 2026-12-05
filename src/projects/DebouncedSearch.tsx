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
    <div className="bg-slate-100 p-10">
      <div className="bg-white max-w-3xl mx-auto text-center p-4 shadow-lg rounded-2xl  ">
        <h1 className="mb-6 text-center text-3xl font-bold text-blue-600 ">
          Search Products
        </h1>
        <input
          type="text"
          value={search}
          onChange={handleSearch}
          placeholder="search products..."
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        />
        <p className="my-4 text-sm text-slate-500">Search results: </p>
        {debouncedSearch && filteredSearch.length > 0 ? (
          <ul className="space-y-2">
            {filteredSearch.map((product) => (
              <li key={product} className="rounded-lg bg-slate-100 p-3">
                {product}
              </li>
            ))}
          </ul>
        ) : debouncedSearch ? (
          <p className="text-center text-red-500">No found product</p>
        ) : (
          <p className="text-center text-slate-400">Search products</p>
        )}
      </div>
    </div>
  );
}
