import type { Metadata } from "next";
import { FoundationCalculator } from "@/components/foundation-calculator";
import { calculatorJsonLd, siteConfig } from "@/lib/site-config";

const title = "Калькулятор ленточного фундамента онлайн";
const description =
  "Онлайн-расчёт ленточного фундамента: объём бетона, количество арматуры и опалубки. Точную смету на фундамент в Московской области подготовит Фаворит-групп.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/calculator" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: "/calculator",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function CalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: calculatorJsonLd() }}
      />
      <FoundationCalculator />
    </>
  );
}
