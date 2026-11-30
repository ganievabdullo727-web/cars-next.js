
"use client";

import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";

export default function LanguageSwitcher() {
  const router = useRouter();
  const locale = useLocale();

  const changeLanguage = (lang: string) => {
    document.cookie = `NEXT_LOCALE=${lang}; path=/; max-age=31536000`;
    router.refresh();
  };

  return (
    <div className="relative flex h-9 w-24 items-center rounded-full border border-white/10 bg-neutral-900 p-1">

      <div
        className={`absolute left-1 top-1 h-[26px] w-[42px] rounded-full bg-red-500 transition-transform duration-300 ease-in-out ${
          locale === "en" ? "translate-x-[46px]" : "translate-x-0"
        }`}
      />

      <button
        type="button"
        onClick={() => changeLanguage("ru")}
        aria-pressed={locale === "ru"}
        className={`relative z-10 flex-1 cursor-pointer text-xs font-semibold transition-colors duration-300 ${
          locale === "ru" ? "text-white" : "text-neutral-400"
        }`}
      >
        RU
      </button>

      <button
        type="button"
        onClick={() => changeLanguage("en")}
        aria-pressed={locale === "en"}
        className={`relative z-10 flex-1 cursor-pointer text-xs font-semibold transition-colors duration-300 ${
          locale === "en" ? "text-white" : "text-neutral-400"
        }`}
      >
        EN
      </button>

    </div>
  );
}
