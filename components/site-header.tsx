"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { TopicIcon } from "./topic-icon";
import { calculatorLink, siteLinks as links } from "@/lib/site-navigation";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <a href="#main" className="skip-link">
        К содержимому
      </a>
      <div className="wrap header-row">
        <Link href="/" className="wordmark" aria-label="Фаворит-групп — на главную" onClick={() => setOpen(false)}>
          <Image
            className="site-logo"
            src="/logo.png"
            alt="Фаворит-групп — строительная компания"
            width={512}
            height={512}
            sizes="(max-width: 760px) 64px, 80px"
            loading="eager"
          />
        </Link>
        <nav className="desktop-nav" aria-label="Основная навигация">
          {links.map(({ href, title }) => (
            <Link key={href} href={href} className={href === calculatorLink.href ? "calculator-cta" : undefined} aria-current={pathname === href ? "page" : undefined}>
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
          <TopicIcon name="calculator" />
          <span>Калькулятор<span className="calculator-subject">фундамента</span></span>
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
            <Link
              key={href}
              href={href}
              className={href === calculatorLink.href ? "calculator-cta" : undefined}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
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
