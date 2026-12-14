"use client";

import React, { useState, useEffect } from "react";
import { PhoneCall, X, ArrowRight, CheckCircle2 } from "lucide-react";

const CATEGORY_SERVICES: Record<string, string[]> = {
  ALL: [
    "Smart Internet",
    "Smartflo",
    "SIP Trunk",
    "Smartflo AI",
    "Azure AI",
    "SD-WAN iFLX",
    "Smart VPN-MPLS",
    "Toll Free Services",
    "WhatsApp Business Platform",
    "SMS Solutions",
    "Microsoft 365",
    "Google Workspace",
    "Smart DDoS",
    "Managed Wi-Fi",
  ],
  "Data Services": [
    "Smart Internet",
    "SD-WAN iFLX",
    "Smart VPN-MPLS",
    "Managed Wi-Fi",
  ],
  "Voice & Cloud Communications": [
    "Smartflo",
    "SIP Trunk",
    "Smartflo AI",
    "Toll Free Services",
  ],
  "AI & Cloud Solutions": [
    "Smartflo AI",
    "Azure AI",
    "Microsoft 365",
    "Google Workspace",
    "Backup & Archival Solution (Vaultastic)",
  ],
  "Marketing & Messaging": [
    "WhatsApp Business Platform",
    "SMS Solutions",
    "Toll Free Services",
  ],
  Cybersecurity: ["Smart DDoS"],
};

const STATES = [
  "Delhi NCR",
  "Uttar Pradesh",
  "Maharashtra",
  "Karnataka",
  "Tamil Nadu",
  "Haryana",
  "Gujarat",
  "Telangana",
  "West Bengal",
  "Rajasthan",
  "Punjab",
  "Other / Pan-India",
];

export const TalkToUsWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    state: "",
    city: "",
    email: "",
    phone: "",
    category: "ALL",
    service: "ALL",
    turnover: "",
    employeeCount: "",
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const availableServices =
    CATEGORY_SERVICES[formData.category] || CATEGORY_SERVICES.ALL;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setError("Please accept the communication consent to proceed.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const selectedSolution =
        formData.service === "ALL"
          ? formData.category === "ALL"
            ? "General TTBS Consultation"
            : formData.category
          : formData.service;

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          companyName: formData.organization || "Enterprise Inquiry",
          businessEmail: formData.email,
          phone: formData.phone,
          locationCity: [formData.city, formData.state].filter(Boolean).join(", ") || "Noida",
          solutionOfInterest: selectedSolution,
          employeeCount: formData.employeeCount || undefined,
          message: `Talk to Us Popup | Category: ${formData.category} | Service: ${formData.service} | Turnover: ${formData.turnover || "N/A"} | Employees: ${formData.employeeCount || "N/A"}`,
        }),
      });

      if (!res.ok) {
        throw new Error("Unable to submit request. Please try again.");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call or WhatsApp +91 92505 92505."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setError("");
    setFormData({
      name: "",
      organization: "",
      state: "",
      city: "",
      email: "",
      phone: "",
      category: "ALL",
      service: "ALL",
      turnover: "",
      employeeCount: "",
    });
  };

  return (
    <>
      {/* Sticky Right-Edge Vertical "Talk to Us" Tab (Positioned lower to avoid hero slider arrows) */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Talk to Us"
        className="fixed right-0 bottom-24 z-40 flex flex-col items-center justify-center gap-2 py-4 px-2.5 sm:px-3 rounded-l-xl bg-gradient-to-b from-[#F47B20] to-[#E55B13] hover:from-[#e86d12] hover:to-[#d44e0a] text-white shadow-elevated border border-r-0 border-white/25 transition-all duration-200 hover:pr-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
      >
        <span
          className="text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Talk to Us
        </span>
        <PhoneCall className="w-4 h-4 shrink-0" />
      </button>

      {/* Modal Popup */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/65 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="talk-to-us-title"
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 p-2 rounded-lg text-slate-500 hover:text-ink hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-medium text-ink">
                  Thank You! Our Team Will Call You Back Shortly.
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Your enquiry has been received by Vsanco Technologies (Authorised Partner of TTBS). For immediate assistance, call or WhatsApp{" "}
                  <a href="tel:9250592505" className="text-brand-blue hover:underline">
                    +91 92505 92505
                  </a>
                  .
                </p>
                <div className="pt-2 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-brand-blue border border-brand-blue/30 hover:bg-blue-50 transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="px-5 py-2 rounded-lg text-sm font-medium bg-navy text-white hover:bg-navy-dark transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2
                    id="talk-to-us-title"
                    className="text-base sm:text-lg font-medium text-ink pr-8"
                  >
                    Please Fill in Your Details and We&apos;ll Call You Back!
                  </h2>
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                    {error}
                  </div>
                )}

                {/* 3-Column Form Grid matching reference layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {/* Name */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-normal text-slate-700">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter Full Name"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-ink placeholder:text-slate-400"
                    />
                  </div>

                  {/* Organization */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-normal text-slate-700">
                      Organization
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.organization}
                      onChange={(e) =>
                        setFormData({ ...formData, organization: e.target.value })
                      }
                      placeholder="Enter Company Name"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-ink placeholder:text-slate-400"
                    />
                  </div>

                  {/* State / Circle */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-normal text-slate-700">
                      State / Circle
                    </label>
                    <select
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-ink"
                    >
                      <option value="">Select</option>
                      {STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* City */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-normal text-slate-700">
                      City
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Enter City (e.g. Noida)"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-ink placeholder:text-slate-400"
                    />
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-normal text-slate-700">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter Email"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-ink placeholder:text-slate-400"
                    />
                  </div>

                  {/* Mobile Number */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-normal text-slate-700">
                      Mobile Number (required)
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-ink placeholder:text-slate-400"
                    />
                  </div>

                  {/* Select Category */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-normal text-slate-700">
                      Select Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          category: e.target.value,
                          service: "ALL",
                        })
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-ink"
                    >
                      {Object.keys(CATEGORY_SERVICES).map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Select Services */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-normal text-slate-700">
                      Select Services
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-ink"
                    >
                      <option value="ALL">ALL</option>
                      {availableServices.map((srv) => (
                        <option key={srv} value={srv}>
                          {srv}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Company Turnover */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-normal text-slate-700">
                      Company Turnover
                    </label>
                    <select
                      value={formData.turnover}
                      onChange={(e) => setFormData({ ...formData, turnover: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-ink"
                    >
                      <option value="">Select</option>
                      <option value="Under 5 Cr">Under ₹5 Cr</option>
                      <option value="5 - 25 Cr">₹5 Cr – ₹25 Cr</option>
                      <option value="25 - 100 Cr">₹25 Cr – ₹100 Cr</option>
                      <option value="100 - 500 Cr">₹100 Cr – ₹500 Cr</option>
                      <option value="500+ Cr">₹500+ Cr</option>
                    </select>
                  </div>

                  {/* Employee Count */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-normal text-slate-700">
                      Employee Count
                    </label>
                    <select
                      value={formData.employeeCount}
                      onChange={(e) =>
                        setFormData({ ...formData, employeeCount: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white text-ink"
                    >
                      <option value="">Select</option>
                      <option value="1 - 25">1 – 25</option>
                      <option value="26 - 100">26 – 100</option>
                      <option value="101 - 500">101 – 500</option>
                      <option value="501 - 1000">501 – 1000</option>
                      <option value="1000+">1000+</option>
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-gradient-to-r from-[#F47B20] to-[#E55B13] hover:from-[#e86d12] hover:to-[#d44e0a] text-white text-sm font-medium shadow-sm transition-all disabled:opacity-60"
                  >
                    <span>{submitting ? "Submitting..." : "Request Call Back"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Consent Checkbox */}
                <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-brand-blue focus:ring-brand-blue"
                  />
                  <span>
                    I consent to receive communications from Vsanco Technologies (Authorised Partner of TTBS) regarding my enquiry, and understand that I can opt out at any time.
                  </span>
                </label>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
