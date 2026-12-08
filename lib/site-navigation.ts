export const calculatorLink = {
  href: "/calculator",
  title: "Калькулятор фундамента",
  icon: "calculator",
} as const;

export const siteLinks = [
  { href: "/#foundations", title: "Фундаменты", icon: "foundation" },
  { href: "/#standards", title: "Принципы", icon: "standards" },
  { href: "/#drainage", title: "Дренаж", icon: "drainage" },
  { href: "/#approach", title: "Подход", icon: "approach" },
  calculatorLink,
] as const;
