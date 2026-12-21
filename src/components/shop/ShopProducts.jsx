import { LayoutGrid, List } from "lucide-react";
import ProductCard from "../products/ProductCard";
import { products } from "../../data/productData";
import { useState } from "react";

function ShopProducts() {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("mostPopular");
  let sortedProducts = [...products];
  switch (sortBy) {
    case "priceLowToHigh":
      sortedProducts.sort((a, b) => a.price - b.price);
      break;
    case "priceHighToLow":
      sortedProducts.sort((a, b) => b.price - a.price);
      break;
    case "mostPopular":
      sortedProducts.sort((a, b) => b.reviews - a.reviews);
      break;
    case "topRated":
      sortedProducts.sort((a, b) => b.rating - a.rating);
      break;
    default:
  }

  const productsPerPage = 12;

  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;

  const currentProducts = sortedProducts.slice(startIndex, endIndex);
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  return (
    <div className="w-full">
      {/* Product Toolbar */}
      <div className="flex items-center justify-between gap-3 mb-6">
        {/* Product Count */}
        <h2 className="text-sm font-semibold text-heading">
          All Products{" "}
          <span className="font-normal text-body">(324 items)</span>
        </h2>

        {/* Toolbar Controls */}
        <div className="flex items-center gap-3">
          {/* Sort By */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="hidden sm:block text-sm text-body">
              Sort by:
            </label>

            <select
              id="sort"
              defaultValue="mostPopular"
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-border rounded-lg px-3 py-2 text-sm text-heading outline-none focus:border-primary"
            >
              <option value="mostPopular">Most Popular</option>
              <option value="priceLowToHigh">Price: Low to High</option>
              <option value="priceHighToLow">Price: High to Low</option>
              <option value="topRated">Top Rated</option>
            </select>
          </div>

          {/* Grid / List View */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Grid view"
              className="p-2 rounded-lg bg-primary text-white"
            >
              <LayoutGrid size={19} />
            </button>

            <button
              type="button"
              aria-label="List view"
              className="p-2 rounded-lg border border-border text-muted hover:bg-background-soft"
            >
              <List size={19} />
            </button>
          </div>
        </div>
      </div>
      {/* Product Grid */}
      <div
        className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 animate-fade-in"
        key={`${currentPage}-${sortBy}`}
      >
        {currentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {/* Pagination */}
      <div className="flex items-center justify-center gap-2 mt-10">
        {/* Previous */}
        <button
          type="button"
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 1}
          className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
            currentPage === 1
              ? "cursor-not-allowed border-border bg-background-soft text-muted"
              : "cursor-pointer border-border text-heading hover:bg-background-soft"
          }`}
        >
          Previous
        </button>

        {/* Page Numbers */}
        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`h-9 w-9 rounded-lg text-sm font-medium ${
                page === currentPage
                  ? "bg-primary text-white"
                  : "border border-border text-body hover:bg-background-soft"
              }`}
            >
              {page}
            </button>
          ),
        )}

        {/* Next */}
        <button
          type="button"
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === totalPages}
          className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
            currentPage === totalPages
              ? "cursor-not-allowed border-border bg-background-soft text-muted"
              : "cursor-pointer border-border text-heading hover:bg-background-soft"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default ShopProducts;
