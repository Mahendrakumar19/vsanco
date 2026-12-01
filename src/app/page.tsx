import React from "react";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { PartnerTrustStrip } from "@/components/sections/PartnerTrustStrip";
import { SolutionsCarousel } from "@/components/sections/SolutionsCarousel";
import { QuickFeasibilityCheck } from "@/components/sections/QuickFeasibilityCheck";
import { SolutionCategoryGrid } from "@/components/sections/SolutionCategoryGrid";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export default function HomePage() {
  return (
    <>
      {/* 1. Dynamic Hero Banner Slider & Quick Callback Form */}
      <HeroSlider />

      {/* 2. Partner Trust Pillars */}
      <PartnerTrustStrip />

      {/* 3. Tata Tele Business Services Portfolio Slider */}
      <SolutionsCarousel />

      {/* 4. Site Feasibility Checker */}
      <QuickFeasibilityCheck />

      {/* 5. Core Solution Categories */}
      <SolutionCategoryGrid limit={6} />

      {/* 6. Closing CTA */}
      <ClosingCTA />
    </>
  );
}
