import React, { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import { useCategories } from "../hooks/useCategories";
import { Link } from "react-router-dom";

function Products() {
  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const limit = 10;

  const { data: categories } = useCategories();
  const { data: products, isLoading } = useProducts({
    page,
    limit,
    categoryId: selectedCategory,
  });

  return (
    <section className="px-6 py-12 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Products</h1>

      {/* 🔹 Categories */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button
          onClick={() => {
            setSelectedCategory(null);
            setPage(1);
          }}
          className={`px-4 py-2 rounded-full border ${
            selectedCategory === null
              ? "bg-blue-600 text-white"
              : "bg-white"
          }`}
        >
          All
        </button>

        {categories?.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setSelectedCategory(cat.id);
              setPage(1);
            }}
            className={`px-4 py-2 rounded-full border ${
              selectedCategory === cat.id
                ? "bg-blue-600 text-white"
                : "bg-white"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* 🔹 Products Grid */}
      {isLoading ? (
        <div className="text-center py-20">Loading...</div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products?.map((product) => (
            <Link
              to={`/product/${product.id}`}
              key={product.id}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
            >
              <img
                src={product.images?.[0]}
                alt={product.title}
                className="h-56 w-full object-cover"
              />
              <div className="p-4">
                <h2 className="font-semibold line-clamp-1">
                  {product.title}
                </h2>
                <p className="text-blue-600 font-bold mt-2">
                  ${product.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* 🔹 Pagination */}
      <div className="flex justify-center items-center gap-4 mt-12">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          className="px-6 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
          disabled={page === 1}
        >
          Prev
        </button>

        <span className="font-bold">Page {page}</span>

        <button
          onClick={() => setPage((prev) => prev + 1)}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg"
        >
          Next
        </button>
      </div>
    </section>
  );
}

export default Products;
