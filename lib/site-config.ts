import { contactDetails } from "@/lib/contact-details";

/**
 * Боевой адрес сайта без слеша в конце. От него строятся canonical, sitemap,
 * robots и Open Graph. Переменная NEXT_PUBLIC_SITE_URL нужна, только если
 * адрес надо временно подменить (например, для тестового стенда).
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://fav-group.ru"
).replace(/\/+$/, "");

export const siteConfig = {
  name: "Фаворит-групп",
  title: "Фундаменты под ключ в Московской области — Фаворит-групп",
  /** Для meta description: 140–160 символов, иначе поисковик обрежет сниппет. */
  description:
    "Строительство фундаментов под ключ в Московской области: плитный, ленточный, свайный, столбчатый. Дренаж участка, монолит. Проект и подробная смета.",
  /** Развёрнутое описание для микроразметки JSON-LD. */
  longDescription:
    "Строительство фундаментов под ключ для частных домов в Московской области: плитный, ленточный, свайный и столбчатый фундамент, дренаж участка, монолитные работы. Обязательный проект, подробная смета, оснащённые бригады.",
  region: "Московская область",
  locale: "ru_RU",
  themeColor: "#f4f3ed",
} as const;

export const services = [
  { name: "Плитный фундамент", description: "Монолитная железобетонная плита под всей площадью здания." },
  { name: "Ленточный фундамент", description: "Непрерывная железобетонная опора под несущими стенами." },
  { name: "Свайный фундамент", description: "Опоры с ростверком, передающие нагрузку на нижние слои грунта." },
  { name: "Столбчатый фундамент", description: "Отдельные опоры в расчётных точках здания." },
  { name: "Точечный дренаж", description: "Сбор дождевой и талой воды под водостоками и у входной группы." },
  { name: "Линейный дренаж", description: "Водоотводные лотки вдоль дорожек, террас и площадок." },
  { name: "Глубинный дренаж", description: "Подземная система дренажных труб для отвода грунтовых вод." },
  { name: "Фундамент под склад", description: "Фундаменты под складские здания с расчётом нагрузок от каркаса, оборудования и грузов." },
  { name: "Строительство частных домов", description: "Строительство частных домов, начиная с фундамента." },
  { name: "Монолитные конструкции", description: "Монолитный железобетон по проекту, в том числе многоуровневые конструкции." },
] as const;

function stringify(data: unknown) {
  // Экранируем "<", чтобы содержимое не могло закрыть тег <script>.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function organizationJsonLd() {
  const id = `${siteUrl}/#organization`;
  return stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": id,
        name: siteConfig.name,
        description: siteConfig.longDescription,
        url: `${siteUrl}/`,
        logo: `${siteUrl}/logo.png`,
        image: `${siteUrl}/opengraph-image.jpg`,
        telephone: contactDetails.phoneLink.replace("tel:", ""),
        email: contactDetails.email,
        areaServed: { "@type": "AdministrativeArea", name: siteConfig.region },
        knowsLanguage: "ru",
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: contactDetails.phoneLink.replace("tel:", ""),
            areaServed: "RU-MOS",
            availableLanguage: "Russian",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Фундаменты и дренаж",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.description,
              areaServed: { "@type": "AdministrativeArea", name: siteConfig.region },
              provider: { "@id": id },
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: siteConfig.name,
        inLanguage: "ru-RU",
        publisher: { "@id": id },
      },
    ],
  });
}

export function calculatorJsonLd() {
  return stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Калькулятор ленточного фундамента", item: `${siteUrl}/calculator` },
    ],
  });
}
