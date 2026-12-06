"use client";

import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import {
  GoogleIcon,
  LinkedInIcon,
  InstagramIcon,
  WhatsAppIcon,
  GitHubIcon,
} from "@/components/ui/BrandIcons";
import { MapPin, Mail, ArrowUpRight, MessageCircle } from "lucide-react";


import { useLanguage } from "@/i18n/LanguageContext";

export function ContactView() {
  const { t } = useLanguage();
  const c = t.contactPage;
  return (
    <div className="py-12 sm:py-18 bg-white dark:bg-[#121316]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-[#4285F4] dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-1">
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{c.tag}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#202124] dark:text-[#F1F3F4] tracking-tight font-display">
            {c.title}
          </h1>
          <p className="text-sm sm:text-base text-[#5F6368] dark:text-[#9AA0A6] leading-relaxed">
            {c.subtitle}
          </p>
        </div>

        {/* 1. Direct Community Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* WhatsApp Group (Distinct Green Highlight) */}
          <a
            href={siteConfig.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border-2 border-emerald-300 dark:border-emerald-800 p-6 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#34A853] text-white flex items-center justify-center shadow-xs">
                  <WhatsAppIcon size={24} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#34A853] text-white">
                  {c.whatsapp.badge}
                </span>
              </div>
              <h3 className="font-bold text-lg text-[#202124] dark:text-[#F1F3F4] font-display">
                {c.whatsapp.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9AA0A6] mt-1 leading-relaxed">
                {c.whatsapp.text}
              </p>
            </div>
            <div className="pt-4 mt-2 flex items-center gap-1.5 text-xs font-bold text-[#137333] dark:text-emerald-400 group-hover:underline">
              <span>{c.whatsapp.cta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </a>

          {/* Official GDG Bevy Chapter */}
          <a
            href={siteConfig.socials.bevy}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-white dark:bg-[#1E1F23] border border-[#E8EAED] dark:border-[#2D2F34] p-6 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-[#E8EAED] dark:border-[#2D2F34] flex items-center justify-center">
                  <GoogleIcon size={22} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-[#4285F4] dark:bg-blue-950/40 dark:text-blue-300 border border-blue-200">
                  {c.bevy.badge}
                </span>
              </div>
              <h3 className="font-bold text-lg text-[#202124] dark:text-[#F1F3F4] font-display">
                {c.bevy.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9AA0A6] mt-1 leading-relaxed">
                {c.bevy.text}
              </p>
            </div>
            <div className="pt-4 mt-2 flex items-center gap-1.5 text-xs font-bold text-[#4285F4] group-hover:underline">
              <span>{c.bevy.cta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </a>

          {/* LinkedIn Page */}
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-white dark:bg-[#1E1F23] border border-[#E8EAED] dark:border-[#2D2F34] p-6 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-[#4285F4] flex items-center justify-center">
                  <LinkedInIcon size={22} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                  {c.linkedin.badge}
                </span>
              </div>
              <h3 className="font-bold text-lg text-[#202124] dark:text-[#F1F3F4] font-display">
                {c.linkedin.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9AA0A6] mt-1 leading-relaxed">
                {c.linkedin.text}
              </p>
            </div>
            <div className="pt-4 mt-2 flex items-center gap-1.5 text-xs font-bold text-[#4285F4] group-hover:underline">
              <span>{c.linkedin.cta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </a>

          {/* Instagram */}
          <a
            href={siteConfig.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-white dark:bg-[#1E1F23] border border-[#E8EAED] dark:border-[#2D2F34] p-6 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-950/40 text-[#EA4335] flex items-center justify-center">
                  <InstagramIcon size={22} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-50 text-[#EA4335] dark:bg-red-950/40 dark:text-red-300">
                  {c.instagram.badge}
                </span>
              </div>
              <h3 className="font-bold text-lg text-[#202124] dark:text-[#F1F3F4] font-display">
                {c.instagram.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9AA0A6] mt-1 leading-relaxed">
                {c.instagram.text}
              </p>
            </div>
            <div className="pt-4 mt-2 flex items-center gap-1.5 text-xs font-bold text-[#EA4335] group-hover:underline">
              <span>{c.instagram.cta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </a>

          {/* GitHub Organization */}
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-white dark:bg-[#1E1F23] border border-[#E8EAED] dark:border-[#2D2F34] p-6 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 flex items-center justify-center">
                  <GitHubIcon size={22} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                  {c.github.badge}
                </span>
              </div>
              <h3 className="font-bold text-lg text-[#202124] dark:text-[#F1F3F4] font-display">
                {c.github.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9AA0A6] mt-1 leading-relaxed">
                {c.github.text}
              </p>
            </div>
            <div className="pt-4 mt-2 flex items-center gap-1.5 text-xs font-bold text-[#202124] dark:text-neutral-200 group-hover:underline">
              <span>{c.github.cta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </a>

          {/* Direct Email Card with One-Click Copy */}
          <div className="rounded-2xl bg-white dark:bg-[#1E1F23] border border-[#E8EAED] dark:border-[#2D2F34] p-6 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-[#FBBC04] flex items-center justify-center">
                  <Mail className="w-6 h-6" />
                </div>
                <CopyEmailButton email={siteConfig.email} />
              </div>
              <h3 className="font-bold text-lg text-[#202124] dark:text-[#F1F3F4] font-display">
                {c.email.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9AA0A6] mt-1 leading-relaxed">
                {c.email.text}
              </p>
            </div>
            <div className="pt-4 mt-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-xs font-semibold text-[#4285F4] hover:underline break-all"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>

        {/* 2. Interactive Contact Form & Campus Location Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form (7 cols) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Campus Map & Meetup Details Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#F8F9FA] dark:bg-[#1E1F23] border border-[#E8EAED] dark:border-[#2D2F34] p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/40 text-[#EA4335] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#202124] dark:text-[#F1F3F4] font-display">
                    {c.campus.title}
                  </h3>
                  <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6] mt-0.5">
                    {siteConfig.address}
                  </p>
                </div>
              </div>

              {/* Campus Meetup Info */}
              <div className="space-y-3 text-xs sm:text-sm text-[#5F6368] dark:text-[#9AA0A6] border-t border-[#E8EAED] dark:border-[#2D2F34] pt-4">
                <p>
                  <strong className="text-[#202124] dark:text-[#F1F3F4] font-semibold block">
                    {c.campus.venuesLabel}
                  </strong>
                  {c.campus.venues}
                </p>
                <p>
                  <strong className="text-[#202124] dark:text-[#F1F3F4] font-semibold block">
                    {c.campus.socialLabel}
                  </strong>
                  {c.campus.social}
                </p>
              </div>

              {/* Directions External Link */}
              <div className="pt-2">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${siteConfig.university}, ${siteConfig.address}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#202124] dark:text-[#F1F3F4] bg-white dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 border border-[#E8EAED] dark:border-[#2D2F34] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#EA4335]" />
                  <span>{c.campus.mapsCta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
