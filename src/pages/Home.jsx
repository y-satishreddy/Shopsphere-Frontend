import BenefitSection from "../components/benefits/BenefitSection";
import { homeBenefits } from "../data/benefitsData";
import Banner from "../components/Home/HeroSection";
import CategorySection from "../components/categories/CategorySection";
import FeaturedProducts from "../components/products/FeaturedProducts";
import DealsSection from "../components/banners/DealsSection";
import { products } from "../data/productData";
import { newArrivals } from "../data/newArrivalsData";
import NewsletterSection from "../components/newsletter/NewsLetterSection";
const Home = () => {
  return (
    <>
      <Banner />
      <BenefitSection benefits={homeBenefits} />
      <CategorySection />
      <FeaturedProducts
        title="Featured Products"
        description="A handpicked collection of our top and trending products."
        products={products}
      />
      <DealsSection />
      <FeaturedProducts
        title="New Arrivals"
        description="Explore the latest additions to our collection."
        products={newArrivals}
      />
      <NewsletterSection />
    </>
  );
};

export default Home;
