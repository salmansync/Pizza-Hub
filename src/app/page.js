import AllMenu from "@/components/AllMenu";
import Banner from "@/components/Banner";
import Categories from "@/components/Categories";
import AboutSection from "@/components/AboutSection";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <>
      <Banner />
      <AllMenu />
      <Categories />
      <AboutSection />
      <HowItWorks />
      <Footer />
    </>
  );
}
