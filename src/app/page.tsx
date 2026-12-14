import React from "react";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { BrixbyteMainSection } from "@/components/sections/BrixbyteMainSection";

export default function HomePage() {
  return (
    <>
      {/* 1. Full-Width Hero Banner Slider */}
      <HeroSlider />

      {/* 2. What's New & Request a Call Back */}
      <BrixbyteMainSection />
    </>
  );
}
