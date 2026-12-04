import { useState } from "react";

const Arrow = () => <span aria-hidden="true">↗</span>;

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.6 4.1 3.7 10.6c-1.1.4-1.1 1.1-.2 1.4l4.3 1.4 1.7 5.2c.2.6.1.8.7.8.5 0 .7-.2 1-.5l2.1-2 4.4 3.2c.8.4 1.4.2 1.6-.8l2.8-13.3c.3-1.2-.4-1.7-1.5-1.3Zm-11.9 9 9.7-6.2c.5-.3.9-.1.5.2l-8 7.2-.3 3.2-1.9-4.4Z" />
  </svg>
);

const MenuIcon = ({ open }: { open: boolean }) => (
  <span className={`menu-icon ${open ? "is-open" : ""}`} aria-hidden="true">
    <i />
    <i />
  </span>
);

const navItems = [
  ["Руководителям", "#leaders"],
  ["Ассистентам", "#assistants"],
  ["Комьюнити и события", "#community"],
  ["Как мы работаем", "#process"],
  ["Тарифы", "#pricing"],
  ["Контакты", "#contacts"],
];

const prices = [
  {
    index: "01",
    name: "Express shortlist",
    price: "49 000 ₽",
    lead: "3 кандидата из базы с комментариями, до 5 рабочих дней.",
    includes: ["Брифинг 60 минут", "3 проверенных профиля", "Комментарии к каждому"],
    excludes: ["Без прямого поиска", "Без сопровождения адаптации"],
  },
  {
    index: "02",
    name: "Match / Right Hand",
    price: "по запросу",
    lead: "Полный подбор под ваш стиль управления и задачи бизнеса.",
    includes: [
      "Founder diagnostics",
      "Прямой поиск и интервью",
      "30 дней адаптации",
      "Гарантия замены",
    ],
    excludes: [],
    popular: true,
  },
  {
    index: "03",
    name: "Replacement",
    price: "от 99 000 ₽",
    lead: "Быстрая замена из проверенной закрытой сети агентства.",
    includes: ["Приоритетный старт", "Проверка рекомендаций", "Экспресс-онбординг"],
    excludes: ["Без расширенной диагностики"],
  },
];

const events = [
  {
    date: "18",
    month: "июня",
    city: "Москва",
    title: "Red Business Breakfast",
    type: "Камерный завтрак · 12 мест",
  },
  {
    date: "27",
    month: "июня",
    city: "Москва",
    title: "Assistant to Partner",
    type: "Public talk · 40 мест",
  },
  {
    date: "05",
    month: "июля",
    city: "Санкт-Петербург",
    title: "Red Summer Meet",
    type: "Networking · 25 мест",
  },
];

const faqs = [
  [
    "Сколько времени занимает подбор?",
    "Обычно от 5 до 14 рабочих дней: срок зависит от уровня позиции, специфики задач и скорости обратной связи.",
  ],
  [
    "Что входит в гарантию замены?",
    "Если сотрудничество не сложилось в гарантийный период, мы проведём повторный поиск без дополнительной оплаты.",
  ],
  [
    "Как проходит оплата?",
    "Условия фиксируются в договоре. Для подбора под ключ оплата проходит в два этапа: старт поиска и выход кандидата.",
  ],
  [
    "Вы проверяете рекомендации?",
    "Да. Мы проверяем рекомендации, мотивацию, релевантный опыт и совместимость со стилем управления руководителя.",
  ],
  [
    "Как вступить в RED PRADA CLUB?",
    "Оставьте заявку: мы познакомимся, уточним ваш опыт и расскажем о ближайшем наборе в закрытое сообщество.",
  ],
  [
    "Можно ли просто попасть в базу кандидатов?",
    "Да. Отправьте резюме через форму — мы свяжемся, когда появится подходящая позиция.",
  ],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [reviewGroup, setReviewGroup] = useState<"leaders" | "assistants">("leaders");

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="header">
        <a className="logo" href="#top" onClick={closeMenu}>
          RED PRADA <b>ASSIST</b>
        </a>
        <nav className="desktop-nav" aria-label="Главная навигация">
          {navItems.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="tg-link" href="#contacts" aria-label="Telegram">
            <TelegramIcon />
          </a>
          <a className="button button-small button-dark desktop-cta" href="#request">
            Найти ассистента
          </a>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Открыть меню"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
        <p className="eyebrow">Навигация</p>
        <nav>
          {navItems.map(([label, href], i) => (
            <a key={href} href={href} onClick={closeMenu}>
              <span>0{i + 1}</span>
              {label}
            </a>
          ))}
        </nav>
        <a className="mobile-menu-contact" href="#contacts" onClick={closeMenu}>
          Telegram <Arrow />
        </a>
      </div>

      <main>
        <section className="hero" id="top">
          <div className="hero-top">
            <div className="hero-kicker">
              Бутиковое агентство <span>Москва · Worldwide</span>
            </div>
            <div className="hero-title">
              <h1>
                Ваша
                <br />
                правая <em>рука.</em>
              </h1>
              <p>
                Подобранная
                <br />с хирургической
                <br />
                точностью.
              </p>
            </div>
            <div className="hero-note">
              Агентство по подбору ассистентов
              <br />и профессиональное сообщество
            </div>
          </div>
          <div className="route-grid">
            <a className="route-card route-dark" href="#leaders">
              <span className="route-label">Для руководителей / 01</span>
              <strong>
                Я ищу
                <br />
                ассистента
              </strong>
              <span className="circle-arrow">
                <Arrow />
              </span>
            </a>
            <a className="route-card route-light" href="#assistants">
              <span className="route-label">Для ассистентов / 02</span>
              <strong>
                Я<br />
                ассистент
              </strong>
              <span className="circle-arrow">
                <Arrow />
              </span>
            </a>
          </div>
        </section>

        <div className="ticker" aria-label="Ключевые преимущества">
          <div className="ticker-track">
            {[0, 1].map((set) => (
              <div className="ticker-set" key={set}>
                <span>5–14 дней от брифа до найма</span>
                <i>◆</i>
                <span>Гарантия замены</span>
                <i>◆</i>
                <span>Закрытая сеть проверенных ассистентов</span>
                <i>◆</i>
                <span>Управленческое решение, а не HR-задача</span>
                <i>◆</i>
              </div>
            ))}
          </div>
        </div>

        <section className="problem section-pad" id="leaders">
          <div className="section-index">01 / Руководителям</div>
          <div className="problem-grid">
            <h2>
              Ошибка в найме
              <br />
              ассистента стоит
              <br />
              <em>дороже,</em> чем кажется.
            </h2>
            <div className="stat-block">
              <div className="stat-number">15–25</div>
              <p>часов в неделю — рутина, которую заберёт правильный ассистент.</p>
            </div>
          </div>
          <div className="manifesto">
            <span>Не HR-воронка.</span>
            <span>Не база резюме.</span>
            <strong>Мы ищем не любого ассистента, а вашего.</strong>
          </div>
        </section>

        <section className="process section-pad" id="process">
          <div className="section-head">
            <div>
              <div className="section-index light">02 / Процесс</div>
              <h2>
                Как мы
                <br />
                <em>работаем</em>
              </h2>
            </div>
            <p>
              Точный процесс без лишнего шума.
              <br />
              Вы участвуете только там, где важен ваш выбор.
            </p>
          </div>
          <div className="timeline">
            {[
              [
                "01",
                "Founder diagnostics",
                "5–7 дней",
                "Разбираем стиль управления, темп, задачи и точки перегрузки.",
              ],
              [
                "02",
                "Search & shortlist",
                "5–7 дней",
                "Идём в прямой поиск, закрытую сеть и проверяем рекомендации.",
              ],
              [
                "03",
                "Adaptation & support",
                "30 дней",
                "Сопровождаем адаптацию, собираем обратную связь и даём гарантию замены.",
              ],
            ].map(([number, title, time, text]) => (
              <article className="timeline-item" key={number}>
                <span className="timeline-number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <span className="time-pill">{time}</span>
                </div>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pricing section-pad" id="pricing">
          <div className="section-head pricing-head">
            <div>
              <div className="section-index">03 / Тарифы</div>
              <h2>
                Цена
                <br />
                <em>точности</em>
              </h2>
            </div>
            <p>
              Выберите скорость и глубину поиска.
              <br />
              Все условия фиксируем до старта.
            </p>
          </div>
          <div className="pricing-grid">
            {prices.map((plan) => (
              <article className={`price-card ${plan.popular ? "featured" : ""}`} key={plan.name}>
                {plan.popular && <span className="popular-tag">Популярный выбор</span>}
                <div className="price-top">
                  <span>{plan.index}</span>
                  <h3>{plan.name}</h3>
                </div>
                <div className="price">{plan.price}</div>
                <p className="price-lead">{plan.lead}</p>
                <div className="feature-list">
                  {plan.includes.map((item) => (
                    <span className="included" key={item}>
                      {item}
                    </span>
                  ))}
                  {plan.excludes.map((item) => (
                    <span className="excluded" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <a
                  className={`button ${plan.popular ? "button-light" : "button-outline"}`}
                  href="#request"
                >
                  Оставить заявку <Arrow />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="request section-pad" id="request">
          <div className="request-copy">
            <div className="section-index light">04 / Оставить заявку</div>
            <h2>
              Начнём
              <br />с <em>разговора.</em>
            </h2>
            <p>15 минут, чтобы понять задачу и предложить следующий шаг.</p>
            <a href="#contacts">
              Или напишите основательнице в Telegram <Arrow />
            </a>
          </div>
          <form className="request-form" onSubmit={(e) => e.preventDefault()}>
            <label>
              Ваше имя
              <input type="text" placeholder="Александр" />
            </label>
            <label>
              Телефон или Telegram
              <input type="text" placeholder="+7 999 000-00-00 / @username" />
            </label>
            <label>
              Какой ассистент нужен
              <select defaultValue="">
                <option value="" disabled>
                  Выберите специализацию
                </option>
                <option>Персональный</option>
                <option>Бизнес</option>
                <option>Executive</option>
              </select>
            </label>
            <label>
              Коротко о задаче
              <textarea placeholder="Задачи, график, город..." rows={3} />
            </label>
            <button className="button button-light" type="submit">
              Отправить заявку <Arrow />
            </button>
            <small>Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.</small>
          </form>
        </section>

        <section className="assistant-intro section-pad" id="assistants">
          <div className="section-index">05 / Ассистентам</div>
          <div className="assistant-title">
            <h2>
              Для тех самых
              <br />
              <em>right hand.</em>
            </h2>
            <p>
              Окружение,
              <br />
              рост и свои люди.
            </p>
          </div>
          <div className="editorial-placeholder tall">
            <span>Editorial image / 01</span>
            <b>
              THE
              <br />
              INNER
              <br />
              CIRCLE
            </b>
            <i>RPA</i>
          </div>
        </section>

        <section className="community section-pad" id="community">
          <div className="section-head">
            <div>
              <div className="section-index light">06 / Комьюнити</div>
              <h2>
                Не нетворкинг.
                <br />
                <em>Свои.</em>
              </h2>
            </div>
          </div>
          <div className="community-grid">
            {[
              [
                "RED PRADA CLUB",
                "Закрытое сообщество",
                "Поддержка, обмен опытом и знакомства с теми, кто понимает вашу работу без объяснений.",
                "Вступить",
              ],
              [
                "RED BUSINESS BREAKFAST",
                "Камерные завтраки",
                "Честные разговоры о карьере, переговорах и работе рядом с первыми лицами.",
                "Ближайшая встреча",
              ],
              [
                "RED EVENTS",
                "Живые события",
                "Профессиональные мероприятия, после которых остаются идеи, контакты и энергия.",
                "Смотреть афишу",
              ],
            ].map(([title, label, text, cta], index) => (
              <article className={`community-card card-${index + 1}`} key={title}>
                <span className="card-sticker">
                  {index === 0 ? "Закрытый клуб" : `0${index + 1}`}
                </span>
                <p>{label}</p>
                <h3>{title}</h3>
                <div className="card-spacer" />
                <p className="card-copy">{text}</p>
                <a href="#events">
                  {cta} <Arrow />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="events section-pad" id="events">
          <div className="section-head">
            <div>
              <div className="section-index">07 / Афиша</div>
              <h2>
                Встречаемся
                <br />
                <em>вживую</em>
              </h2>
            </div>
            <a className="text-link" href="#events">
              Все события <Arrow />
            </a>
          </div>
          <div className="event-list">
            {events.map((event) => (
              <article className="event-card" key={event.title}>
                <div className="event-date">
                  <strong>{event.date}</strong>
                  <span>{event.month}</span>
                </div>
                <div>
                  <span className="event-city">{event.city}</span>
                  <h3>{event.title}</h3>
                  <p>{event.type}</p>
                </div>
                <a
                  className="circle-arrow dark-arrow"
                  href="#contacts"
                  aria-label={`Записаться: ${event.title}`}
                >
                  <Arrow />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="career section-pad">
          <div className="career-title">
            <div className="section-index light">08 / Карьера</div>
            <h2>
              Ваш опыт.
              <br />
              Только <em>громче.</em>
            </h2>
          </div>
          <div className="career-services">
            {[
              [
                "Resume review",
                "4 900 ₽",
                "Редактура резюме, сильная структура и точный язык достижений.",
                "Купить",
              ],
              [
                "Career audit",
                "по запросу",
                "Разбор траектории, позиционирования и следующего карьерного шага.",
                "Купить",
              ],
              [
                "Talent base",
                "бесплатно",
                "Попадите в закрытую базу кандидатов агентства.",
                "Отправить резюме",
              ],
            ].map(([name, price, text, cta], index) => (
              <article key={name}>
                <span>0{index + 1}</span>
                <h3>{name}</h3>
                <strong>{price}</strong>
                <p>{text}</p>
                <a href="#contacts">
                  {cta} <Arrow />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="founder section-pad">
          <div className="founder-image editorial-placeholder">
            <span>Portrait / Founder</span>
            <b>
              RED
              <br />
              MIND.
            </b>
            <i>01</i>
          </div>
          <div className="founder-copy">
            <div className="section-index">09 / Основательница</div>
            <blockquote>
              «Правильный ассистент не разгружает календарь. Он <em>меняет масштаб</em>{" "}
              руководителя».
            </blockquote>
            <p>
              RED PRADA ASSIST вырос из личного опыта работы с первыми лицами и понимания, насколько
              много держится на одном точном совпадении. Мы соединяем сильных руководителей и тех,
              кто умеет быть настоящей right hand.
            </p>
            <strong>Алина Петрова</strong>
            <span>Founder, RED PRADA ASSIST</span>
          </div>
        </section>

        <section className="reviews section-pad">
          <div className="reviews-top">
            <div>
              <div className="section-index light">10 / Отзывы</div>
              <h2>
                Говорят
                <br />
                <em>наши</em>
              </h2>
            </div>
            <div className="review-switch" role="group" aria-label="Группа отзывов">
              <button
                className={reviewGroup === "leaders" ? "active" : ""}
                onClick={() => setReviewGroup("leaders")}
              >
                Руководители
              </button>
              <button
                className={reviewGroup === "assistants" ? "active" : ""}
                onClick={() => setReviewGroup("assistants")}
              >
                Ассистенты
              </button>
            </div>
          </div>
          <div className="review-content">
            <div className="quote-mark">“</div>
            {reviewGroup === "leaders" ? (
              <>
                <blockquote>
                  За десять дней нашли человека, которому я смог передать то, что годами держал
                  только на себе. Главный результат — у меня снова появилось время думать.
                </blockquote>
                <p>Алексей, founder IT-компании</p>
              </>
            ) : (
              <>
                <blockquote>
                  В клубе нет конкуренции и случайных людей. Здесь можно задать сложный вопрос,
                  получить честный ответ и почувствовать, что ты не одна в этой профессии.
                </blockquote>
                <p>Мария, executive assistant</p>
              </>
            )}
          </div>
        </section>

        <section className="faq section-pad">
          <div className="faq-title">
            <div className="section-index">11 / FAQ</div>
            <h2>
              По делу.
              <br />
              <em>Без мелкого шрифта.</em>
            </h2>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <button
                className={`faq-item ${openFaq === index ? "open" : ""}`}
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                key={question}
                aria-expanded={openFaq === index}
              >
                <span className="faq-number">0{index + 1}</span>
                <span className="faq-question">{question}</span>
                <span className="faq-plus">+</span>
                <span className="faq-answer">{answer}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="final-cta section-pad">
          <span className="cta-sticker">Ваш следующий шаг</span>
          <h2>
            Всё начинается
            <br />с точного <em>match.</em>
          </h2>
          <div>
            <a className="button button-dark button-large" href="#request">
              Найти ассистента <Arrow />
            </a>
            <a className="button button-outline-light button-large" href="#community">
              Вступить в комьюнити <Arrow />
            </a>
          </div>
        </section>

        <section className="ui-kit section-pad">
          <div className="section-head">
            <div>
              <div className="section-index">12 / UI-kit</div>
              <h2>
                Визуальная
                <br />
                <em>система</em>
              </h2>
            </div>
            <p>
              Модульная система для переноса
              <br />в Tilda Zero Block.
            </p>
          </div>
          <div className="kit-grid">
            <div className="kit-panel">
              <h3>Color system</h3>
              <div className="swatches">
                <span className="swatch red">#B5001F</span>
                <span className="swatch black">#0D0D0D</span>
                <span className="swatch milk">#FAF7F2</span>
                <span className="swatch grey">#D7D1CA</span>
              </div>
            </div>
            <div className="kit-panel type-panel">
              <h3>Typography</h3>
              <strong>DISPLAY 180 / 0.9</strong>
              <em>Accent italic</em>
              <p>Inter / Body 16 / 1.5 — ясный интерфейсный текст</p>
            </div>
            <div className="kit-panel button-panel">
              <h3>Buttons / hover →</h3>
              <div>
                <button className="button button-dark">
                  Primary <Arrow />
                </button>
                <button className="button button-outline">
                  Secondary <Arrow />
                </button>
                <button className="ghost-button">
                  Ghost <Arrow />
                </button>
              </div>
            </div>
            <div className="kit-panel field-panel">
              <h3>Form fields / focus →</h3>
              <label>
                Label
                <input placeholder="Ваше имя" />
              </label>
              <label>
                Active
                <input className="focused" defaultValue="@username" />
              </label>
            </div>
          </div>
        </section>
      </main>

      <footer id="contacts">
        <div className="footer-top">
          <a className="logo footer-logo" href="#top">
            RED PRADA <b>ASSIST</b>
          </a>
          <p>
            Точные совпадения.
            <br />
            Сильные связи.
          </p>
        </div>
        <div className="footer-grid">
          <div>
            <span>Связаться</span>
            <a href="mailto:hello@redprada.ru">hello@redprada.ru</a>
            <a href="#contacts">
              Telegram агентства <Arrow />
            </a>
          </div>
          <div>
            <span>Соцсети</span>
            <a href="#contacts">
              Telegram · вакансии <Arrow />
            </a>
            <a href="#contacts">
              Instagram* <Arrow />
            </a>
          </div>
          <div>
            <span>Документы</span>
            <a href="#contacts">Политика конфиденциальности</a>
            <a href="#contacts">Оферта</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 RED PRADA ASSIST</span>
          <span>*Принадлежит Meta, признанной экстремистской организацией в РФ</span>
          <a href="#top">Наверх ↑</a>
        </div>
      </footer>

      <a className="mobile-bottom-cta" href="#request">
        Найти ассистента <Arrow />
      </a>
    </div>
  );
}

export default App;
