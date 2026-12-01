"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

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
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    solution: "Smart Internet",
    city: "Noida / NCR",
  });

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

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          phone: formData.phone,
          businessEmail: formData.email,
          companyName: "Enterprise Lead (Hero Banner)",
          solutionOfInterest: formData.solution,
          locationCity: formData.city,
          message: `Hero quick callback requested for ${formData.solution} in ${formData.city}`,
        }),
      });

      if (!res.ok) {
        throw new Error("Unable to submit request. Please try again.");
      }

      setFormSubmitted(true);
    } catch (err: unknown) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call / WhatsApp +91 92505 92505."
      );
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <section
      className="relative bg-white overflow-hidden border-b border-border"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Fit-to-Screen 1920x600 Banner Slider (Exact 16:5 Aspect Ratio, Zero Cropping) */}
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
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-2 rounded-full bg-black/35 hover:bg-black/65 text-white backdrop-blur-sm border border-white/25 transition-all focus:outline-none focus:ring-2 focus:ring-brand-blue flex lg:hidden items-center justify-center shadow-md"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Bottom Slide Indicators */}
        <div className="absolute bottom-2 sm:bottom-4 left-1/2 lg:left-1/3 -translate-x-1/2 z-20 flex items-center gap-2">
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

      {/* Compact Right-Aligned Callback Form on Desktop (Clean Card Below on Mobile/Tablet) */}
      <div className="lg:absolute lg:inset-0 lg:pointer-events-none lg:z-20">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-end py-5 lg:py-0">
          <div className="w-full lg:w-[360px] xl:w-[380px] pointer-events-auto bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-elevated border border-slate-200/90 text-ink">
            <div className="border-b border-slate-200 pb-2.5 mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-base font-medium text-ink leading-tight">
                  Request a Call Back
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Verify local TTBS fiber coverage &amp; pricing
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </span>
            </div>

            {formSubmitted ? (
              <div className="py-4 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="font-medium text-sm text-ink">Thank You!</h3>
                <p className="text-xs text-slate-600 max-w-xs mx-auto">
                  Our TTBS specialist will reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="text-xs font-medium text-brand-blue hover:underline pt-1 block mx-auto"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-2">
                {formError && (
                  <div className="p-2 rounded-lg bg-red-50 text-red-700 text-xs border border-red-200">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    aria-label="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full Name *"
                    className="w-full px-3 py-1.5 rounded-lg text-xs border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-slate-800 placeholder:text-slate-400"
                  />
                  <input
                    type="tel"
                    required
                    aria-label="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Phone Number *"
                    className="w-full px-3 py-1.5 rounded-lg text-xs border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-slate-800 placeholder:text-slate-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="email"
                    required
                    aria-label="Work Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Work Email *"
                    className="w-full px-3 py-1.5 rounded-lg text-xs border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-slate-800 placeholder:text-slate-400"
                  />
                  <input
                    type="text"
                    aria-label="Location / City"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="City (e.g. Noida)"
                    className="w-full px-3 py-1.5 rounded-lg text-xs border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-slate-800 placeholder:text-slate-400"
                  />
                </div>

                <select
                  aria-label="Solution Required"
                  value={formData.solution}
                  onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg text-xs border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-slate-800"
                >
                  <option value="Smart Internet">Smart Internet</option>
                  <option value="Smartflo">Smartflo</option>
                  <option value="SIP Trunk">SIP Trunk</option>
                  <option value="Smartflo AI">Smartflo AI</option>
                  <option value="Azure AI">Azure AI</option>
                  <option value="SD-WAN iFLX">SD-WAN iFLX</option>
                  <option value="Smart VPN-MPLS">Smart VPN-MPLS</option>
                  <option value="Toll Free Services">Toll Free Services</option>
                  <option value="Smart DDoS">Smart DDoS</option>
                  <option value="WhatsApp Business Platform">WhatsApp Business Platform</option>
                  <option value="Microsoft 365">Microsoft 365</option>
                  <option value="Google Workspace">Google Workspace</option>
                </select>

                <Button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full justify-center bg-brand-blue hover:bg-brand-hover text-white font-medium py-2 rounded-lg shadow-sm transition-all gap-2 text-xs"
                >
                  {formSubmitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Request Call Back Now</span>
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
