import Image from "next/image";
import Banner from "./_components/Banner";
import About from "./_components/About";
import ProductOverview from "./_components/ProductOverview";
import Products from "./_components/Products";
import Regulatory from "./_components/Regulatory";
import ProductSpecs from "./_components/ProductSpecs";
import NewsSection from "./_components/NewsSection";
import Footer from "./_components/Footer";

export default function Home() {
  return (
    <div>
      <Banner />
      <About />
      <ProductOverview />
      <Products />
      <Regulatory />
      <ProductSpecs />
      <NewsSection />
      <Footer />
    </div>
  );
}
