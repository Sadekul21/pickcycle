import CategorySection from "@/components/home/CategorySection";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import SortingTips from "@/components/home/SortingTips";
import WasteFacts from "@/components/home/WasteFacts";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PickupBanner from "@/components/shared/PickupBanner";

export default function Home() {
  return (
    <main>
      <Hero />
      <CategorySection />
      <WhyChooseUs />
      <HowItWorks />
      <SortingTips />
      <WasteFacts />
      <PickupBanner />
    </main>
  );
}
