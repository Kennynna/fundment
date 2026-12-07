import Link from "next/link";
import { contactDetails } from "@/lib/contact-details";
import styles from "./foundation-calculator.module.css";

const widgetUrl = "https://stroy-calc.ru/widj?str=raschet-lentochnogo-fundamenta&bgcol=f4f3ed&tcol=30372f&elcol=ae4d30&dis=none";

export function FoundationCalculator() {
  return (
    <main id="main" className={`section ${styles.section}`} aria-labelledby="calculator-title">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <h1 id="calculator-title" className={styles.title}>Калькулятор ленточного фундамента</h1>
            <p className={styles.description}>
              Выберите схему фундамента и введите размеры, чтобы рассчитать объём бетона, количество арматуры и опалубки.
            </p>
          </div>
          <div className={styles.quote}>
            <p>Расчёт предварительный. Для точной сметы свяжитесь с нами, чтобы обсудить проект и условия на участке.</p>
            <div className={styles.actions}>
              <Link className="btn btn-primary" href="/#project">Запросить точную смету</Link>
              <a className={styles.link} href={contactDetails.phoneLink}>{contactDetails.phone}</a>
            </div>
          </div>
        </div>

        <iframe
          className={styles.frame}
          title="Расчёт ленточного фундамента Stroy-Calc"
          src={widgetUrl}
          loading="lazy"
        />
      </div>
    </main>
  );
}
