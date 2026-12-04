"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

interface SlideData {
  id: string;
  image: string;
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
}

const SLIDES: SlideData[] = [
  {
    id: "smart-internet",
    image: "/images/banners/slide-smart-internet.jpg",
    badge: "Data Services",
    title: "Smart Internet",
    titleHighlight: "Leased Line",
    subtitle:
      "Dedicated 1:1 symmetric fiber internet with built-in security and 99.5% uptime SLA.",
    features: [
      "1:1 Symmetric Bandwidth",
      "99.5%+ Committed Uptime SLA",
      "Built-in DNS & DDoS Security",
      "Direct Tata Teleservices Billing",
    ],
    ctaText: "Check Feasibility",
    ctaHref: "/solutions/smart-internet-leased-line",
  },
  {
    id: "smartflo",
    image: "/images/banners/slide-smartflo.jpg",
    badge: "Cloud & SaaS",
    title: "Smartflo",
    titleHighlight: "Cloud Communication Suite",
    subtitle:
      "Flexible cloud communication suite with intelligent call routing, IVR, and CRM integration.",
    features: [
      "Zero Hardware / CAPEX",
      "Intelligent Call Routing & IVR",
      "CRM Integration Ready",
      "Real-Time Call Analytics",
    ],
    ctaText: "Explore Smartflo",
    ctaHref: "/solutions/smartflo-cloud-telephony",
  },
  {
    id: "sip-trunk",
    image: "/images/banners/slide-cloud-telephony.jpg",
    badge: "Voice & Marketing Solutions",
    title: "SIP Trunk &",
    titleHighlight: "Toll Free Services",
    subtitle:
      "Scalable enterprise voice channels, 1800 toll-free access, and WhatsApp Business Platform.",
    features: [
      "Scalable SIP Trunk Channels",
      "Pan-India 1800 Toll Free Services",
      "WhatsApp Business Platform",
      "SMS Solutions (DLT Compliant)",
    ],
    ctaText: "Explore SIP Trunk",
    ctaHref: "/solutions/sip-trunk",
  },
  {
    id: "smartflo-ai",
    image: "/images/banners/slide-smartflo.jpg",
    badge: "AI & Automation",
    title: "Smartflo AI &",
    titleHighlight: "Azure AI Solutions",
    subtitle:
      "24/7 omnichannel AI voicebots, chatbots, and Microsoft Azure AI analytics for smarter operations.",
    features: [
      "24/7 AI Voicebots & Chatbots",
      "Real-Time Call Transcription",
      "Azure AI & Document Intelligence",
      "Seamless Live Agent Handoff",
    ],
    ctaText: "Explore Smartflo AI",
    ctaHref: "/solutions/smartflo-ai",
  },
  {
    id: "sdwan",
    image: "/images/banners/slide-sdwan.jpg",
    badge: "Data Services",
    title: "SD-WAN iFLX &",
    titleHighlight: "Smart VPN-MPLS",
    subtitle:
      "Connect multi-branch offices and cloud workloads with automated failover and centralized visibility.",
    features: [
      "Centralized Cloud Management",
      "Sub-Second Link Failover",
      "Zero-Touch Branch Deployment",
      "Application-Aware Routing",
    ],
    ctaText: "Explore SD-WAN iFLX",
    ctaHref: "/solutions/managed-sd-wan",
  },
  {
    id: "cyber-security",
    image: "/images/banners/slide-cyber-security.jpg",
    badge: "Cybersecurity",
    title: "Smart DDoS &",
    titleHighlight: "Cybersecurity Solutions",
    subtitle:
      "Protect enterprise networks, email, and endpoints against volumetric DDoS and modern cyber threats.",
    features: [
      "Smart DDoS Prevention",
      "Email & Endpoint Security",
      "Managed Security Services",
      "24x7 SOC Monitoring",
    ],
    ctaText: "Explore Cybersecurity",
    ctaHref: "/solutions/ddos-mitigation",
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
      className="relative bg-navy-dark overflow-hidden text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Slides Container */}
      <div className="relative min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] flex items-center">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive
                  ? "opacity-100 z-10 pointer-events-auto"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
                style={{
                  transform: isActive ? "scale(1.03)" : "scale(1)",
                  transition: "transform 6s ease-out",
                }}
              />

              {/* Multi-layered High-Contrast Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/80 to-navy-dark/45" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-transparent to-navy-dark/55" />
            </div>
          );
        })}

        {/* Hero Slide Content */}
        <div className="relative z-20 max-w-content mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-16 w-full">
          <div className="max-w-2xl space-y-5">
            {/* Dynamic Slide Badge */}
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/30">
                <Sparkles className="w-3.5 h-3.5" />
                {active.badge}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.02em] text-white leading-[1.15]">
              {active.title}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-sky-200 to-white block sm:inline">
                {active.titleHighlight}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg font-normal text-slate-200 leading-relaxed max-w-xl">
              {active.subtitle}
            </p>

            {/* Feature Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm font-normal text-slate-200">
              {active.features.map((feature, fIdx) => (
                <div key={fIdx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <Button
                href={active.ctaHref}
                size="lg"
                variant="cyan"
                className="gap-2 text-navy font-medium shadow-lg shadow-sky-500/20"
              >
                <span>{active.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                href="/solutions"
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20 font-medium"
              >
                View All Solutions
              </Button>
            </div>
          </div>
        </div>

        {/* Carousel Navigation Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous Slide"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm border border-white/20 transition-all focus:outline-none focus:ring-2 focus:ring-sky-400 hidden sm:flex items-center justify-center shadow-lg hover:scale-105"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next Slide"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm border border-white/20 transition-all focus:outline-none focus:ring-2 focus:ring-sky-400 hidden sm:flex items-center justify-center shadow-lg hover:scale-105"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Bottom Slide Indicators */}
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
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
                    ? "w-8 sm:w-10 h-2.5 bg-brand-cyan shadow-md shadow-sky-500/50"
                    : "w-2.5 h-2.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
