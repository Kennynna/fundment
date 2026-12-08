import type { Metadata } from "next";
import Link from "next/link";
import { calculatorLink } from "@/lib/site-navigation";

export const metadata: Metadata = {
  title: "Страница не найдена",
  // Явно, иначе 404 унаследует "index, follow" из корневого layout.
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="section" aria-labelledby="not-found-title">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Ошибка 404</p>
            <h1 id="not-found-title">Такой страницы нет</h1>
            <p className="section-intro">
              Возможно, ссылка устарела или в адресе опечатка. Перейдите на
              главную — там всё о фундаментах и дренаже в Московской области.
            </p>
          </div>
        </div>
        <p style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
          <Link className="btn btn-primary" href="/">
            На главную
          </Link>
          <Link href={calculatorLink.href}>{calculatorLink.title} →</Link>
        </p>
      </div>
    </main>
  );
}
