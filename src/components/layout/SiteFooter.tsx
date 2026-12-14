import React from "react";
import Link from "next/link";

export const SiteFooter: React.FC = () => {
  return (
    <footer className="bg-[#181819] text-slate-300 py-8 border-t border-slate-800 mt-auto">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2.5 text-xs sm:text-sm">
        <p className="text-slate-200">
          Copyright &copy; {new Date().getFullYear()} All Rights Reserved. -{" "}
          <span className="text-brand-cyan">Vsanco Technologies</span> (Authorised Partner of TATA Tele Business Services)
        </p>
        <p className="text-xs text-slate-400">
          Room No. 501, 5th Floor, Tower C, Block C, Green Boulevard, B-9/A, Sector 62, Noida, UP 201301 &bull; Call &amp; WhatsApp:{" "}
          <a href="tel:9250592505" className="text-slate-300 hover:text-white underline">
            +91 92505 92505
          </a>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300 pt-1">
          <Link href="/privacy-policy" className="underline hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <span className="text-slate-600">|</span>
          <Link href="/partner-disclaimer" className="underline hover:text-white transition-colors">
            Partner Disclaimer
          </Link>
          <span className="text-slate-600">|</span>
          <Link href="/terms" className="underline hover:text-white transition-colors">
            Terms of Use
          </Link>
          <span className="text-slate-600">|</span>
          <Link href="/contact" className="underline hover:text-white transition-colors">
            Contact Us
          </Link>
        </div>
      </div>
    </footer>
  );
};
