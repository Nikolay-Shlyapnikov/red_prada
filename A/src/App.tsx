import { FormEvent, useState } from "react";

const Arrow = ({ direction = "right" }: { direction?: "right" | "down" }) => (
  <span aria-hidden="true" className={`arrow arrow-${direction}`}>
    →
  </span>
);

const TelegramIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="M21.4 3.6 18.2 19c-.2 1.1-.9 1.4-1.8.9l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9-8.1c.4-.4-.1-.6-.6-.2L5.7 12.9.9 11.4c-1-.3-1.1-1 .2-1.5L20 2.6c.9-.3 1.7.2 1.4 1Z" />
  </svg>
);

const SectionLabel = ({ number, children }: { number: string; children: React.ReactNode }) => (
  <div className="section-label">
    <span>{number}</span>
    <span>{children}</span>
  </div>
);

const EditorialImage = ({
  caption,
  className = "",
}: {
  caption: string;
  className?: string;
}) => (
  <figure className={`editorial-image ${className}`} role="img" aria-label={caption}>
    <div className="image-mark">RPA</div>
    <figcaption>{caption}</figcaption>
  </figure>
);

const navItems = [
  ["Руководителям", "#leaders"],
  ["Ассистентам", "#assistants"],
  ["Комьюнити и события", "#community"],
  ["Как мы работаем", "#process"],
  ["Тарифы", "#pricing"],
  ["Контакты", "#contacts"],
];

const trustItems = [
  "5–14 дней от брифа до найма",
  "Гарантия замены",
  "Закрытая сеть проверенных ассистентов",
  "Управленческое решение, а не HR-задача",
];

const pricing = [
  {
    title: "Express shortlist",
    price: "49 000 ₽",
    note: "до 5 рабочих дней",
    includes: ["3 кандидата из базы", "Комментарии по каждому", "Проверенный опыт"],
    excludes: ["Без полного цикла поиска", "Без адаптации"],
  },
  {
    title: "Match / Right Hand",
    price: "по запросу",
    note: "подбор под ключ",
    includes: ["Founder diagnostics", "Прямой поиск", "Сопровождение 30 дней", "Гарантия замены"],
    excludes: [],
    popular: true,
  },
  {
    title: "Replacement",
    price: "от 99 000 ₽",
    note: "ускоренный подбор",
    includes: ["Приоритетный поиск", "Проверенная база", "Первые кандидаты за 72 часа"],
    excludes: ["Без карьерного консалтинга"],
  },
];

const events = [
  { day: "24", month: "МАЯ", city: "Москва", title: "Сила второго номера", type: "Бизнес-завтрак · 10 мест" },
  { day: "08", month: "ИЮНЯ", city: "Москва", title: "Executive presence", type: "Практикум · 16 мест" },
  { day: "21", month: "ИЮНЯ", city: "Online", title: "Карьерный разбор", type: "Открытый эфир" },
];

const faqItems = [
  ["Как быстро вы находите ассистента?", "В среднем от первого брифа до оффера проходит 5–14 рабочих дней. Срок зависит от уровня роли, требований и скорости обратной связи."],
  ["Что входит в гарантию замены?", "Если кандидат не проходит испытательный период, мы однократно запускаем повторный поиск без дополнительной оплаты. Точные условия фиксируем в договоре."],
  ["Как проходит оплата?", "Для полного подбора — в два этапа: после диагностики и при выходе кандидата. Express shortlist оплачивается до старта работы."],
  ["Как вы проверяете кандидатов?", "Проводим интервью по компетенциям, проверяем рекомендации и опыт, оцениваем совместимость со стилем управления руководителя."],
  ["Как вступить в RED PRADA CLUB?", "Оставьте короткую анкету. Мы познакомимся, уточним ваш опыт и отправим приглашение на ближайшую встречу сообщества."],
  ["Можно ли попасть в базу агентства?", "Да. Отправьте резюме через карьерный блок — команда рассмотрит профиль и свяжется, когда появится подходящая позиция."],
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [reviewType, setReviewType] = useState<"leaders" | "assistants">("leaders");
  const [submitted, setSubmitted] = useState(false);

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="header">
        <a className="logo" href="#top" aria-label="RED PRADA ASSIST — на главную">
          <span>RED PRADA</span>
          <small>ASSIST</small>
        </a>
        <nav className="desktop-nav" aria-label="Основная навигация">
          {navItems.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="telegram-link" href="#contacts" aria-label="Написать в Telegram">
            <TelegramIcon />
          </a>
          <a className="button button-primary button-small" href="#request">
            Найти ассистента
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-top">
          <span className="eyebrow">Навигация</span>
          <span className="mobile-menu-index">RPA / 2025</span>
        </div>
        <nav aria-label="Мобильная навигация">
          {navItems.map(([label, href], index) => (
            <a key={href} href={href} onClick={closeMenu}>
              <span>0{index + 1}</span>
              {label}
            </a>
          ))}
        </nav>
        <a className="mobile-social" href="#contacts" onClick={closeMenu}>
          Telegram <Arrow />
        </a>
      </div>

      <main id="top">
        <section className="hero">
          <div className="hero-meta">
            <span>Бутиковое агентство</span>
            <span>Москва · Worldwide</span>
          </div>
          <div className="hero-title">
            <span>Ваша правая рука.</span>
            <span>
              Подобранная с <em>хирургической</em>
            </span>
            <span>точностью.</span>
          </div>
          <div className="hero-footer">
            <p>Подбираем персональных и бизнес-ассистентов. Создаём профессиональное сообщество для тех, кто всегда на шаг впереди.</p>
            <span className="scroll-note">SCROLL TO DISCOVER ↓</span>
          </div>
          <div className="audience-grid">
            <a href="#leaders" className="audience-card audience-red">
              <span className="card-kicker">Для руководителей</span>
              <strong>Я ищу ассистента</strong>
              <Arrow />
            </a>
            <a href="#assistants" className="audience-card audience-dark">
              <span className="card-kicker">Для right hand</span>
              <strong>Я ассистент</strong>
              <Arrow />
            </a>
          </div>
        </section>

        <section className="trust-strip" aria-label="Ключевые преимущества">
          <div className="marquee">
            {[...trustItems, ...trustItems].map((item, index) => (
              <span key={`${item}-${index}`}>
                {item} <b>◆</b>
              </span>
            ))}
          </div>
        </section>

        <section className="section leaders-intro" id="leaders">
          <SectionLabel number="01">Для руководителей</SectionLabel>
          <div className="leaders-grid">
            <div>
              <h2>
                Ошибка в найме ассистента стоит <em>дороже,</em> чем кажется.
              </h2>
              <p className="big-statement">15–25</p>
              <p className="hours-copy">часов в неделю — рутина, которую заберёт правильный ассистент</p>
            </div>
            <div className="leaders-aside">
              <EditorialImage caption="Editorial office portrait · photo placeholder" />
              <blockquote>
                Не HR-воронка. Не база резюме. Мы ищем не любого ассистента, а <em>Вашего.</em>
              </blockquote>
            </div>
          </div>
        </section>

        <section className="section process-section" id="process">
          <SectionLabel number="02">Как мы работаем</SectionLabel>
          <div className="section-heading-row">
            <h2>Точный match — это система, а не случайность.</h2>
            <p>Каждый этап ведёт не к очередному резюме, а к человеку, который впишется в ваш темп и способ мышления.</p>
          </div>
          <div className="timeline">
            {[
              ["Founder diagnostics", "5–7 дней", "Разбираем стиль управления, темп, зоны ответственности и точки перегрузки."],
              ["Search & shortlist", "5–7 дней", "Ищем напрямую в закрытой сети. Проверяем опыт, рекомендации и совместимость."],
              ["Adaptation & support", "30 дней", "Сопровождаем первые недели, собираем обратную связь и остаёмся на связи."],
            ].map(([title, time, copy], index) => (
              <article className="timeline-item" key={title}>
                <div className="timeline-number">0{index + 1}</div>
                <div className="timeline-content">
                  <span>{time}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section pricing-section" id="pricing">
          <SectionLabel number="03">Тарифы</SectionLabel>
          <div className="section-heading-row pricing-heading">
            <h2>Инвестиция в ваше время.</h2>
            <p>Прозрачный формат под разные задачи — от быстрого shortlist до полного сопровождения.</p>
          </div>
          <div className="pricing-grid">
            {pricing.map((plan, index) => (
              <article className={`price-card ${plan.popular ? "popular" : ""}`} key={plan.title}>
                {plan.popular && <span className="popular-label">Выбор основателей</span>}
                <span className="plan-index">0{index + 1}</span>
                <h3>{plan.title}</h3>
                <div className="price">{plan.price}</div>
                <p className="plan-note">{plan.note}</p>
                <div className="plan-list">
                  {plan.includes.map((item) => <span key={item}>+ {item}</span>)}
                  {plan.excludes.map((item) => <span className="excluded" key={item}>– {item}</span>)}
                </div>
                <a className={`button ${plan.popular ? "button-primary" : "button-secondary"}`} href="#request">
                  Оставить заявку <Arrow />
                </a>
              </article>
            ))}
          </div>
          <p className="pricing-footnote">* Финальная стоимость зависит от уровня позиции и географии поиска. Закрепляется до старта.</p>
        </section>

        <section className="request-section" id="request">
          <div className="request-copy">
            <SectionLabel number="04">Заявка</SectionLabel>
            <h2>Верните себе время для главного.</h2>
            <p>Ответим в течение рабочего дня и предложим следующий шаг без долгих презентаций.</p>
            <a className="founder-link" href="#contacts">
              Или напишите основательнице в Telegram <Arrow />
            </a>
          </div>
          <form className="request-form" onSubmit={submitForm}>
            <label>
              <span>Ваше имя</span>
              <input required type="text" placeholder="Как к вам обращаться?" />
            </label>
            <label>
              <span>Телефон или Telegram</span>
              <input required type="text" placeholder="+7 999 000 00 00 / @username" />
            </label>
            <label>
              <span>Какой ассистент нужен?</span>
              <select defaultValue="">
                <option value="" disabled>Выберите специализацию</option>
                <option>Персональный ассистент</option>
                <option>Бизнес-ассистент</option>
                <option>Executive-ассистент</option>
              </select>
            </label>
            <label>
              <span>Комментарий</span>
              <textarea rows={3} placeholder="Коротко о задачах и сроках" />
            </label>
            <button className="button button-primary form-submit" type="submit">
              {submitted ? "Заявка отправлена" : "Отправить заявку"} <Arrow />
            </button>
            <p className="form-legal">Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.</p>
          </form>
        </section>

        <section className="assistant-hero" id="assistants">
          <div className="assistant-hero-inner">
            <SectionLabel number="05">Для ассистентов</SectionLabel>
            <h2>
              Для тех самых <em>right hand.</em> Окружение, рост и свои люди.
            </h2>
            <p>Не «просто помощники». Профессионалы, которые держат бизнес и жизнь руководителя в движении.</p>
          </div>
          <EditorialImage caption="The right hand · editorial image placeholder" className="assistant-image" />
        </section>

        <section className="section community-section" id="community">
          <SectionLabel number="06">Комьюнити и события</SectionLabel>
          <div className="community-grid">
            {[
              ["RED PRADA CLUB", "Закрытое сообщество", "Поддержка, обмен опытом и знакомства с людьми, которые понимают специфику профессии.", "Вступить"],
              ["RED BUSINESS BREAKFAST", "Камерные завтраки", "Разговоры без формальностей о работе, границах, росте и внутренней кухне бизнеса.", "Ближайшая встреча"],
              ["RED EVENTS", "Живые мероприятия", "Практикумы, встречи с экспертами и профессиональные события для нового уровня карьеры.", "Смотреть афишу"],
            ].map(([title, label, copy, action], index) => (
              <article className="community-card" key={title}>
                <span className="card-index">0{index + 1}</span>
                <span className="community-label">{label}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <a href="#events">{action} <Arrow /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="section events-section" id="events">
          <SectionLabel number="07">Ближайшие события</SectionLabel>
          <div className="events-heading">
            <h2>Встречаемся офлайн.<br /><em>И по делу.</em></h2>
            <p>Три ближайших события. Количество мест всегда ограничено — так разговор получается настоящим.</p>
          </div>
          <div className="events-list">
            {events.map((event) => (
              <article className="event-row" key={event.title}>
                <div className="event-date">
                  <strong>{event.day}</strong>
                  <span>{event.month}</span>
                </div>
                <span className="event-city">{event.city}</span>
                <div className="event-name">
                  <h3>{event.title}</h3>
                  <p>{event.type}</p>
                </div>
                <a className="button button-ghost" href="#contacts">Записаться <Arrow /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="career-section">
          <div className="career-intro">
            <SectionLabel number="08">Карьерные услуги</SectionLabel>
            <h2>Карьера, которая соответствует вашему масштабу.</h2>
            <p>Поможем упаковать опыт, увидеть следующую точку роста и попасть в поле зрения сильных руководителей.</p>
          </div>
          <div className="career-cards">
            <article>
              <span>01 / DOCUMENT</span>
              <h3>Resume review</h3>
              <p>Редактура резюме, структура достижений и комментарии от рекрутера агентства.</p>
              <strong>4 900 ₽</strong>
              <a className="button button-secondary" href="#contacts">Купить <Arrow /></a>
            </article>
            <article>
              <span>02 / STRATEGY</span>
              <h3>Career audit</h3>
              <p>Разбор опыта, позиционирования, зарплатной вилки и сценариев карьерного перехода.</p>
              <strong>по запросу</strong>
              <a className="button button-secondary" href="#contacts">Узнать детали <Arrow /></a>
            </article>
            <article className="career-red">
              <span>03 / AGENCY</span>
              <h3>База кандидатов</h3>
              <p>Расскажите о себе — и мы свяжемся, когда появится руководитель, которому нужны именно вы.</p>
              <strong>confidential</strong>
              <a className="button button-light" href="#contacts">Отправить резюме <Arrow /></a>
            </article>
          </div>
        </section>

        <section className="section founder-section">
          <SectionLabel number="09">Founder’s note</SectionLabel>
          <div className="founder-grid">
            <EditorialImage caption="Founder portrait · photo placeholder" className="founder-image" />
            <div className="founder-copy">
              <blockquote>«Сильный ассистент не освобождает календарь. Он освобождает мышление руководителя».</blockquote>
              <div className="signature">Александра Прада</div>
              <p>Основательница RED PRADA ASSIST. Создала агентство после десяти лет работы рядом с предпринимателями — чтобы match между руководителем и его right hand перестал быть лотереей.</p>
              <a href="#contacts">Telegram основательницы <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="reviews-section">
          <div className="reviews-top">
            <SectionLabel number="10">Отзывы</SectionLabel>
            <div className="review-tabs" role="tablist" aria-label="Группы отзывов">
              <button className={reviewType === "leaders" ? "active" : ""} onClick={() => setReviewType("leaders")} role="tab">
                Руководители
              </button>
              <button className={reviewType === "assistants" ? "active" : ""} onClick={() => setReviewType("assistants")} role="tab">
                Ассистенты
              </button>
            </div>
          </div>
          <div className="review-content" role="tabpanel">
            <span className="quote-mark">“</span>
            {reviewType === "leaders" ? (
              <>
                <blockquote>Уже на диагностике стало ясно, что команда понимает задачу глубже, чем «найти человека в календарь». Через 11 дней вышла Аня — и я впервые за год перестал жить в операционке.</blockquote>
                <p>Илья М. · CEO IT-компании, 140 сотрудников</p>
              </>
            ) : (
              <>
                <blockquote>В клубе нет конкуренции и случайных людей. Есть честный разговор, поддержка и ощущение, что твоя профессия наконец-то имеет своё сильное сообщество.</blockquote>
                <p>Мария К. · Executive assistant</p>
              </>
            )}
          </div>
        </section>

        <section className="section faq-section">
          <SectionLabel number="11">FAQ</SectionLabel>
          <div className="faq-grid">
            <h2>Вопросы,<br /><em>которые важны.</em></h2>
            <div className="faq-list">
              {faqItems.map(([question, answer], index) => (
                <article className={`faq-item ${faqOpen === index ? "open" : ""}`} key={question}>
                  <button type="button" aria-expanded={faqOpen === index} onClick={() => setFaqOpen(faqOpen === index ? null : index)}>
                    <span>{question}</span>
                    <b>{faqOpen === index ? "−" : "+"}</b>
                  </button>
                  <div className="faq-answer">
                    <p>{answer}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ui-kit-section">
          <SectionLabel number="12">UI kit / Tilda reference</SectionLabel>
          <div className="kit-header">
            <h2>Visual<br /><em>system.</em></h2>
            <p>Базовые токены и состояния для переноса в Zero Block. Все элементы собраны без сложных наложений.</p>
          </div>
          <div className="kit-colors">
            {[
              ["Milk", "#F5F0EA", "kit-milk"],
              ["Ink", "#111111", "kit-ink"],
              ["Red", "#C8102E", "kit-red"],
              ["Paper", "#FCFAF7", "kit-paper"],
            ].map(([name, hex, className]) => (
              <div className={`color-chip ${className}`} key={name}>
                <strong>{name}</strong><span>{hex}</span>
              </div>
            ))}
          </div>
          <div className="kit-grid">
            <div className="kit-type">
              <span className="kit-label">Typography scale</span>
              <p className="type-display">Display / 120</p>
              <p className="type-heading">Heading / 64</p>
              <p className="type-body">Body / 16 — Manrope keeps practical information direct and clear.</p>
              <p className="type-caption">CAPTION / 10 / 120 TRACKING</p>
            </div>
            <div className="kit-components">
              <span className="kit-label">Buttons & states</span>
              <div className="kit-buttons">
                <button className="button button-primary" type="button">Primary <Arrow /></button>
                <button className="button button-secondary" type="button">Secondary <Arrow /></button>
                <button className="button kit-hover-button" type="button">Hover state <Arrow /></button>
              </div>
              <span className="kit-label">Fields</span>
              <div className="kit-fields">
                <label><span>Default field</span><input placeholder="Ваш ответ" /></label>
                <label className="field-focus"><span>Focus state</span><input defaultValue="Executive assistant" /></label>
              </div>
            </div>
          </div>
          <div className="kit-card-row">
            <article className="kit-card">
              <span>01 / CARD</span>
              <h3>Modular card</h3>
              <p>Подъём на 8 px и красная линия при наведении. Контент остаётся в простом вертикальном потоке.</p>
              <a href="#top">Action <Arrow /></a>
            </article>
            <div className="kit-motion">
              <span className="kit-label">Motion notes</span>
              <ul>
                <li><b>Scroll reveal</b><span>Opacity 0 → 100%, Y 35 → 0</span></li>
                <li><b>Card hover</b><span>Translate Y −8 px, line 0 → 100%</span></li>
                <li><b>FAQ accordion</b><span>Grid rows 0fr → 1fr, 350 ms</span></li>
                <li><b>Trust marquee</b><span>Linear loop, 28 seconds</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <span className="eyebrow">Ваш следующий шаг</span>
          <h2>С какой стороны<br />вы сегодня?</h2>
          <div className="final-actions">
            <a className="button button-light button-large" href="#request">Найти ассистента <Arrow /></a>
            <a className="button button-outline-light button-large" href="#community">Вступить в комьюнити <Arrow /></a>
          </div>
        </section>
      </main>

      <footer id="contacts">
        <div className="footer-top">
          <a className="logo footer-logo" href="#top"><span>RED PRADA</span><small>ASSIST</small></a>
          <p>Люди, на которых<br />можно опереться.</p>
        </div>
        <div className="footer-links">
          <div><span>СВЯЗАТЬСЯ</span><a href="mailto:hello@redprada.ru">hello@redprada.ru</a><a href="#request">Оставить заявку</a></div>
          <div><span>TELEGRAM</span><a href="#contacts">Канал агентства ↗</a><a href="#contacts">Канал для ассистентов ↗</a></div>
          <div><span>SOCIAL</span><a href="#contacts">Instagram* ↗</a><a href="#contacts">Telegram ↗</a></div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 RED PRADA ASSIST</span>
          <a href="#contacts">Политика конфиденциальности</a>
          <span>* Meta признана экстремистской организацией в РФ</span>
        </div>
      </footer>

      <a className="mobile-fixed-cta" href="#request">Найти ассистента <Arrow /></a>
    </div>
  );
}
