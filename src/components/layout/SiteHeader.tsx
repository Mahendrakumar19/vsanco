"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  ArrowRight,
  Cloud,
  Network,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SOLUTION_CATEGORIES } from "@/content/solutions";
import { VsancoLogo, TataTeleLogo } from "@/components/ui/Logos";

export const SiteHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const currentPath = pathname || "";
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSolutionsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSolutionsOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinkClass = (active: boolean) =>
    `px-3.5 py-2.5 rounded-md transition-colors text-[13px] font-medium whitespace-nowrap ${
      active
        ? "bg-white/20 text-white"
        : "text-white/90 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Main Header: Clean White Logo Row + Sleek Blue Navigation Bar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-200 bg-white ${
          scrolled ? "shadow-card" : "border-b border-border/60"
        }`}
      >
        {/* Top White Logo Row: Vsanco Left, TTBS Top-Right */}
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center shrink-0">
            <Link href="/" aria-label="Vsanco Technologies Home">
              <VsancoLogo variant="dark" />
            </Link>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            {/* Official TATA Tele Business Services Logo - Top Right (Single Placement) */}
            <div className="flex items-center shrink-0">
              <div className="flex flex-col items-end">
                <span className="hidden sm:block text-[9px] font-medium uppercase tracking-wider text-slate-400 leading-tight mb-0.5">
                  Authorised Partner of
                </span>
                <TataTeleLogo variant="color" size="sm" />
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2 lg:hidden">
              <Button
                href="/request-a-quote"
                size="sm"
                variant="primary"
                className="px-3 py-1.5 text-xs"
              >
                Quote
              </Button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-ink hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Sleek Enterprise Blue Navigation Bar */}
        <div className="hidden lg:block bg-gradient-to-r from-[#0583C7] to-[#1769AA] text-white">
          <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-4">
            <nav className="flex items-center gap-1">
              <Link href="/" className={navLinkClass(currentPath === "/")}>
                Home
              </Link>

              <Link href="/about" className={navLinkClass(currentPath === "/about")}>
                About Us
              </Link>

              {/* Digital Solutions Mega-Menu */}
              <div
                className="relative"
                ref={dropdownRef}
                onMouseLeave={() => setSolutionsOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setSolutionsOpen(!solutionsOpen)}
                  onMouseEnter={() => setSolutionsOpen(true)}
                  className={`flex items-center gap-1 ${navLinkClass(
                    currentPath.startsWith("/solutions")
                  )}`}
                  aria-expanded={solutionsOpen}
                >
                  <span>Digital Solutions</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      solutionsOpen ? "rotate-180 text-white" : "text-white/80"
                    }`}
                  />
                </button>

                {solutionsOpen && (
                  <div className="absolute left-0 top-full pt-1.5 w-[900px] z-50">
                    <div className="bg-white text-ink rounded-xl shadow-elevated border border-border p-6 animate-in fade-in slide-in-from-top-1 duration-150">
                      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                        <div>
                          <div className="text-sm font-medium text-ink">
                            Tata Tele Business Services — Digital Solutions
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Explore certified connectivity, voice, AI, cloud, and cybersecurity products
                          </p>
                        </div>
                        <Link
                          href="/solutions"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#0583C7] hover:underline"
                        >
                          <span>View All Solutions</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-4 gap-6">
                        {/* Column 1: Cloud, SaaS & AI */}
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-medium text-[#e77331] uppercase tracking-wider mb-3">
                            <Cloud className="w-3.5 h-3.5" />
                            <span>Cloud, SaaS &amp; AI</span>
                          </div>
                          <ul className="space-y-2 text-xs text-slate-600">
                            <li>
                              <Link href="/solutions/smartflo-cloud-telephony" className="hover:text-[#0583C7] transition-colors">
                                Smartflo
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/smartflo-ai" className="hover:text-[#0583C7] transition-colors">
                                Smartflo AI
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/azure-ai" className="hover:text-[#0583C7] transition-colors">
                                Azure AI
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/whatsapp-business-platform" className="hover:text-[#0583C7] transition-colors">
                                WhatsApp Business Platform
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/microsoft-365" className="hover:text-[#0583C7] transition-colors">
                                Microsoft 365
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/google-workspace" className="hover:text-[#0583C7] transition-colors">
                                Google Workspace
                              </Link>
                            </li>
                          </ul>
                        </div>

                        {/* Column 2: Data Services */}
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-medium text-[#e77331] uppercase tracking-wider mb-3">
                            <Network className="w-3.5 h-3.5" />
                            <span>Data Services</span>
                          </div>
                          <ul className="space-y-2 text-xs text-slate-600">
                            <li>
                              <Link href="/solutions/smart-internet-leased-line" className="hover:text-[#0583C7] transition-colors">
                                Smart Internet
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/sd-wan-iflx" className="hover:text-[#0583C7] transition-colors hidden" />
                              <Link href="/solutions/managed-sd-wan" className="hover:text-[#0583C7] transition-colors">
                                SD-WAN iFLX
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/mpls-vpn" className="hover:text-[#0583C7] transition-colors">
                                Smart VPN-MPLS
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/managed-wi-fi" className="hover:text-[#0583C7] transition-colors">
                                Managed Wi-Fi
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/connectivity" className="hover:text-[#0583C7] transition-colors">
                                Leased Line-P2P &amp; Broadband
                              </Link>
                            </li>
                          </ul>
                        </div>

                        {/* Column 3: Voice & Marketing */}
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-medium text-[#e77331] uppercase tracking-wider mb-3">
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>Voice &amp; Marketing</span>
                          </div>
                          <ul className="space-y-2 text-xs text-slate-600">
                            <li>
                              <Link href="/solutions/sip-trunk" className="hover:text-[#0583C7] transition-colors">
                                SIP Trunk
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/business-communications" className="hover:text-[#0583C7] transition-colors">
                                Toll Free Services
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/smart-sms" className="hover:text-[#0583C7] transition-colors">
                                SMS Solutions
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/business-communications" className="hover:text-[#0583C7] transition-colors">
                                PRI, Centrex &amp; Hosted IVR
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/collaboration-productivity" className="hover:text-[#0583C7] transition-colors">
                                Collaboration &amp; Zoom
                              </Link>
                            </li>
                          </ul>
                        </div>

                        {/* Column 4: Cybersecurity & Backup */}
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-medium text-[#e77331] uppercase tracking-wider mb-3">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>Cyber Security</span>
                          </div>
                          <ul className="space-y-2 text-xs text-slate-600">
                            <li>
                              <Link href="/solutions/ddos-mitigation" className="hover:text-[#0583C7] transition-colors">
                                Smart DDoS
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/cybersecurity" className="hover:text-[#0583C7] transition-colors">
                                Web &amp; Email Security
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/cybersecurity" className="hover:text-[#0583C7] transition-colors">
                                Virtual Firewall &amp; Endpoint
                              </Link>
                            </li>
                            <li>
                              <Link href="/solutions/cloud-backup-dr" className="hover:text-[#0583C7] transition-colors">
                                Backup &amp; Archival (Vaultastic)
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/industries"
                className={navLinkClass(currentPath.startsWith("/industries"))}
              >
                Industries
              </Link>

              <Link
                href="/resources"
                className={navLinkClass(currentPath.startsWith("/resources"))}
              >
                Resources
              </Link>

              <Link href="/faqs" className={navLinkClass(currentPath === "/faqs")}>
                FAQs
              </Link>

              <Link
                href="/contact"
                className={navLinkClass(currentPath === "/contact")}
              >
                Contact Us
              </Link>
            </nav>

            <div className="flex items-center gap-4 shrink-0">
              <a
                href="tel:9250592505"
                className="hidden xl:inline-flex items-center gap-1.5 text-xs text-white/95 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-sky-200" />
                <span>+91 92505 92505</span>
              </a>
              <Link
                href="/request-a-quote"
                className="px-4 py-1.5 rounded-md bg-[#e77331] hover:bg-[#d56322] text-white text-xs font-medium shadow-sm transition-colors"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Accordion Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-white px-4 pt-3 pb-6 space-y-3 animate-in fade-in duration-150">
            <div className="space-y-1">
              <Link
                href="/"
                className="block px-3 py-2 rounded-lg font-medium text-ink hover:bg-surface-muted"
              >
                Home
              </Link>

              <div className="py-2">
                <div className="px-3 text-xs font-medium uppercase text-slate-400 tracking-wider mb-2">
                  Digital Solutions
                </div>
                <div className="space-y-1 pl-2">
                  {SOLUTION_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/solutions/${cat.slug}`}
                      className="block px-3 py-1.5 text-sm text-ink hover:text-brand-blue font-medium rounded-lg hover:bg-surface-muted"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <Link
                    href="/solutions"
                    className="block px-3 py-1.5 text-sm font-normal text-brand-blue"
                  >
                    All Solutions Overview →
                  </Link>
                </div>
              </div>

              <Link
                href="/industries"
                className="block px-3 py-2 rounded-lg font-medium text-ink hover:bg-surface-muted"
              >
                Industries
              </Link>
              <Link
                href="/resources"
                className="block px-3 py-2 rounded-lg font-medium text-ink hover:bg-surface-muted"
              >
                Resources
              </Link>
              <Link
                href="/faqs"
                className="block px-3 py-2 rounded-lg font-medium text-ink hover:bg-surface-muted"
              >
                FAQs
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 rounded-lg font-medium text-ink hover:bg-surface-muted"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="block px-3 py-2 rounded-lg font-medium text-ink hover:bg-surface-muted"
              >
                Contact Us
              </Link>
            </div>

            <div className="pt-3 border-t border-border space-y-2">
              <a
                href="tel:9250592505"
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-border text-sm text-ink hover:bg-surface-muted"
              >
                <Phone className="w-4 h-4 text-brand-blue" />
                <span>Call +91 92505 92505</span>
              </a>
              <Button href="/request-a-quote" className="w-full" size="md">
                Request a Formal Quotation
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
