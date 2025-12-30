import Image from "next/image";
import Hero from "./components/Hero";
import HomeAboutSection from "./components/HomeAboutSection";
import GlobalFamily from "./components/GlobalFamily";
import ChurchActivities from "./components/ChurchActivities";

export default function Home() {
  return (
    <div>
      <Hero />
      <HomeAboutSection />
      <GlobalFamily />
      <ChurchActivities />
    </div>
  );
}
