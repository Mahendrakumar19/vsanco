"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SlideData {
  id: string;
  image: string;
  alt: string;
  href: string;
}

const SLIDES: SlideData[] = [
  {
    id: "ttbs-portfolio",
    image: "/images/banners/slide-smart-internet.jpg",
    alt: "Tata Tele Business Services — Cloud & SaaS, Collaboration, Data and Voice, Marketing, and Security Solutions",
    href: "/solutions",
  },
  {
    id: "whatsapp-business",
    image: "/images/banners/slide-smartflo.jpg",
    alt: "Elevate your business with WhatsApp Business Platform",
    href: "/solutions/whatsapp-business-platform",
  },
  {
    id: "flexible-bandwidth",
    image: "/images/banners/slide-sdwan.jpg",
    alt: "Flexible Bandwidth to Boost Your Business Growth — Smart Internet & SD-WAN iFLX",
    href: "/solutions/smart-internet-leased-line",
  },
  {
    id: "microsoft-azure",
    image: "/images/banners/slide-cyber-security.jpg",
    alt: "Microsoft Azure & Azure AI Solutions",
    href: "/solutions/azure-ai",
  },
  {
    id: "google-workspace",
    image: "/images/banners/slide-cloud-telephony.jpg",
    alt: "Google Workspace — Building the future of work",
    href: "/solutions/google-workspace",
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
    }, 5000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, nextSlide]);

  return (
    <section
      className="relative bg-white overflow-hidden border-b border-border"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Fit-to-Screen 1920x600 Banner Slider (Exact 16:5 Aspect Ratio, Zero Overlay) */}
      <div className="relative w-full aspect-[16/5] bg-slate-100 overflow-hidden">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <Link
              key={slide.id}
              href={slide.href}
              aria-label={slide.alt}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive
                  ? "opacity-100 z-10 pointer-events-auto"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-contain object-center"
              />
            </Link>
          );
        })}

        {/* Carousel Navigation Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous Slide"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-2 rounded-full bg-black/35 hover:bg-black/65 text-white backdrop-blur-sm border border-white/25 transition-all focus:outline-none focus:ring-2 focus:ring-brand-blue flex items-center justify-center shadow-md"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next Slide"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-2 rounded-full bg-black/35 hover:bg-black/65 text-white backdrop-blur-sm border border-white/25 transition-all focus:outline-none focus:ring-2 focus:ring-brand-blue flex items-center justify-center shadow-md"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Bottom Slide Indicators */}
        <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {SLIDES.map((slide, idx) => {
            const isCurrent = idx === currentSlide;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Jump to slide ${idx + 1}: ${slide.alt}`}
                className={`transition-all duration-300 rounded-full ${
                  isCurrent
                    ? "w-7 sm:w-8 h-2 bg-brand-blue shadow-sm ring-1 ring-white/70"
                    : "w-2 h-2 bg-slate-400/70 hover:bg-white"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
