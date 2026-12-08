import Image from "next/image";
import Link from "next/link";
import { DrainageSection } from "@/components/drainage-section";
import heroPhoto from "@/public/images/hero-foundation.webp";
import { TrustSection } from "@/components/trust-section";
import { SocialContacts } from "@/components/social-contacts";
import { FoundationCards } from "@/components/foundation-cards";
import { ConcreteScene } from "@/components/concrete-scene";
import { MeasureScene } from "@/components/measure-scene";
import { FoundationCutaway } from "@/components/foundation-cutaway";
import { FaqSection } from "@/components/faq-section";
import { organizationJsonLd } from "@/lib/site-config";

export default function Home() {
  return (
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: organizationJsonLd() }}
        />
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 id="hero-title">
                <span className="eyebrow hero-eyebrow">
                  <span className="square" aria-hidden="true" /> Фундаменты под ключ · Московская область
                </span>
                Большие планы.
                <br />
                Прочное
                <br />
                <span>основание.</span>
              </h1>
              <p className="hero-description">
                Фундаменты под ключ для частных домов.
                <br className="desktop-break" /> Устраиваем дренаж. Думаем о
                вашем участке.
              </p>
              <a className="btn btn-primary" href="#foundations">
                Выбрать фундамент
              </a>
              <div className="hero-note">
                <span className="note-line" /> От первого разговора до сдачи
                объекта
              </div>
            </div>
            <Image
              className="hero-photo"
              src={heroPhoto}
              alt="Схема фундамента в разрезе: монолитная плита, ленты, сваи и армирование в грунте"
              sizes="(max-width: 760px) 100vw, (max-width: 1400px) 53vw, 685px"
              fetchPriority="high"
              loading="eager"
            />
          </div>
          <div className="wrap hero-foot">
            <p>Работаем по всей Московской области — с частными и коммерческими заказчиками</p>
          </div>
        </section>
        <div className="trust-ribbon">
          <ul className="wrap">
            {[
              "Обязательный проект",
              "Строительство по нормам",
              "Подробная смета",
              "Оснащённые бригады",
            ].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <section id="foundations" className="section foundations">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Фундаменты</p>
                <h2>
                  Подберём своё основание<br className="desktop-break" /> для каждого дома
                </h2>
              </div>
            </div>
            <FoundationCards />
            <Link id="foundation-calculator" className="foundation-calculator-link" href="/calculator">
              Рассчитать ленточный фундамент
            </Link>
          </div>
        </section>
        <TrustSection />
        <DrainageSection />
        <section className="section monolith" aria-labelledby="monolith-title">
          <div className="wrap">
            <div className="section-heading">
              <h2 id="monolith-title">Сложные монолитные конструкции</h2>
              <p className="section-intro">
                Работаем с монолитным железобетоном по проекту, в том числе
                с многоуровневыми конструкциями и элементами нестандартной формы.
              </p>
            </div>
            <div className="monolith-grid">
              <Image
                src="/images/monolith-concrete-frame.webp"
                alt="Двухэтажный монолитный железобетонный каркас с колоннами и перекрытиями"
                width={1600}
                height={1600}
                sizes="(max-width: 760px) 100vw, (max-width: 1440px) 50vw, 650px"
              />
              <Image
                src="/images/monolith-concrete-house.webp"
                alt="Монолитный дом с бетонными стенами, балконами и консольными перекрытиями"
                width={1600}
                height={1600}
                sizes="(max-width: 760px) 100vw, (max-width: 1440px) 50vw, 650px"
              />
            </div>
          </div>
        </section>
        <FoundationCutaway />
        <ConcreteScene />
        <section id="approach" className="section approach">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Путь к результату</p>
                <h2>
                  Фундамент под ключ.
                  <br />От участка до сдачи.
                </h2>
              </div>
            </div>
            <div className="approach-grid">
              <div className="photo-frame foundation-photo">
                <Image
                  src="/images/planning.webp"
                  alt="Иллюстрация плана дома, карандаша и рулетки на рабочем столе"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                  data-source="illustration"
                  data-subject="construction-planning"
                />
              </div>
              <div className="process-list">
                {[
                  [
                    "Обсуждение и планирование",
                    "Знакомимся с вашим проектом и участком. Определяем решение, состав работ и сроки строительства.",
                  ],
                  [
                    "Подготовка участка",
                    "Выполняем планировку участка и разрабатываем котлован. Готовим основание под фундамент.",
                  ],
                  [
                    "Коммуникации и конструкция",
                    "Устанавливаем закладные, подводим коммуникации. Выполняем армирование и монтаж опалубки.",
                  ],
                  [
                    "Бетонирование и сдача",
                    "Заливаем фундамент и доводим работы до сдачи объекта. Сопровождаем вас на каждом этапе.",
                  ],
                ].map(([title, text], i) => (
                  <article key={title}>
                    <span>0{i + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <MeasureScene />
          </div>
        </section>
        <FaqSection />
        <section id="project" className="project-section">
          <div className="wrap project-conversion">
            <div className="project-conversion-copy">
              <p className="eyebrow">Ваш следующий шаг</p>
              <h2>
                Дом начинается
                <br />с вашего участка.
              </h2>
              <p>
                Напишите или позвоните нам. Обсудим будущий дом, условия
                участка в Московской области, состав работ, сроки и стоимость
                фундамента под ключ или устройства дренажа.
              </p>
              <div className="project-tags">
                <span>Расположение участка</span>
                <span>Размеры здания</span>
                <span>Проект или эскиз</span>
              </div>
              <div className="project-reassurance">
                <p>
                  Нет готового проекта?
                  <br />
                  <span>Это тоже можно обсудить на старте.</span>
                </p>
              </div>
            </div>
            <SocialContacts />
          </div>
        </section>
      </main>
  );
}
