import { FormEvent, ReactNode, useEffect, useState } from "react";
import heroOffice from "./assets/hero-office.png";
import founderPhoto from "./assets/founder.png";

const PHONE_DISPLAY = "+7 (999) 000-00-00";
const PHONE_LINK = "tel:+79990000000";
const TELEGRAM_LINK = "https://t.me/redpradaassist";

type IconName =
  | "calendar"
  | "mail"
  | "plane"
  | "document"
  | "check"
  | "tasks";

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18M8 14h2M14 14h2M8 18h2" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    plane: (
      <>
        <path d="m3 11 18-7-7 18-3-8-8-3Z" />
        <path d="m11 14 4-4" />
      </>
    ),
    document: (
      <>
        <path d="M6 3h9l4 4v14H6V3Z" />
        <path d="M14 3v5h5M9 12h6M9 16h6" />
      </>
    ),
    check: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    tasks: (
      <>
        <path d="M9 6h11M9 12h11M9 18h11" />
        <path d="m3 6 1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="service-icon"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const services: { name: string; icon: IconName }[] = [
  { name: "Календарь и встречи", icon: "calendar" },
  { name: "Почта и звонки", icon: "mail" },
  { name: "Поездки и билеты", icon: "plane" },
  { name: "Документы и отчёты", icon: "document" },
  { name: "Личные поручения", icon: "check" },
  { name: "Контроль задач команды", icon: "tasks" },
];

const steps = [
  {
    title: "Один разговор на 30 минут",
    text: "Мы разбираемся в ваших задачах, темпе работы и характере.",
  },
  {
    title: "Только 3 лучших кандидата",
    text: "Вы встречаетесь с лучшими. Остальных мы отсеиваем сами.",
  },
  {
    title: "Выход на работу и поддержка",
    text: "Ассистент начинает работу, а мы 30 дней следим, чтобы всё сложилось.",
  },
];

const testimonials = [
  {
    quote:
      "Через 12 дней у меня был ассистент. Я провёл три короткие встречи и больше ни во что не вникал.",
    name: "Алексей Воронов",
    role: "Владелец производственной компании",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=240&q=85",
  },
  {
    quote:
      "Спокойно и по делу. Новый ассистент быстро разобрался с календарём, поездками и документами.",
    name: "Елена Маркова",
    role: "Директор сети клиник",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=85",
  },
  {
    quote:
      "Первый кандидат не подошёл по темпу. Замену нашли без доплаты, и со вторым работаем уже год.",
    name: "Сергей Лапин",
    role: "Партнёр юридической компании",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=85",
  },
];

const questions = [
  {
    question: "Сколько ждать?",
    answer:
      "Первые встречи обычно проходят через 7–10 дней. Весь подбор занимает до 2 недель.",
  },
  {
    question: "Что если ассистент не подойдёт?",
    answer:
      "Бесплатно проведём повторный подбор. Условия и срок гарантии закрепим в договоре.",
  },
  {
    question: "Как вы проверяете кандидатов?",
    answer:
      "Проверяем опыт, рекомендации, грамотность и деловые качества. Проводим несколько бесед.",
  },
  {
    question: "Как проходит оплата?",
    answer:
      "Оплата делится на две части: при начале подбора и после выхода ассистента на работу.",
  },
  {
    question: "Нужно ли мне самому проводить собеседования?",
    answer:
      "Только три финальные встречи. Подготовку, вопросы и все остальные беседы берём на себя.",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="site-shell">
      <header className="header">
        <div className="container header-inner">
          <a className="logo" href="#top" aria-label="RED PRADA ASSIST">
            <span>RED PRADA</span>
            <small>ASSIST</small>
          </a>

          <nav className="desktop-nav" aria-label="Главная навигация">
            <a className="header-phone" href={PHONE_LINK}>
              {PHONE_DISPLAY}
            </a>
            <a className="button button-outline header-telegram" href={TELEGRAM_LINK}>
              Написать в Telegram
            </a>
            <a className="assistant-link" href="#assistants">
              Для ассистентов <span aria-hidden="true">→</span>
            </a>
          </nav>

          <div className="mobile-actions">
            <a className="mobile-call" href={PHONE_LINK}>
              Позвонить
            </a>
            <button
              className="menu-button"
              type="button"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-menu" aria-label="Мобильная навигация">
            <a href="#services" onClick={closeMenu}>Что делает ассистент</a>
            <a href="#process" onClick={closeMenu}>Как мы работаем</a>
            <a href="#price" onClick={closeMenu}>Стоимость</a>
            <a href="#contact" onClick={closeMenu}>Оставить заявку</a>
            <a href={TELEGRAM_LINK}>Написать в Telegram</a>
            <a href="#assistants" onClick={closeMenu}>Для ассистентов</a>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="hero section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>Найдём надёжного ассистента за 2 недели</h1>
              <ul className="hero-points">
                <li>Покажем 3 проверенных кандидата</li>
                <li>Сопровождаем первый месяц работы</li>
                <li>Не подошёл — бесплатно найдём замену</li>
              </ul>
              <div className="hero-cta">
                <a className="button button-primary" href="#contact">
                  Подобрать ассистента
                </a>
                <p>
                  или позвоните: <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>
                </p>
              </div>
            </div>
            <figure className="hero-image-wrap">
              <img
                className="hero-image"
                src={heroOffice}
                alt="Руководитель и ассистент обсуждают рабочие задачи"
              />
              <figcaption>
                Берём весь подбор на себя
                <span>От первой беседы до выхода на работу</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section services reveal" id="services">
          <div className="container">
            <h2>Что возьмёт на себя ассистент</h2>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.name}>
                  <ServiceIcon name={service.icon} />
                  <h3>{service.name}</h3>
                </article>
              ))}
            </div>
            <p className="time-note">
              В среднем это <strong>15–25 часов</strong> вашего времени в неделю
            </p>
          </div>
        </section>

        <section className="section process reveal" id="process">
          <div className="container">
            <div className="section-heading-row">
              <h2>Как мы работаем — от вас нужно минимум</h2>
              <p>Вам понадобится около двух часов на весь подбор.</p>
            </div>
            <div className="steps-grid">
              {steps.map((step, index) => (
                <article className="step-card" key={step.title}>
                  <span className="step-number">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section pricing reveal" id="price">
          <div className="container">
            <h2>Стоимость</h2>
            <div className="pricing-grid">
              <article className="price-card recommended">
                <div className="recommend-label">Рекомендуем</div>
                <h3>Подбор под ключ</h3>
                <p className="price">149 000 ₽</p>
                <p className="price-description">
                  Весь подбор, три финальных кандидата, поддержка первого месяца
                  и бесплатная замена.
                </p>
                <a className="button button-primary" href="#contact">
                  Начать подбор
                </a>
              </article>
              <article className="price-card">
                <h3>Быстрая подборка</h3>
                <p className="price">49 000 ₽</p>
                <p className="price-description">
                  3 кандидата из нашей базы за 5 дней. Собеседования и проверку
                  рекомендаций вы проводите сами.
                </p>
                <a className="button button-dark" href="#contact">
                  Получить кандидатов
                </a>
              </article>
            </div>
            <div className="terms">
              <span>Работаем по договору</span>
              <span>Оплата частями</span>
              <span>Конфиденциальность гарантируем</span>
            </div>
          </div>
        </section>

        <section className="section trust reveal">
          <div className="container">
            <h2>Почему нам доверяют</h2>
            <div className="trust-layout">
              <div className="testimonials">
                {testimonials.map((item) => (
                  <article className="testimonial" key={item.name}>
                    <p>«{item.quote}»</p>
                    <div className="person">
                      <img src={item.image} alt="" />
                      <div>
                        <strong>{item.name}</strong>
                        <span>{item.role}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <aside className="founder">
                <img src={founderPhoto} alt="Анна Румянцева, основательница агентства" />
                <div className="founder-copy">
                  <h3>Анна Румянцева</h3>
                  <p className="founder-role">Основательница RED PRADA ASSIST</p>
                  <p>
                    «Не присылаем десятки резюме. Сначала разбираемся, какой
                    человек действительно снимет с вас нагрузку».
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="section faq reveal">
          <div className="container">
            <h2>Частые вопросы</h2>
            <div className="faq-list">
              {questions.map((item) => (
                <article className="faq-item" key={item.question}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact reveal" id="contact">
          <div className="container contact-grid">
            <div>
              <h2>Оставьте телефон — перезвоним и всё объясним</h2>
              <p className="contact-lead">
                Без долгих анкет и обязательств. Сначала ответим на ваши вопросы.
              </p>
              <p className="contact-alternative">
                Удобнее написать? <a href={TELEGRAM_LINK}>Telegram →</a>
              </p>
            </div>
            {submitted ? (
              <div className="success-message" role="status">
                <span>Спасибо</span>
                <h3>Мы получили вашу заявку</h3>
                <p>Перезвоним в течение рабочего дня.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <label>
                  <span>Имя</span>
                  <input name="name" autoComplete="name" placeholder="Как к вам обращаться" required />
                </label>
                <label>
                  <span>Телефон</span>
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+7 (___) ___-__-__"
                    required
                  />
                </label>
                <button className="button button-primary" type="submit">
                  Жду звонка
                </button>
                <p>Перезвоним в течение рабочего дня</p>
              </form>
            )}
          </div>
        </section>

        <section className="assistants reveal" id="assistants">
          <div className="container assistants-inner">
            <div>
              <h2>Вы ассистент?</h2>
              <p>
                У нас есть закрытое сообщество, бизнес-завтраки и карьерная поддержка.
              </p>
            </div>
            <a className="button button-outline" href={TELEGRAM_LINK}>
              Перейти в раздел для ассистентов
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="logo footer-logo" href="#top">
            <span>RED PRADA</span>
            <small>ASSIST</small>
          </a>
          <div className="footer-links">
            <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>
            <a href={TELEGRAM_LINK}>Telegram</a>
            <a href="#privacy">Политика конфиденциальности</a>
          </div>
          <p>© 2025 RED PRADA ASSIST</p>
        </div>
      </footer>

      <div className="mobile-bottom-bar">
        <a className="button button-light" href={PHONE_LINK}>Позвонить</a>
        <a className="button button-primary" href="#contact">Оставить заявку</a>
      </div>
    </div>
  );
}
