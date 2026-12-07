import type { Metadata } from "next";
import {
  Inter,
  Noto_Sans_Gujarati,
  Noto_Sans_Devanagari,
} from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import typography from "@/design-system/tokens/typography.json";
import { routing } from "@/i18n/routing";
import "../globals.css";

const english = Inter({
  subsets: ["latin"],
  variable: "--font-en",
  display: "swap",
});
const gujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  variable: "--font-gu",
  display: "swap",
});
const hindi = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-hi",
  display: "swap",
});
const fontVariables = [
  english.variable,
  gujarati.variable,
  hindi.variable,
].join(" ");
const leading = typography.lineHeights;
const lineHeight = {
  en: leading.english,
  gu: leading.gujarati,
  hi: leading.hindi,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Preview" });
  return {
    title: t("title"),
    description: t("tagline"),
    icons: { icon: "/branding/icon.png" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Language" });
  return (
    <html lang={locale} className={fontVariables}>
      <body style={{ fontFamily: "inherit", lineHeight: lineHeight[locale] }}>
        <NextIntlClientProvider
          locale={locale}
          messages={{ Language: { label: t("label") } }}
        >
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
