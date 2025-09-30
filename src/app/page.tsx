import AllProducts from "./components/AllProducts";
import Banner from "./components/Banner";
import BestSellProducts from "./components/BestSellProducts";
import Categories from "./components/Categories";
import HeroSection from "./components/HeroSection";
import NewArrival from "./components/NewArrival";
import OurServices from "./components/OurServices";
import TodayProducts from "./components/TodayProducts";

export default function Home() {
  return (
    <main className="flex flex-col gap-40">
      <HeroSection/>
      <TodayProducts/>
      <Categories/>
      <BestSellProducts/>
      <Banner/>
      <AllProducts/>
      <NewArrival/>
      <OurServices/>
    </main>
  );
}
