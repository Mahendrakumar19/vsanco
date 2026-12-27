"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";

interface SlideData {
  id: string;
  image: string;
  category: string;
  title: string;
  subtitle: string;
  ctaText: string;
  href: string;
}

const SLIDES: SlideData[] = [
  {
    id: "smart-internet",
    image: "/images/ttbs/banner-smart-internet.png",
    category: "Data Services",
    title: "Smart Internet Leased Line: Smarter, Safer Connectivity",
    subtitle:
      "Get dedicated Internet Leased Line with built-in DNS security, centralised control, and full network visibility for multi-location businesses.",
    ctaText: "Explore Smart Internet",
    href: "/solutions/smart-internet-leased-line",
  },
  {
    id: "smartflo",
    image: "/images/ttbs/banner-smartflo.webp",
    category: "Cloud & SaaS",
    title: "Smartflo: Anytime, Anywhere Cloud Communication Suite",
    subtitle:
      "Seamlessly connect with your customers across voice, WhatsApp, email, SMS, and video with intelligent routing and real-time insights.",
    ctaText: "Explore Smartflo",
    href: "/solutions/smartflo-cloud-telephony",
  },
  {
    id: "sip-trunk",
    image: "/images/ttbs/banner-sip-trunk.png",
    category: "Voice Services",
    title: "SIP Trunk: Never Miss a Call Again",
    subtitle:
      "Replace outdated PSTN lines with a single, intelligent IP link supporting 20 to 1,500 simultaneous calls with SLA-backed uptime.",
    ctaText: "Explore SIP Trunk",
    href: "/solutions/sip-trunk",
  },
  {
    id: "smartflo-ai",
    image: "/images/ttbs/banner-smartflo-ai.jpg",
    category: "AI & Automation",
    title: "Smartflo AI: Transform Conversations with Intelligent Engagement",
    subtitle:
      "Deliver human-like, omnichannel experiences with AI-powered voice, chat, and video — built for personalization and scale.",
    ctaText: "Explore Smartflo AI",
    href: "/solutions/smartflo-ai",
  },
  {
    id: "sd-wan",
    image: "/images/ttbs/banner-sdwan.jpg",
    category: "Data Services",
    title: "SD-WAN iFLX: Fast, Flexible and Intelligent Networking",
    subtitle:
      "Optimise your network performance with criticality-based routing, granular visibility and analytics, and unified threat protection.",
    ctaText: "Explore SD-WAN iFLX",
    href: "/solutions/managed-sd-wan",
  },
  {
    id: "azure-ai",
    image: "/images/ttbs/banner-azure-ai.png",
    category: "Cloud & AI",
    title: "Transform Your Operations Today With Azure AI Solutions",
    subtitle:
      "Drive innovation and enhance decision-making with Azure AI capabilities, tailored for your business needs.",
    ctaText: "Explore Azure AI",
    href: "/solutions/azure-ai",
  },
];

export const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      nextSlide();
    }, 5500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, nextSlide]);

  const active = SLIDES[currentSlide];

  return (
    <section
      className="relative bg-[#081A2E] overflow-hidden text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative min-h-[380px] sm:min-h-[430px] lg:min-h-[480px] flex items-center">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive
                  ? "opacity-100 z-10 pointer-events-auto"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Official TTBS 1600x580 Desktop Banner Artwork */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-right"
              />
              {/* Left-side gradient scrim only so right-side TTBS visual stays crisp and bright */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#07182B]/90 via-[#07182B]/60 to-transparent" />
            </div>
          );
        })}

        {/* Slide Copy */}
        <div className="relative z-20 max-w-content mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-16 w-full">
          <div className="max-w-xl space-y-4">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-white/15 text-sky-200 border border-white/25 backdrop-blur-sm">
              {active.category}
            </span>

            <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-medium tracking-tight text-white leading-[1.18]">
              {active.title}
            </h1>

            <p className="text-sm sm:text-base font-normal text-sky-50/90 leading-relaxed max-w-lg">
              {active.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={active.href}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#e77331] hover:bg-[#d56322] text-white text-sm font-medium shadow-md transition-colors"
              >
                <span>{active.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/30 text-white text-sm font-medium backdrop-blur-sm transition-colors"
              >
                View All Solutions
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous Slide"
          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/35 hover:bg-black/65 text-white backdrop-blur-sm border border-white/25 transition-all hidden sm:flex items-center justify-center"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next Slide"
          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/35 hover:bg-black/65 text-white backdrop-blur-sm border border-white/25 transition-all hidden sm:flex items-center justify-center"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {SLIDES.map((slide, idx) => {
            const isCurrent = idx === currentSlide;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Jump to slide ${idx + 1}: ${slide.title}`}
                className={`transition-all duration-300 rounded-full ${
                  isCurrent
                    ? "w-8 h-2 bg-[#e77331] shadow-sm"
                    : "w-2 h-2 bg-white/50 hover:bg-white/85"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
