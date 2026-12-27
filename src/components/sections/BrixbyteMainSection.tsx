"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  Building2,
  Pencil,
  CheckCircle2,
  Send,
} from "lucide-react";

export const BrixbyteMainSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    comments: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          businessEmail: formData.email,
          phone: formData.phone,
          companyName: formData.company || "Enterprise Inquiry",
          solutionOfInterest: "General TTBS Consultation",
          locationCity: "Noida",
          message: formData.comments || "Callback requested from homepage form",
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

  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 8 Columns: Official TTBS Featured Solutions */}
          <div className="lg:col-span-8 space-y-10">
            <div className="border-b border-slate-200 pb-3">
              <h1 className="text-2xl sm:text-[28px] font-medium text-[#e77331]">
                Empowering Businesses with Solutions Crafted for Success
              </h1>
            </div>

            {/* Block 1: Smart Internet Leased Line (Official TTBS Content) */}
            <article className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start pb-8 border-b border-slate-100">
              <div className="md:col-span-5">
                <Link
                  href="/solutions/smart-internet-leased-line"
                  className="block overflow-hidden rounded-xl border border-slate-200 shadow-subtle aspect-[16/10] bg-slate-900"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/ttbs/banner-smart-internet.png"
                    alt="Smart Internet Leased Line: Smarter, Safer Connectivity"
                    className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-300"
                  />
                </Link>
              </div>
              <div className="md:col-span-7 space-y-3">
                <h2 className="text-xl sm:text-[22px] font-medium text-[#e77331] leading-snug">
                  <Link href="/solutions/smart-internet-leased-line" className="hover:underline">
                    Smart Internet Leased Line: Smarter, Safer Connectivity
                  </Link>
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Get dedicated Internet Leased Line with built-in DNS security, centralised control, and full network visibility for multi-location businesses. You get enterprise-grade Internet Leased Line with DNS-based security, proactive monitoring, and CXO-level dashboards in a single managed service.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <Link
                    href="/solutions/smart-internet-leased-line"
                    className="inline-block px-7 py-1.5 rounded-[5px] border border-[#e77331] text-[#e77331] hover:bg-[#e77331] hover:text-white text-sm font-medium transition-colors"
                  >
                    Read More
                  </Link>
                  <a
                    href="https://www.tatatelebusiness.com/data-services/smart-internet/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#0583C7] hover:underline"
                  >
                    Official TTBS Page &rarr;
                  </a>
                </div>
              </div>
            </article>

            {/* Block 2: Smartflo & Smartflo AI (Official TTBS Content) */}
            <article className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start pb-8 border-b border-slate-100">
              <div className="md:col-span-5 md:order-2">
                <Link
                  href="/solutions/smartflo-cloud-telephony"
                  className="block overflow-hidden rounded-xl border border-slate-200 shadow-subtle aspect-[16/10] bg-slate-900"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/ttbs/thumb-smartflo.webp"
                    alt="Smartflo: Anytime, Anywhere Cloud Communication Suite"
                    className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-300"
                  />
                </Link>
              </div>
              <div className="md:col-span-7 md:order-1 space-y-3">
                <h2 className="text-xl sm:text-[22px] font-medium text-[#e77331] leading-snug">
                  <Link href="/solutions/smartflo-cloud-telephony" className="hover:underline">
                    Smartflo: Anytime, Anywhere Cloud Communication Suite
                  </Link>
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Seamlessly connect with your customers across multiple channels, and reimagine your operating model with our smart, flexible, secure, and reliable suite of solutions. Integrates voice, WhatsApp, email, SMS, and video with Smartflo AI for 24x7 omnichannel engagement.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <Link
                    href="/solutions/smartflo-cloud-telephony"
                    className="inline-block px-7 py-1.5 rounded-[5px] border border-[#e77331] text-[#e77331] hover:bg-[#e77331] hover:text-white text-sm font-medium transition-colors"
                  >
                    Read More
                  </Link>
                  <Link
                    href="/solutions/smartflo-ai"
                    className="text-xs text-[#0583C7] hover:underline"
                  >
                    Explore Smartflo AI &rarr;
                  </Link>
                </div>
              </div>
            </article>

            {/* Block 3: SIP Trunk (Official TTBS Content) */}
            <article className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-5">
                <Link
                  href="/solutions/sip-trunk"
                  className="block overflow-hidden rounded-xl border border-slate-200 shadow-subtle aspect-[16/10] bg-slate-900"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/ttbs/thumb-sip-trunk.webp"
                    alt="SIP Trunk: Never Miss a Call Again"
                    className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-300"
                  />
                </Link>
              </div>
              <div className="md:col-span-7 space-y-3">
                <h2 className="text-xl sm:text-[22px] font-medium text-[#e77331] leading-snug">
                  <Link href="/solutions/sip-trunk" className="hover:underline">
                    SIP Trunk: Never Miss a Call Again
                  </Link>
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  TTBS SIP Trunk ensures your business never misses a call, opportunity, or connection. Replace outdated PSTN lines with a single, intelligent IP link that supports between 20 and 1,500 simultaneous calls with SLA-backed uptime, automatic failover, and real-time monitoring.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <Link
                    href="/solutions/sip-trunk"
                    className="inline-block px-7 py-1.5 rounded-[5px] border border-[#e77331] text-[#e77331] hover:bg-[#e77331] hover:text-white text-sm font-medium transition-colors"
                  >
                    Read More
                  </Link>
                  <a
                    href="https://www.tatatelebusiness.com/voice-services/sip-trunk-services/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#0583C7] hover:underline"
                  >
                    Official TTBS Page &rarr;
                  </a>
                </div>
              </div>
            </article>
          </div>

          {/* Right 4 Columns: "REQUEST A CALL BACK" Form */}
          <div className="lg:col-span-4">
            <div className="rounded-lg overflow-hidden border border-slate-200 shadow-card bg-[#0583C7] text-white">
              <div className="px-6 pt-6 pb-4 border-b border-white/20">
                <h3 className="text-xl font-medium text-white tracking-wide">
                  Request a Call Back
                </h3>
                <p className="text-xs text-sky-100 mt-1">
                  Have one of our specialists reach out to you. Request a callback today!
                </p>
              </div>

              <div className="p-6">
                {submitted ? (
                  <div className="py-8 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-white mx-auto" />
                    <h4 className="text-lg font-medium text-white">Thank You!</h4>
                    <p className="text-xs text-sky-100">
                      Our team at Vsanco Technologies will call you back shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs underline text-white pt-2"
                    >
                      Send another request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    {error && (
                      <div className="p-2.5 rounded bg-red-500/90 text-white text-xs">
                        {error}
                      </div>
                    )}

                    <div className="flex items-center bg-white rounded overflow-hidden">
                      <span className="px-3 text-slate-400 border-r border-slate-200">
                        <User className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Name"
                        className="w-full px-3 py-2.5 text-sm text-ink focus:outline-none placeholder:text-slate-400"
                      />
                    </div>

                    <div className="flex items-center bg-white rounded overflow-hidden">
                      <span className="px-3 text-slate-400 border-r border-slate-200">
                        <Mail className="w-4 h-4" />
                      </span>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Email ID"
                        className="w-full px-3 py-2.5 text-sm text-ink focus:outline-none placeholder:text-slate-400"
                      />
                    </div>

                    <div className="flex items-center bg-white rounded overflow-hidden">
                      <span className="px-3 text-slate-400 border-r border-slate-200">
                        <Phone className="w-4 h-4" />
                      </span>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Phone No"
                        className="w-full px-3 py-2.5 text-sm text-ink focus:outline-none placeholder:text-slate-400"
                      />
                    </div>

                    <div className="flex items-center bg-white rounded overflow-hidden">
                      <span className="px-3 text-slate-400 border-r border-slate-200">
                        <Building2 className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Company Name"
                        className="w-full px-3 py-2.5 text-sm text-ink focus:outline-none placeholder:text-slate-400"
                      />
                    </div>

                    <div className="flex items-start bg-white rounded overflow-hidden">
                      <span className="px-3 pt-3 text-slate-400 border-r border-slate-200 self-stretch">
                        <Pencil className="w-4 h-4" />
                      </span>
                      <textarea
                        rows={3}
                        value={formData.comments}
                        onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                        placeholder="Message"
                        className="w-full px-3 py-2.5 text-sm text-ink focus:outline-none placeholder:text-slate-400 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-2.5 px-4 rounded bg-[#e77331] hover:bg-[#d56322] text-white text-sm font-medium transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? "Submitting..." : "Submit"}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
