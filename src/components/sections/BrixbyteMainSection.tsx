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
          {/* Left 8 Columns: "What's New" Feed */}
          <div className="lg:col-span-8 space-y-10">
            <div className="border-b border-slate-200 pb-3">
              <h1 className="text-2xl sm:text-[28px] font-medium text-[#e77331]">
                What&apos;s New
              </h1>
            </div>

            {/* Block 1: Image Left + Content Right */}
            <article className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start pb-8 border-b border-slate-100">
              <div className="md:col-span-4">
                <Link href="/solutions/ddos-mitigation" className="block overflow-hidden rounded-lg border border-slate-200 shadow-subtle">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/whatsnew/cyber-threats.jpg"
                    alt="Eradicate cyber threats effortlessly with our digital tools that prioritize security."
                    className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-300"
                  />
                </Link>
              </div>
              <div className="md:col-span-8 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-xl sm:text-[22px] font-medium text-[#e77331] leading-snug">
                    <Link href="/solutions/ddos-mitigation" className="hover:underline">
                      Eradicate cyber threats effortlessly with our digital tools that prioritize security.
                    </Link>
                  </h2>
                  <span className="text-xs text-slate-500 shrink-0">26 Jun, 2023</span>
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Best Web Security Solution In India for Business. Many corporate employees are now using cloud-based apps and accessing the internet off the corporate network. It&apos;s true that the dynamic security landscape is increasing in complexity as well as severity.
                </p>
                <p className="text-xs text-[#0583C7]">
                  #MakeBigHappen #TimeToDoBig #Business #CyberSecurity #Technology #SmartDigitalSolutions #Tata
                </p>
                <div className="pt-1">
                  <Link
                    href="/solutions/ddos-mitigation"
                    className="inline-block px-8 py-1.5 rounded-[5px] border border-[#e77331] text-[#e77331] hover:bg-[#e77331] hover:text-white text-sm font-medium transition-colors"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            </article>

            {/* Block 2: Content Left + Image Right */}
            <article className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start pb-8 border-b border-slate-100">
              <div className="md:col-span-4 md:order-2">
                <Link href="/solutions/whatsapp-business-platform" className="block overflow-hidden rounded-lg border border-slate-200 shadow-subtle">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/whatsnew/whatsapp-suite.jpg"
                    alt="Business communication that's a step ahead."
                    className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-300"
                  />
                </Link>
              </div>
              <div className="md:col-span-8 md:order-1 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-xl sm:text-[22px] font-medium text-[#e77331] leading-snug">
                    <Link href="/solutions/whatsapp-business-platform" className="hover:underline">
                      Business communication that&apos;s a step ahead.
                    </Link>
                  </h2>
                  <span className="text-xs text-slate-500 shrink-0">26 Jun, 2023</span>
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Smartflo WhatsApp for Business Suite offers superior UX that engages with customers the way they want to.
                </p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Every business today dreams of an advanced digital solution which offers an integrated network to existing and potential customers, thus accelerating user engagement, boosting CX and ensuring impactful customer interactions. We transform digital experiences with technology, now offer Smartflo WhatsApp for Business Suite to accelerate customer engagement, boost CX and ensure impactful customer interactions. The solution offers a superior UX to enhance business communications, in the way customers want to engage in today&apos;s business ecosystem.
                </p>
                <p className="text-xs text-[#0583C7]">
                  #TimeToDoBig #Business #CX #Technology #Tata #omnichannel #communication
                </p>
                <div className="pt-1">
                  <Link
                    href="/solutions/whatsapp-business-platform"
                    className="inline-block px-8 py-1.5 rounded-[5px] border border-[#e77331] text-[#e77331] hover:bg-[#e77331] hover:text-white text-sm font-medium transition-colors"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            </article>

            {/* Block 3: Video Left + Content Right */}
            <article className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-4">
                <div className="overflow-hidden rounded-lg border border-slate-200 shadow-subtle bg-black aspect-video md:aspect-auto md:h-[220px]">
                  <iframe
                    src="https://www.youtube.com/embed/GJYk6CAkAk8"
                    title="Cloud Communication Reimagined"
                    className="w-full h-full"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="md:col-span-8 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-xl sm:text-[22px] font-medium text-[#e77331] leading-snug">
                    <Link href="/solutions/smartflo-cloud-telephony" className="hover:underline">
                      Cloud Communication Reimagined
                    </Link>
                  </h2>
                  <span className="text-xs text-slate-500 shrink-0">26 Jun, 2023</span>
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  As businesses rethink operating models and working environments, they are leveraging technology at the core, bringing multiple devices, platforms and channels into play. Your turn to flow forward with a multi-modal, multi-functional, flexible, scalable, and secure solution that ensures digital connectivity and productivity at all times.
                </p>
                <p className="text-xs text-[#0583C7]">
                  #TimeToDoBig #Business #Technology #SmartDigitalSolutions #Tata
                </p>
                <div className="pt-1">
                  <Link
                    href="/solutions/smartflo-cloud-telephony"
                    className="inline-block px-8 py-1.5 rounded-[5px] border border-[#e77331] text-[#e77331] hover:bg-[#e77331] hover:text-white text-sm font-medium transition-colors"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* Right 4 Columns: "REQUEST A CALL BACK" Form */}
          <div className="lg:col-span-4">
            <div className="rounded-lg overflow-hidden border border-slate-200 shadow-card bg-[#0583C7] text-white">
              <div className="px-6 pt-6 pb-4 border-b border-white/20">
                <h3 className="text-xl font-medium text-white tracking-wide">
                  REQUEST A CALL BACK
                </h3>
                <p className="text-xs text-sky-100 mt-1">
                  Share your details and we will call you back.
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
