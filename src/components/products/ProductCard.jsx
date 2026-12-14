import { Heart, ShoppingCart, Star } from "lucide-react";

const ProductCard = ({ product }) => {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );

  const badgeStyles = {
    BESTSELLER: "bg-blue-600 text-white",
    NEW: "bg-emerald-100 text-emerald-700",
    SALE: "bg-rose-500 text-white",
  };

  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-white p-2 ">
      {/* Product Image */}
      <div className="relative w-full overflow-hidden rounded-xl bg-background-light">
        <div className="aspect-[5/4] w-full overflow-hidden rounded-xl">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Product Badge */}
        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold tracking-wide sm:text-xs ${
            badgeStyles[product.badge] || "bg-primary text-white"
          }`}
        >
          {product.badge}
        </span>

        {/* Wishlist */}
        <button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-heading shadow-md transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-white"
        >
          <Heart size={18} strokeWidth={1.7} />
        </button>
      </div>

      {/* Product Information */}
      <div className="px-1 pb-1 pt-3">
        {/* Product Name */}
        <h3 className="text-sm font-bold leading-snug text-heading sm:text-base">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1.5">
          <Star size={16} className="fill-amber-400 text-amber-400" />

          <span className="text-sm font-semibold text-heading">
            {product.rating}
          </span>

          <span className="text-xs text-muted">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Price Information */}
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-xl font-extrabold tracking-tight text-heading">
            ${product.price.toFixed(2)}
          </span>

          <span className="text-sm text-muted line-through">
            ${product.originalPrice.toFixed(2)}
          </span>

          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
            {discount}% OFF
          </span>
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          className="mt-3 flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-primary-dark hover:shadow-md active:scale-[0.98]"
        >
          <ShoppingCart size={17} strokeWidth={1.8} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
