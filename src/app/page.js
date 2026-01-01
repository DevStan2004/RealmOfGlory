'use client'
import Image from "next/image";
import Hero from "./components/Hero";
import HomeAboutSection from "./components/HomeAboutSection";
import GlobalFamily from "./components/GlobalFamily";
import ChurchActivities from "./components/ChurchActivities";
import { useLayoutEffect, useRef } from 'react';
import Lenis from "lenis";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Home() {
  const lenisRef = useRef(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Initialize Lenis
    const lenis = new Lenis({
      lerp: 0.1, // Linear interpolation (0 to 1) - higher is faster
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    // 2. Sync ScrollTrigger with Lenis
    lenis.on('scroll', ScrollTrigger.update);

    // 3. Connect GSAP Ticker to Lenis RAF
    const update = (time) => {
      lenis.raf(time * 1000);
    };
    
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // 4. Cleanup on unmount
    return () => {
      lenis.destroy();
      gsap.ticker.remove(update);
    };
  }, []);
  return (
    <div ref={lenisRef} className="overflow-x-hidden">
      <Hero />
      <HomeAboutSection />
      <GlobalFamily />
      <ChurchActivities />
    </div>
  );
}
