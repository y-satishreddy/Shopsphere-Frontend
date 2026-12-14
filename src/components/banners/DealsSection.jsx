import { ArrowRight } from "lucide-react";
import fashionImage from "../../assets/banners/person.png";
import electronicsImage from "../../assets/banners/electronics.png";

const DealsSection = () => {
  return (
    <section className="w-full pb-8">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 sm:px-6 lg:grid-cols-2">
        {/* Fashion Deals */}
        <div className="group relative flex h-[210px] items-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFF1E7] via-[#FFE9D9] to-[#FFDDC5] sm:h-[230px] lg:h-[240px]">
          {/* Decorative Circle */}
          <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-white/30 blur-2xl" />

          {/* Content */}
          <div className="relative z-10 w-[62%] p-4 sm:p-6 lg:p-7">
            <h3 className="mt-3 text-xl font-extrabold leading-tight tracking-tight text-heading sm:text-2xl lg:text-[28px]">
              Fashion Deals
            </h3>

            <p className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-heading sm:text-3xl">
              Up to <span className="text-orange-600">50% Off</span>
            </p>

            <p className="mt-2 max-w-[230px] text-xs leading-relaxed text-body sm:text-sm">
              On top brands & latest collections
            </p>

            <a
              href="/category/fashion"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-lg sm:text-sm"
            >
              Shop Fashion
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Fashion Image */}
          <div className="absolute bottom-0 right-0 flex h-full w-[45%] items-end justify-end">
            <img
              src={fashionImage}
              alt="Fashion collection"
              className="h-[96%] w-full object-contain object-right-bottom transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Electronics Deals */}
        <div className="group relative flex h-[210px] items-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#EAF3FF] via-[#DFECFF] to-[#D2E4FF] sm:h-[230px] lg:h-[240px]">
          {/* Decorative Circle */}
          <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-white/40 blur-2xl" />

          {/* Content */}
          <div className="relative z-10 w-[62%] p-4 sm:p-6 lg:p-7">
            <h3 className="mt-3 text-xl font-extrabold leading-tight tracking-tight text-heading sm:text-2xl lg:text-[28px]">
              Electronics Bonanza
            </h3>

            <p className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-heading sm:text-3xl">
              Up to <span className="text-primary">40% Off</span>
            </p>

            <p className="mt-2 max-w-[230px] text-xs leading-relaxed text-body sm:text-sm">
              Laptops, headphones & more
            </p>

            <a
              href="/category/electronics"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-lg sm:text-sm"
            >
              Shop Electronics
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Electronics Image */}
          <div className="absolute bottom-0 right-0 flex h-full w-[45%] items-center justify-end">
            <img
              src={electronicsImage}
              alt="Electronics collection"
              className="h-[90%] w-full object-contain object-right transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DealsSection;
