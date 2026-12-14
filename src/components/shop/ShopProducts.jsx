import { LayoutGrid, List } from "lucide-react";
import ProductCard from "../products/ProductCard";
import { products } from "../../data/productData";
function ShopProducts() {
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
              defaultValue="popular"
              className="border border-border rounded-lg px-3 py-2 text-sm text-heading outline-none focus:border-primary"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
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
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {/* Pagination */}
      <div className="flex items-center justify-center gap-2 mt-10">
        {/* Previous */}
        <button
          type="button"
          className="px-3 py-2 rounded-lg border border-border text-sm text-body hover:bg-background-soft"
        >
          Previous
        </button>

        {/* Page Numbers */}
        {[1, 2, 3, 4, 5].map((page) => (
          <button
            key={page}
            type="button"
            className={`h-9 w-9 rounded-lg text-sm font-medium ${
              page === 1
                ? "bg-primary text-white"
                : "border border-border text-body hover:bg-background-soft"
            }`}
          >
            {page}
          </button>
        ))}

        {/* Next */}
        <button
          type="button"
          className="px-3 py-2 rounded-lg border border-border text-sm text-body hover:bg-background-soft"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default ShopProducts;
