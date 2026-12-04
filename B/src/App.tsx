import { useState } from "react";

const Arrow = () => <span aria-hidden="true">↗</span>;

const Telegram = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m21 4-3 16-6-4-3 3 1-5 8-7-10 6-5-2L21 4Z" />
  </svg>
);

const Check = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="m4 10 4 4 8-9" />
  </svg>
);

const Cross = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="m5 5 10 10M15 5 5 15" />
  </svg>
);

const SectionTop = ({
  number,
  label,
  dark = false,
}: {
  number: string;
  label: string;
  dark?: boolean;
}) => (
  <div className={`section-top ${dark ? "section-top--dark" : ""}`}>
    <span>{number}</span>
    <span>{label}</span>
  </div>
);

const IconButton = ({ children, label }: { children: React.ReactNode; label: string }) => (
  <button className="icon-button" aria-label={label}>
    {children}
  </button>
);

const Button = ({
  children,
  variant = "primary",
  type = "button",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  type?: "button" | "submit";
}) => (
  <button className={`button button--${variant}`} type={type}>
    <span>{children}</span>
    <Arrow />
  </button>
);

const facts = [
  "5–14 дней от брифа до найма",
  "Гарантия замены",
  "Закрытая сеть проверенных ассистентов",
  "Управленческое решение, а не HR-задача",
];

const steps = [
  {
    no: "01",
    title: "Founder diagnostics",
    time: "5–7 дней",
    text: "Разбираем стиль управления, темп, привычки и точки перегрузки руководителя.",
  },
  {
    no: "02",
    title: "Search & shortlist",
    time: "5–7 дней",
    text: "Ищем напрямую в закрытой сети, проверяем рекомендации и качество мэтча.",
  },
  {
    no: "03",
    title: "Adaptation & support",
    time: "30 дней",
    text: "Сопровождаем адаптацию, собираем обратную связь и даём гарантию замены.",
  },
];

const tariffs = [
  {
    tag: "БЫСТРЫЙ СТАРТ",
    title: "Express shortlist",
    price: "49 000 ₽",
    note: "до 5 рабочих дней",
    list: ["3 кандидата из базы", "Комментарии рекрутера", "Проверенные рекомендации"],
    excluded: "Без индивидуального поиска",
  },
  {
    tag: "ПОПУЛЯРНЫЙ",
    title: "Match / Right Hand",
    price: "По запросу",
    note: "подбор под ключ",
    list: ["Founder diagnostics", "Индивидуальный поиск", "30 дней сопровождения", "Гарантия замены"],
    featured: true,
  },
  {
    tag: "СРОЧНАЯ ЗАМЕНА",
    title: "Replacement",
    price: "от 99 000 ₽",
    note: "приоритетный поиск",
    list: ["Проверенная база", "Срочный shortlist", "Проверка рекомендаций"],
    excluded: "Без карьерного коучинга",
  },
];

const events = [
  { date: "14", month: "ИЮН", city: "МОСКВА", title: "Business breakfast", type: "12 мест · камерная встреча" },
  { date: "27", month: "ИЮН", city: "ONLINE", title: "Assistant Power Hour", type: "Практикум · 90 минут" },
  { date: "05", month: "ИЮЛ", city: "САНКТ-ПЕТЕРБУРГ", title: "Red Networking", type: "Встреча комьюнити" },
];

const faqs = [
  ["Сколько занимает подбор?", "В среднем 5–14 рабочих дней от глубинного брифа до выхода кандидата. Срок зависит от уровня роли и специфики задач."],
  ["Что входит в гарантию замены?", "Если мэтч не сложился в гарантийный период, мы бесплатно проводим повторный поиск по согласованному профилю."],
  ["Как проходит оплата?", "Условия зависят от выбранного тарифа. Для подбора под ключ фиксируем этапы и график оплаты в договоре."],
  ["Вы работаете только в Москве?", "Нет. Мы ведём поиск по России и за рубежом, подбираем ассистентов в офис, гибридно и удалённо."],
  ["Как вступить в RED PRADA CLUB?", "Оставьте короткую заявку. Мы познакомимся, узнаем ваш опыт и отправим условия участия."],
  ["Можно ли просто попасть в базу кандидатов?", "Да. Отправьте резюме через форму — команда свяжется, когда появится подходящая роль."],
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [audience, setAudience] = useState<"leaders" | "assistants">("leaders");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const nav = [
    ["Руководителям", "#leaders"],
    ["Ассистентам", "#assistants"],
    ["Комьюнити и события", "#community"],
    ["Как мы работаем", "#process"],
    ["Тарифы", "#pricing"],
    ["Контакты", "#contacts"],
  ];

  return (
    <div className="site-shell">
      <header className="header">
        <a href="#" className="logo" aria-label="Red Prada Assist — главная">
          <span>RED PRADA</span>
          <small>ASSIST</small>
        </a>
        <nav className="desktop-nav" aria-label="Основная навигация">
          {nav.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="header-cta" href="#brief">Найти ассистента</a>
          <IconButton label="Telegram"><Telegram /></IconButton>
          <button
            className={`burger ${menuOpen ? "burger--open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Открыть меню"
            aria-expanded={menuOpen}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}>
        <div className="mobile-menu__inner">
          <span className="eyebrow">MENU / НАВИГАЦИЯ</span>
          {nav.map(([label, href], i) => (
            <a href={href} onClick={() => setMenuOpen(false)} key={href}>
              <small>0{i + 1}</small>{label}
            </a>
          ))}
          <a className="mobile-menu__tg" href="#">Telegram <Arrow /></a>
        </div>
      </div>

      <main>
        <section className="hero">
          <div className="hero-kicker">
            <span>БУТИКОВОЕ АГЕНТСТВО</span>
            <span>МОСКВА · WORLDWIDE</span>
          </div>
          <h1>Ваша правая рука.<br />Подобранная с <em>хирургической</em><br />точностью.</h1>
          <div className="hero-bottom">
            <p>Подбираем персональных и бизнес-ассистентов. Создаём профессиональное сообщество тех, на ком всё держится.</p>
            <span className="hero-scroll">SCROLL TO MATCH <i>↓</i></span>
          </div>
          <div className="fork-grid">
            <a href="#leaders" className="fork-card fork-card--dark">
              <span className="fork-card__meta">ДЛЯ РУКОВОДИТЕЛЕЙ · 01</span>
              <div><h2>Я ищу<br />ассистента</h2><span className="round-arrow">↗</span></div>
              <p>Найти человека, которому можно доверить больше.</p>
            </a>
            <a href="#assistants" className="fork-card fork-card--red">
              <span className="fork-card__meta">ДЛЯ АССИСТЕНТОВ · 02</span>
              <div><h2>Я<br />ассистент</h2><span className="round-arrow">↗</span></div>
              <p>Комьюнити, события и следующий карьерный шаг.</p>
            </a>
          </div>
        </section>

        <div className="ticker" aria-label="Ключевые преимущества">
          <div className="ticker__track">
            {[...facts, ...facts].map((fact, i) => <span key={i}>{fact}<b>✦</b></span>)}
          </div>
        </div>

        <section className="problem section" id="leaders">
          <SectionTop number="01" label="ПОЧЕМУ RED PRADA ASSIST" />
          <div className="problem-grid">
            <h2>Ошибка в найме ассистента стоит <em>дороже,</em><br />чем кажется.</h2>
            <div className="stat">
              <strong>15–25</strong>
              <div><b>часов в неделю</b><p>рутина, которую заберёт правильный ассистент</p></div>
            </div>
            <div className="manifesto">
              <span>НАШ ПОДХОД</span>
              <p>Не HR-воронка.<br />Не база резюме.<br /><b>Мы ищем не любого ассистента, а вашего.</b></p>
            </div>
          </div>
        </section>

        <section className="process section section--gray" id="process">
          <SectionTop number="02" label="КАК МЫ РАБОТАЕМ" />
          <div className="process-heading">
            <h2>От перегруза —<br />к <em>идеальному мэтчу.</em></h2>
            <p>Три понятных этапа. Один ответственный партнёр. Никакого рекрутингового конвейера.</p>
          </div>
          <div className="timeline">
            {steps.map((step) => (
              <article className="timeline-card" key={step.no}>
                <div className="timeline-card__top"><span>{step.no}</span><b>{step.time}</b></div>
                <div className="timeline-dot" />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pricing section" id="pricing">
          <SectionTop number="03" label="ТАРИФЫ" />
          <div className="section-heading">
            <h2>Выберите глубину<br /><em>нашего участия.</em></h2>
            <p>Стоимость понятна до старта. Без скрытых комиссий и бесконечных согласований.</p>
          </div>
          <div className="pricing-grid">
            {tariffs.map((tariff) => (
              <article className={`price-card ${tariff.featured ? "price-card--featured" : ""}`} key={tariff.title}>
                <span className="price-tag">{tariff.tag}</span>
                <h3>{tariff.title}</h3>
                <div className="price"><strong>{tariff.price}</strong><span>{tariff.note}</span></div>
                <div className="features">
                  {tariff.list.map((item) => <p key={item}><Check />{item}</p>)}
                  {tariff.excluded && <p className="muted"><Cross />{tariff.excluded}</p>}
                </div>
                <Button variant={tariff.featured ? "primary" : "secondary"}>Оставить заявку</Button>
              </article>
            ))}
          </div>
        </section>

        <section className="brief section section--dark" id="brief">
          <SectionTop number="04" label="ОБСУДИТЬ ЗАДАЧУ" dark />
          <div className="brief-grid">
            <div className="brief-copy">
              <h2>Ваш идеальный<br />ассистент уже<br /><em>где-то рядом.</em></h2>
              <p>Расскажите, кого ищете. Вернёмся с уточняющими вопросами в течение рабочего дня.</p>
              <a href="#">Или напишите основательнице в Telegram <Arrow /></a>
            </div>
            <form className="brief-form" onSubmit={(e) => e.preventDefault()}>
              <label>Ваше имя<input type="text" placeholder="Как к вам обращаться?" /></label>
              <label>Телефон или Telegram<input type="text" placeholder="+7 999 000-00-00 / @username" /></label>
              <label>Какой ассистент нужен
                <select defaultValue="">
                  <option value="" disabled>Выберите роль</option>
                  <option>Персональный ассистент</option>
                  <option>Бизнес-ассистент</option>
                  <option>Executive-ассистент</option>
                </select>
              </label>
              <label>Пара слов о задаче<textarea placeholder="Контекст, график, город..." rows={3} /></label>
              <Button type="submit">Отправить заявку</Button>
              <small>Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.</small>
            </form>
          </div>
        </section>

        <section className="assistants-intro" id="assistants">
          <div className="assistants-intro__meta"><span>ДЛЯ АССИСТЕНТОВ</span><span>05 / COMMUNITY</span></div>
          <h2>Для тех самых<br /><em>right hand.</em></h2>
          <div className="assistants-intro__bottom">
            <p>Окружение, рост и свои люди. Место, где вас не нужно объяснять.</p>
            <span className="asterisk">✦</span>
          </div>
        </section>

        <section className="community section" id="community">
          <SectionTop number="05" label="КОМЬЮНИТИ И СОБЫТИЯ" />
          <div className="community-grid">
            <article className="community-card community-card--hero">
              <div className="community-card__no">01</div>
              <span className="pill">CLOSED COMMUNITY</span>
              <div><h3>RED PRADA<br />CLUB</h3><p>Закрытое сообщество ассистентов: поддержка, обмен опытом, знакомства и люди на одной скорости.</p><Button>Вступить</Button></div>
            </article>
            <article className="community-card">
              <div className="community-card__no">02</div>
              <div><h3>RED BUSINESS<br />BREAKFAST</h3><p>Камерные завтраки без случайных людей. Честно говорим о работе, деньгах и росте.</p><Button variant="secondary">Ближайшая встреча</Button></div>
            </article>
            <article className="community-card community-card--photo">
              <div className="photo-placeholder"><span>EDITORIAL / EVENTS</span></div>
              <div className="community-card__no">03</div>
              <div><h3>RED<br />EVENTS</h3><p>Живые профессиональные встречи, лекции и нетворкинг с характером.</p><Button variant="secondary">Смотреть афишу</Button></div>
            </article>
          </div>
        </section>

        <section className="events section section--gray">
          <SectionTop number="06" label="БЛИЖАЙШИЕ СОБЫТИЯ" />
          <div className="section-heading">
            <h2>Встречаемся<br /><em>вживую.</em></h2>
            <p>Маленькие группы, сильная повестка, знакомства, которые остаются после встречи.</p>
          </div>
          <div className="event-list">
            {events.map((event) => (
              <article className="event-row" key={event.date + event.month}>
                <div className="event-date"><strong>{event.date}</strong><span>{event.month}</span></div>
                <span className="event-city">{event.city}</span>
                <div className="event-name"><h3>{event.title}</h3><p>{event.type}</p></div>
                <Button variant="ghost">Записаться</Button>
              </article>
            ))}
          </div>
        </section>

        <section className="career section">
          <SectionTop number="07" label="КАРЬЕРНЫЕ УСЛУГИ" />
          <div className="section-heading">
            <h2>Ваш следующий<br /><em>карьерный ход.</em></h2>
            <p>Без воды и универсальных советов. Только точная обратная связь от тех, кто нанимает ассистентов каждый день.</p>
          </div>
          <div className="career-grid">
            <article><span>01 / CV</span><h3>Resume review</h3><p>Разберём резюме глазами нанимающего руководителя и усилим вашу подачу.</p><div><strong>4 900 ₽</strong><Button variant="secondary">Купить</Button></div></article>
            <article><span>02 / STRATEGY</span><h3>Career audit</h3><p>Определим точку роста, карьерный трек и план действий на ближайшие 90 дней.</p><div><strong>По запросу</strong><Button variant="secondary">Узнать больше</Button></div></article>
            <article className="career-card--red"><span>03 / TALENT POOL</span><h3>Попасть в базу</h3><p>Станьте частью закрытого пула кандидатов агентства и получайте релевантные предложения.</p><div><strong>Бесплатно</strong><Button variant="secondary">Отправить резюме</Button></div></article>
          </div>
        </section>

        <section className="founder section">
          <SectionTop number="08" label="ОСНОВАТЕЛЬНИЦА" />
          <div className="founder-grid">
            <div className="founder-photo"><img src={`${import.meta.env.BASE_URL}founder-editorial.png`} alt="Основательница Red Prada Assist в офисе" /><span>FOUNDER / MOSCOW</span></div>
            <div className="founder-copy">
              <span className="quote-mark">“</span>
              <blockquote>Хороший ассистент не просто освобождает календарь. Он возвращает руководителю <em>пространство думать.</em></blockquote>
              <div className="founder-name"><strong>АЛЕКСАНДРА ПРАДО</strong><span>Основательница RED PRADA ASSIST</span></div>
              <p>Я создала агентство после десяти лет рядом с предпринимателями. Мы видим за навыками человека, а за вакансией — реальный стиль жизни руководителя. Поэтому ищем не «идеальное резюме», а точный рабочий союз.</p>
            </div>
          </div>
        </section>

        <section className="reviews section section--dark">
          <SectionTop number="09" label="ОТЗЫВЫ" dark />
          <div className="reviews-head">
            <h2>Точный мэтч<br /><em>говорит сам.</em></h2>
            <div className="tabs">
              <button className={audience === "leaders" ? "active" : ""} onClick={() => setAudience("leaders")}>Руководители</button>
              <button className={audience === "assistants" ? "active" : ""} onClick={() => setAudience("assistants")}>Ассистенты</button>
            </div>
          </div>
          <div className="review-card">
            <span className="quote-mark">“</span>
            {audience === "leaders" ? (
              <>
                <blockquote>Через две недели я впервые за год ушёл с работы до восьми. Нашли не просто сильного ассистента — нашли человека, который понимает мой темп без лишних слов.</blockquote>
                <div><strong>МИХАИЛ, CEO</strong><span>Fintech · Москва</span></div>
              </>
            ) : (
              <>
                <blockquote>В клубе я перестала чувствовать, что решаю всё одна. Здесь можно честно спросить совет, найти контакт и увидеть следующий карьерный уровень.</blockquote>
                <div><strong>АННА, EXECUTIVE ASSISTANT</strong><span>Tech · Санкт-Петербург</span></div>
              </>
            )}
          </div>
        </section>

        <section className="faq section">
          <SectionTop number="10" label="FAQ" />
          <div className="faq-grid">
            <h2>Коротко<br />о <em>главном.</em></h2>
            <div className="accordion">
              {faqs.map(([q, a], i) => (
                <article className={openFaq === i ? "open" : ""} key={q}>
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>
                    <span><small>0{i + 1}</small>{q}</span><b>{openFaq === i ? "−" : "+"}</b>
                  </button>
                  <div className="faq-answer"><p>{a}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ui-kit section section--gray">
          <SectionTop number="11" label="UI-KIT / DESIGN SYSTEM" />
          <div className="ui-grid">
            <div className="ui-type">
              <span className="ui-label">TYPOGRAPHY</span>
              <div><strong>H1 / 104</strong><h2>Right hand.</h2></div>
              <div><strong>H2 / 64</strong><h3>Точный мэтч</h3></div>
              <div><strong>BODY / 18</strong><p>Современный гротеск, плотный трекинг, ясная иерархия.</p></div>
            </div>
            <div className="ui-assets">
              <span className="ui-label">COLOR</span>
              <div className="swatches">
                <div className="swatch swatch--red"><span>#D0021B</span></div>
                <div className="swatch swatch--black"><span>#1A1A1A</span></div>
                <div className="swatch swatch--gray"><span>#F2F2F2</span></div>
                <div className="swatch swatch--white"><span>#FFFFFF</span></div>
              </div>
              <span className="ui-label">BUTTONS / DEFAULT + HOVER</span>
              <div className="button-showcase"><Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="ghost">Ghost</Button></div>
              <span className="ui-label">FORM FIELDS</span>
              <div className="field-showcase"><input placeholder="Ваше имя" /><input value="Заполненное поле" readOnly /></div>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <span>READY WHEN YOU ARE</span>
          <h2>Найдём правильных<br /><em>друг для друга.</em></h2>
          <div><Button>Найти ассистента</Button><Button variant="secondary">Вступить в комьюнити</Button></div>
        </section>
      </main>

      <footer className="footer" id="contacts">
        <div className="footer-top">
          <a href="#" className="logo logo--footer"><span>RED PRADA</span><small>ASSIST</small></a>
          <p>Бутиковый подбор ассистентов<br />и профессиональное комьюнити.</p>
          <div className="footer-links"><a href="#">Telegram агентства <Arrow /></a><a href="#">Telegram комьюнити <Arrow /></a><a href="#">Instagram* <Arrow /></a></div>
        </div>
        <div className="footer-bottom"><span>© 2025 RED PRADA ASSIST</span><a href="#">Политика конфиденциальности</a><a href="mailto:hello@redprada.ru">hello@redprada.ru</a><span>* Meta признана экстремистской организацией в РФ</span></div>
      </footer>

      <a className="mobile-sticky-cta" href="#brief">Найти ассистента <Arrow /></a>
    </div>
  );
}
