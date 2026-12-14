import Girl from "../../assets/home/girl.png";
import { ArrowRight, Sparkles } from "lucide-react";
import DealBanner from "../../assets/home/products.png";
import { Zap } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { useRef } from "react";

const HeroSection = () => {
  const paginationRef = useRef(null);
  return (
    <section className="w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{
          el: paginationRef.current,
          clickable: true,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.pagination.el = paginationRef.current;
        }}
      >
        <SwiperSlide>
          <section className="flex h-[600px] w-full items-center justify-center px-3 py-3 sm:h-[500px] sm:px-5 md:h-[420px] lg:px-8">
            <div className="flex h-full w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-primary-light md:flex-row">
              {/* Left: Text */}
              <div className="relative z-10 flex w-full flex-1 flex-col items-start justify-center px-5 py-5 sm:px-8 md:w-1/2 md:px-10 lg:px-12">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
                  <Sparkles size={17} className="text-primary" />
                  <span>New Collection</span>
                </div>

                <h1 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-4xl lg:text-5xl">
                  Upgrade Your
                  <br />
                  Lifestyle
                </h1>

                <p className="mt-4 max-w-md text-sm leading-7 text-body sm:text-base">
                  Discover the latest trends in fashion, electronics, home
                  essentials and more.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-dark hover:shadow-lg">
                    Shop Now
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>

                  <button className="inline-flex items-center justify-center rounded-full border border-primary/30 bg-white px-6 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white">
                    Explore Deals
                  </button>
                </div>
              </div>

              {/* Right: Image */}
              <div className="relative flex min-h-0 w-full flex-1 items-end justify-center overflow-hidden md:w-1/2">
                {/* Decorative Circle */}
                <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 sm:h-[280px] sm:w-[280px] md:h-[340px] md:w-[340px]" />

                <img
                  src={Girl}
                  alt="Shopper holding shopping bags"
                  className="relative z-10 h-full max-h-[260px] max-w-full object-contain object-bottom transition-transform duration-500 hover:scale-[1.03] sm:max-h-[220px] md:max-h-[360px]"
                />
              </div>
            </div>
          </section>
        </SwiperSlide>

        <SwiperSlide>
          <section className="flex h-[600px] w-full items-center justify-center px-3 py-3 sm:h-[500px] sm:px-5 md:h-[420px] lg:px-8">
            <div className="relative mx-auto grid h-full w-full max-w-6xl grid-cols-1 overflow-hidden rounded-2xl bg-[#FFF1EB] md:grid-cols-5">
              {/* Left: Offer Content */}
              <div className="relative z-10 flex flex-col items-start justify-center px-5 py-5 sm:px-8 md:col-span-2 md:px-8 lg:px-10">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
                  <Zap size={17} className="text-primary" />
                  <span>Mega Deals</span>
                </div>

                <h1 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-4xl lg:text-5xl">
                  Up to 50% Off
                </h1>

                <p className="mt-4 max-w-md text-sm leading-7 text-body sm:text-base">
                  Big savings on top brands across electronics, fashion, and
                  everyday essentials.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-body shadow-sm sm:text-sm">
                    Electronics
                  </span>

                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-body shadow-sm sm:text-sm">
                    Fashion
                  </span>

                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-body shadow-sm sm:text-sm">
                    Home essentials
                  </span>
                </div>

                <button className="group mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-dark hover:shadow-lg">
                  Shop the Deals
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </div>

              {/* Right: Banner Artwork */}
              <div className="relative flex min-h-0 items-center justify-center px-3 md:col-span-3 md:items-end md:px-0">
                <img
                  src={DealBanner}
                  alt="Headphones, laptop, smartwatch, and sneaker with a 50% off badge"
                  className="relative z-10 h-full max-h-[240px] w-full object-contain object-bottom transition-transform duration-500 hover:scale-[1.02] sm:max-h-[200px] md:max-h-[360px]"
                />
              </div>
            </div>
          </section>
        </SwiperSlide>

        <div ref={paginationRef} className="flex justify-center gap-2" />
      </Swiper>
    </section>
  );
};

export default HeroSection;
