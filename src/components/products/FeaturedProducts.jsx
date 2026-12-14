import { ArrowRight, Star } from "lucide-react";
import ProductCard from "./ProductCard";

const FeaturedProducts = ({ title, description, products = [] }) => {
  return (
    <section className="w-full pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          {/* Heading and Description */}
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                <Star size={19} />
              </div>

              <h2 className="text-xl font-bold text-heading sm:text-2xl">
                {title}
              </h2>
            </div>

            <p className="mt-2 max-w-md text-xs leading-relaxed text-muted sm:text-sm">
              {description}
            </p>
          </div>

          {/* View All Products */}
          <a
            href="/products"
            className="flex items-center justify-end gap-1.5 self-end text-sm font-semibold text-primary transition hover:text-primary-dark sm:shrink-0"
          >
            View All Products
            <ArrowRight size={17} />
          </a>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
