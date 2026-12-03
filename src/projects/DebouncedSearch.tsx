import { useEffect, useState } from "react";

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

    return () => {
      clearTimeout(timer);
    };
  }, [search]);

  const filteredProducts = products.filter((product) =>
    product.toLowerCase().includes(debouncedSearch.toLowerCase()),
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearch(e.target.value);
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-12">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold text-blue-600">
          Product Search
        </h1>

        <input
          type="text"
          value={search}
          onChange={handleSearch}
          placeholder="Search products..."
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        />

        <p className="my-4 text-sm text-slate-500">Search results:</p>

        {debouncedSearch && filteredProducts.length > 0 ? (
          <ul>
            {filteredProducts.map((product) => (
              <li>{product}</li>
            ))}
          </ul>
        ) : debouncedSearch ? (
          <p>No found</p>
        ) : (
          <p>search typing to searh product</p>
        )}
      </div>
    </div>
  );
}
