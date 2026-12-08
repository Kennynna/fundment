import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import { MotionProvider } from "@/components/motion-provider";
import { SiteHeader } from "@/components/site-header";
import { contactDetails } from "@/lib/contact-details";
import { calculatorLink, siteLinks } from "@/lib/site-navigation";
import { siteConfig, siteUrl } from "@/lib/site-config";
import "./globals.css";

const footerLinks = [
  { href: "/", title: "Главная" },
  ...siteLinks.filter(({ href }) => href !== calculatorLink.href),
  { href: "/#faq", title: "Вопросы" },
  { href: "/#project", title: "Контакты" },
  calculatorLink,
];

const manrope = localFont({
  src: "./fonts/Manrope-Variable.woff",
  variable: "--font-manrope",
  weight: "200 800",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "фундамент под ключ",
    "фундамент Московская область",
    "строительство фундамента Подмосковье",
    "плитный фундамент",
    "ленточный фундамент",
    "свайный фундамент",
    "столбчатый фундамент",
    "дренаж участка",
    "монолитные работы",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: "/",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false, email: false, address: false },
  verification: {
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  },
  other: {
    "geo.region": "RU-MOS",
    "geo.placename": siteConfig.region,
  },
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" data-type="service" className={manrope.variable}>
      <body>
        <SiteHeader />
        <MotionProvider>{children}</MotionProvider>
        <a
          className="floating-phone"
          href={contactDetails.phoneLink}
          aria-label={`Позвонить: ${contactDetails.phone}`}
          title={`Позвонить: ${contactDetails.phone}`}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z" />
          </svg>
        </a>
        <footer>
          <div className="wrap footer-main">
            <nav className="footer-nav" aria-label="Навигация в подвале сайта">
              <ul>
                {footerLinks.map(({ href, title }) => (
                  <li key={href}>
                    <Link href={href} className={href === calculatorLink.href ? "footer-calculator-link" : undefined}>{title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <Link className="footer-brand" href="/" aria-label="Фаворит-групп — на главную">
              <Image
                className="footer-logo"
                src="/logo.png"
                alt="Фаворит-групп — строительная компания"
                width={512}
                height={512}
                sizes="144px"
              />
            </Link>
            <div className="footer-contact">
              <h2 className="footer-heading">Связаться с нами</h2>
              <a href={contactDetails.phoneLink}>{contactDetails.phone}</a>
              <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
              <div className="footer-messengers">
                <a href={contactDetails.telegram} aria-label="Написать в Telegram" title="Telegram">
                  <Image src="/icons/telegram.svg" alt="" width={36} height={36} />
                </a>
                <a href={contactDetails.whatsapp} aria-label="Написать в WhatsApp" title="WhatsApp">
                  <Image src="/icons/whatsapp.svg" alt="" width={36} height={36} />
                </a>
              </div>
            </div>
          </div>
          <div className="wrap footer-bottom">
            <span>© 2026 Фаворит-групп</span>
            <span>Фундаменты и дренаж · Московская область</span>
            <a href="#main">Наверх <span aria-hidden="true">↑</span></a>
          </div>
        </footer>
      </body>
    </html>
  );
}
