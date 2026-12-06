"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  Users,
  ShieldCheck,
  Briefcase,
  Terminal,
  BookOpen,
  Calendar,
  Lock,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Cloud,
  Code2,
} from "lucide-react";
import { WhatsAppIcon, GoogleIcon, GitHubIcon } from "@/components/ui/BrandIcons";

import { useLanguage } from "@/i18n/LanguageContext";

export function DashboardView() {
  const { t } = useLanguage();
  const d = t.dashboard;
  return (
    <div className="py-12 sm:py-18 bg-white dark:bg-[#121316] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-[#4285F4] dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{d.tag}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#202124] dark:text-[#F1F3F4] tracking-tight font-display">
            {d.title}
          </h1>
          <p className="text-sm sm:text-base text-[#5F6368] dark:text-[#9AA0A6] leading-relaxed">
            {d.subtitle}
          </p>
        </div>

        {/* Portal Architecture Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 1. Member Space */}
          <div className="rounded-2xl border border-[#E8EAED] dark:border-[#2D2F34] bg-neutral-50/50 dark:bg-[#1A1C1E] p-6 sm:p-8 flex flex-col justify-between hover:shadow-lg transition-all duration-200">
            <div className="space-y-5">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-[#4285F4] flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#4285F4]">
                  {d.member.eyebrow}
                </span>
                <h2 className="text-xl font-bold text-[#202124] dark:text-[#F1F3F4] font-display mt-1">
                  {d.member.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9AA0A6] mt-2 leading-relaxed">
                  {d.member.text}
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                <div className="flex items-center gap-2 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                  <Cloud className="w-4 h-4 text-[#4285F4]" />
                  <span>{d.member.items[0]}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                  <Code2 className="w-4 h-4 text-[#34A853]" />
                  <span>{d.member.items[1]}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                  <BookOpen className="w-4 h-4 text-[#FBBC04]" />
                  <span>{d.member.items[2]}</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#E8EAED] dark:border-[#2D2F34] space-y-2">
              <a
                href={siteConfig.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#4285F4] hover:bg-[#1A73E8] rounded-xl transition-colors"
              >
                <WhatsAppIcon size={16} />
                <span>{d.member.whatsapp}</span>
              </a>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 bg-white dark:bg-[#25272B] hover:bg-neutral-100 dark:hover:bg-[#2D2F34] border border-[#E8EAED] dark:border-[#2D2F34] rounded-xl transition-colors"
              >
                <GitHubIcon size={14} />
                <span>{d.member.github}</span>
              </a>
            </div>
          </div>

          {/* 2. Core Leadership Portal */}
          <div className="rounded-2xl border-2 border-blue-200 dark:border-blue-900/60 bg-gradient-to-b from-blue-50/40 to-transparent dark:from-blue-950/20 p-6 sm:p-8 flex flex-col justify-between hover:shadow-xl transition-all duration-200 relative">
            <div className="absolute top-4 right-4">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/70 text-[#4285F4] dark:text-blue-300">
                {d.leads.badge}
              </span>
            </div>

            <div className="space-y-5">
              <div className="w-12 h-12 rounded-xl bg-[#4285F4] text-white flex items-center justify-center shadow-xs">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#4285F4]">
                  {d.leads.eyebrow}
                </span>
                <h2 className="text-xl font-bold text-[#202124] dark:text-[#F1F3F4] font-display mt-1">
                  {d.leads.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9AA0A6] mt-2 leading-relaxed">
                  {d.leads.text}
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                <div className="flex items-center gap-2 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                  <Calendar className="w-4 h-4 text-[#EA4335]" />
                  <span>{d.leads.items[0]}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                  <Terminal className="w-4 h-4 text-[#4285F4]" />
                  <span>{d.leads.items[1]}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                  <Lock className="w-4 h-4 text-[#34A853]" />
                  <span>{d.leads.items[2]}</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#E8EAED] dark:border-[#2D2F34] space-y-2">
              <Link
                href="/contact?intent=lead"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#202124] dark:bg-[#2D2F34] hover:bg-black dark:hover:bg-[#383A3F] rounded-xl transition-colors shadow-xs"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{d.leads.signIn}</span>
              </Link>
              <p className="text-[11px] text-center text-[#5F6368] dark:text-[#9AA0A6]">
                {d.leads.note}
              </p>
            </div>
          </div>

          {/* 3. Partners & Mentors Portal */}
          <div className="rounded-2xl border border-[#E8EAED] dark:border-[#2D2F34] bg-neutral-50/50 dark:bg-[#1A1C1E] p-6 sm:p-8 flex flex-col justify-between hover:shadow-lg transition-all duration-200">
            <div className="space-y-5">
              <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-[#FBBC04] flex items-center justify-center">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#FBBC04]">
                  {d.partners.eyebrow}
                </span>
                <h2 className="text-xl font-bold text-[#202124] dark:text-[#F1F3F4] font-display mt-1">
                  {d.partners.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#9AA0A6] mt-2 leading-relaxed">
                  {d.partners.text}
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                <div className="flex items-center gap-2 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                  <Sparkles className="w-4 h-4 text-[#FBBC04]" />
                  <span>{d.partners.items[0]}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                  <GoogleIcon size={16} />
                  <span>{d.partners.items[1]}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                  <Users className="w-4 h-4 text-[#4285F4]" />
                  <span>{d.partners.items[2]}</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#E8EAED] dark:border-[#2D2F34] space-y-2">
              <Link
                href="/partners"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#34A853] hover:bg-[#2D9247] rounded-xl transition-colors"
              >
                <span>{d.partners.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 bg-white dark:bg-[#25272B] hover:bg-neutral-100 dark:hover:bg-[#2D2F34] border border-[#E8EAED] dark:border-[#2D2F34] rounded-xl transition-colors"
              >
                <span>{d.partners.inquiries}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
