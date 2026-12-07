"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import spacing from "@/design-system/tokens/spacing.json";

const names: Record<Locale, string> = {
  en: "English",
  gu: "ગુજરાતી",
  hi: "हिन्दी",
};

export default function LanguageSelector() {
  const t = useTranslations("Language");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <label className="grid justify-items-start" style={{ gap: spacing.base }}>
      {t("label")}
      <select
        value={locale}
        aria-busy={pending}
        style={{
          minHeight: spacing.touchTarget,
          paddingInline: spacing.scale[2],
        }}
        className="border"
        onChange={(event) => {
          const nextLocale = event.target.value as Locale;
          const href = pathname + window.location.search + window.location.hash;
          startTransition(() =>
            router.replace(href, { locale: nextLocale, scroll: false })
          );
        }}
      >
        {routing.locales.map((code) => (
          <option key={code} value={code} lang={code}>
            {names[code]}
          </option>
        ))}
      </select>
    </label>
  );
}
