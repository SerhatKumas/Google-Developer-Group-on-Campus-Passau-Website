"use client";

import { useLanguage } from "@/i18n/LanguageContext";

export function TeamHeroText() {
  const { t } = useLanguage();
  const copy = t.teamPage;

  return (
    <>
      <span className="inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface-elevated) py-1.5 pl-2 pr-3 text-[13px] font-semibold text-(--text-secondary) mb-5">
        <span className="flex gap-[3px]" aria-hidden="true">
          <i className="block h-[7px] w-[7px] rounded-full bg-(--google-blue)" />
          <i className="block h-[7px] w-[7px] rounded-full bg-(--google-red)" />
          <i className="block h-[7px] w-[7px] rounded-full bg-(--google-yellow)" />
          <i className="block h-[7px] w-[7px] rounded-full bg-(--google-green)" />
        </span>
        {copy.tag}
      </span>
      <h1 className="max-w-[14ch] text-4xl sm:text-6xl font-extrabold text-[#202124] dark:text-[#F1F3F4] tracking-tight font-display">
        {copy.titleBefore}{" "}
        <span className="team-gradient-text">{copy.titleHighlight}</span>{" "}
        {copy.titleAfter}
      </h1>
      <p className="mt-4 max-w-[56ch] text-base sm:text-[17px] text-[#5F6368] dark:text-[#9AA0A6] leading-relaxed">
        {copy.subtitle}
      </p>
    </>
  );
}
