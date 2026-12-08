import { faqItems, faqJsonLd } from "@/lib/faq";

export function FaqSection() {
  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqJsonLd() }}
      />
      <div className="wrap faq-grid">
        <div className="faq-intro">
          <p className="eyebrow">Частые вопросы</p>
          <h2 id="faq-title">
            Коротко
            <br />о главном.
          </h2>
          <p className="section-intro">
            Ответы на вопросы, с которых обычно начинается разговор
            о фундаменте. Не нашли свой — напишите нам.
          </p>
          <a className="btn btn-primary" href="#project">
            Задать вопрос
          </a>
        </div>
        <div className="faq-list">
          {faqItems.map(({ question, answer }, index) => (
            <details key={question} className="faq-item" open={index === 0}>
              <summary>
                <span className="faq-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{question}</h3>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
