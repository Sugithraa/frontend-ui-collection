import Image from "next/image";
import BannerSlider from "@/components/BannerSlider";
import ProductServices from "@/components/ProductServices";
import Company from "@/components/Company";
import WhyChooseUs from "@/components/WhyChooseUS";
import MedicalProduct from "@/components/MedicalProduct";
import GroupSection from "@/components/Group";
import TestimonialSection from "@/components/TestimonialSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <BannerSlider />
      <ProductServices />
      <Company />
      <WhyChooseUs />
      <MedicalProduct />
      <GroupSection />
      <TestimonialSection />
      <Footer />
    </>
  );
}
