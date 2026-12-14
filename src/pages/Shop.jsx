import ShopFilters from "../components/shop/ShopFilters";
import ShopProducts from "../components/shop/ShopProducts";
import Banner from "../components/Home/HeroSection";
function Shop() {
  return (
    <>
      <Banner />
      <section className="w-full sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto px-4  py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-6">
            {/* Filters Sidebar */}
            <aside className="hidden lg:block">
              <ShopFilters />
            </aside>

            {/* Products Section */}
            <div className="min-w-0">
              <ShopProducts />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Shop;
