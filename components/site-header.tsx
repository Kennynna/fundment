"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { TopicIcon } from "./topic-icon";

const calculatorLink = { href: "/calculator", title: "Калькулятор", icon: "calculator" } as const;

const links = [
  { href: "/#foundations", title: "Фундаменты", icon: "foundation" },
  { href: "/#drainage", title: "Дренаж", icon: "drainage" },
  { href: "/#standards", title: "Принципы", icon: "standards" },
  { href: "/#approach", title: "Подход", icon: "approach" },
  calculatorLink,
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <a href="#main" className="skip-link">
        К содержимому
      </a>
      <div className="wrap header-row">
        <Link href="/" className="wordmark" onClick={() => setOpen(false)}>
          Фаворит<span>—</span>групп<span className="brand-dot">.</span>
        </Link>
        <nav className="desktop-nav" aria-label="Основная навигация">
          {links.map(({ href, title }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              {title}
            </Link>
          ))}
        </nav>

        <Link
          className="mobile-calculator-link"
          href={calculatorLink.href}
          aria-current={pathname === calculatorLink.href ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          {calculatorLink.title}
        </Link>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setOpen(!open)}
        >
          {open ? (
            "✕"
          ) : (
            <>
              <span />
              <span />
            </>
          )}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          className="mobile-menu"
          aria-label="Мобильная навигация"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              document
                .querySelector<HTMLButtonElement>(".menu-button")
                ?.focus();
            }
          }}
        >
          {links.map(({ href, title, icon }, i) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>
              <span aria-hidden="true">0{i + 1}</span>
              {title}
              <span aria-hidden="true"><TopicIcon name={icon} /></span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
