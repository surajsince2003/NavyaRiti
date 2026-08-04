import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import FeaturedProducts from "../components/FeaturedProducts";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import InstagramSection from "../components/InstagramSection";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <CategorySection />

      <FeaturedProducts />

      <WhyChooseUs />

      <Testimonials />

      <InstagramSection />

      <Footer />
    </>
  );
}

export default Home;