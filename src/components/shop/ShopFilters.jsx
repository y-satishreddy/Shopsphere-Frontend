import { ChevronUp } from "lucide-react";

const categories = [
  { name: "All Categories", count: 324 },
  { name: "Electronics", count: 86 },
  { name: "Fashion", count: 72 },
  { name: "Home & Living", count: 48 },
  { name: "Beauty", count: 36 },
  { name: "Sports & Fitness", count: 28 },
  { name: "Books & Stationery", count: 24 },
];
const brands = [
  { name: "Apple", count: 18 },
  { name: "Samsung", count: 22 },
  { name: "Sony", count: 14 },
  { name: "Nike", count: 12 },
  { name: "Adidas", count: 10 },
];
const ratings = [
  { rating: 4, count: 120 },
  { rating: 3, count: 210 },
  { rating: 2, count: 260 },
  { rating: 1, count: 302 },
];
function ShopFilters() {
  return (
    <div className="w-full rounded-xl border border-border bg-white p-5">
      {/* Filter Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-base font-bold text-heading">Filters</h2>

        <button className="text-xs font-medium text-primary">Clear All</button>
      </div>
      {/* Categories */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-heading">Categories</h3>

          <ChevronUp size={16} className="text-heading" />
        </div>

        <div className="flex flex-col gap-3">
          {categories.map((category) => (
            <label
              key={category.name}
              className="flex items-center gap-2 text-xs text-body cursor-pointer"
            >
              <input
                type="checkbox"
                defaultChecked={category.name === "All Categories"}
                className="h-4 w-4 accent-primary"
              />

              <span>
                {category.name} ({category.count})
              </span>
            </label>
          ))}
        </div>
      </div>
      {/* Price Range */}
      <div className="border-t border-border pt-5 mt-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-heading">Price Range</h3>

          <ChevronUp size={16} className="text-heading" />
        </div>

        <input
          type="range"
          min="0"
          max="1000"
          defaultValue="1000"
          className="w-full accent-primary cursor-pointer"
        />

        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-body">$0</span>
          <span className="text-xs text-body">$1,000</span>
        </div>
      </div>
      {/* Brand */}
      <div className="border-t border-border pt-5 mt-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-heading">Brand</h3>

          <ChevronUp size={16} className="text-heading" />
        </div>

        <div className="flex flex-col gap-3">
          {brands.map((brand) => (
            <label
              key={brand.name}
              className="flex items-center gap-2 text-xs text-body cursor-pointer"
            >
              <input type="checkbox" className="h-4 w-4 accent-primary" />

              <span>
                {brand.name} ({brand.count})
              </span>
            </label>
          ))}
        </div>

        <button className="mt-3 text-xs font-medium text-primary hover:text-primary-dark">
          + Show More
        </button>
      </div>
      {/* Rating */}
      <div className="border-t border-border pt-5 mt-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-heading">Rating</h3>

          <ChevronUp size={16} className="text-heading" />
        </div>

        <div className="flex flex-col gap-3">
          {ratings.map((item) => (
            <label
              key={item.rating}
              className="flex items-center gap-2 text-xs cursor-pointer"
            >
              <input type="checkbox" className="h-4 w-4 accent-primary" />

              <span className="text-warning tracking-tight">
                {"★".repeat(item.rating)}
                <span className="text-muted">
                  {"☆".repeat(5 - item.rating)}
                </span>
              </span>

              <span className="text-body">& up ({item.count})</span>
            </label>
          ))}
        </div>
      </div>
      {/* Availability */}
      <div className="border-t border-border pt-5 mt-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-heading">Availability</h3>

          <ChevronUp size={16} className="text-heading" />
        </div>

        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-2 text-xs text-body cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 accent-primary"
            />

            <span>In Stock (318)</span>
          </label>

          <label className="flex items-center gap-2 text-xs text-body cursor-pointer">
            <input type="checkbox" className="h-4 w-4 accent-primary" />

            <span>Out of Stock (6)</span>
          </label>
        </div>
      </div>
    </div>
  );
}

export default ShopFilters;
