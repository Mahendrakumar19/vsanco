import React from "react";
import Link from "next/link";
import { Phone, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ClosingCTAProps {
  headline?: string;
  subheadline?: string;
  preselectedSolution?: string;
}

export const ClosingCTA: React.FC<ClosingCTAProps> = ({
  headline = "Ready to upgrade your enterprise connectivity?",
  subheadline = "Speak with our certified solutions consultants to verify physical site feasibility, bandwidth availability, and receive a formal commercial proposal.",
  preselectedSolution,
}) => {
  const quoteUrl = preselectedSolution
    ? `/request-a-quote?solution=${encodeURIComponent(preselectedSolution)}`
    : "/request-a-quote";

  return (
    <section className="bg-gradient-to-r from-[#0583C7] to-[#1769AA] py-14 sm:py-18 text-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-normal mb-4 border border-white/25">
          <ShieldCheck className="w-4 h-4 text-orange-200" />
          <span>Free Site Feasibility • Authorised TTBS Partner</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-medium tracking-tight max-w-2xl mx-auto">
          {headline}
        </h2>

        <p className="text-sm sm:text-base text-sky-50/90 max-w-xl mx-auto mt-3 leading-relaxed">
          {subheadline}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Link
            href={quoteUrl}
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#e77331] hover:bg-[#d56322] text-white text-sm font-medium shadow-md transition-all w-full sm:w-auto"
          >
            <span>Request a Custom Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="tel:9250592505"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-normal border border-white/35 text-white hover:bg-white/15 transition-colors w-full sm:w-auto"
          >
            <Phone className="w-4 h-4 text-white" />
            <span>Call +91 92505 92505</span>
          </a>
        </div>

        <p className="text-xs text-sky-100/80 mt-6">
          Direct billing &amp; contracts with Tata Teleservices Limited • Guaranteed Carrier SLAs
        </p>
      </div>
    </section>
  );
};
