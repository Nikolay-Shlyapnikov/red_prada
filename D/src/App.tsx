import { useEffect, useState } from "react";

const Arrow = () => <span aria-hidden="true">→</span>;

const MenuIcon = ({ open }: { open: boolean }) => (
  <span className={`menu-icon ${open ? "menu-icon--open" : ""}`} aria-hidden="true">
    <i />
    <i />
  </span>
);

const StepIcon = ({ type }: { type: "talk" | "search" | "support" }) => {
  if (type === "talk") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M8 10h32v22H22l-9 7v-7H8V10Z" />
        <path d="M16 18h16M16 24h10" />
      </svg>
    );
  }
  if (type === "search") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="21" cy="21" r="12" />
        <path d="m30 30 10 10M16 21l4 4 7-8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 5 8 12v11c0 10 6 17 16 21 10-4 16-11 16-21V12L24 5Z" />
      <path d="m17 24 5 5 10-11" />
    </svg>
  );
};

const Button = ({
  children,
  variant = "primary",
  type = "button",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  type?: "button" | "submit";
}) => (
  <button className={`button button--${variant}`} type={type}>
    <span>{children}</span>
    <Arrow />
  </button>
);

const Check = () => (
  <svg className="check" viewBox="0 0 20 20" aria-hidden="true">
    <path d="m4 10 4 4 8-9" />
  </svg>
);

const prices = [
  {
    title: "Express shortlist",
    price: "49 000 ₽",
    items: ["3 кандидата из нашей базы", "Комментарии по каждому", "До 5 рабочих дней"],
  },
  {
    title: "Подбор под ключ",
    price: "Цена по запросу",
    items: ["Глубокая диагностика", "Индивидуальный поиск", "30 дней поддержки"],
    featured: true,
  },
  {
    title: "Замена ассистента",
    price: "от 99 000 ₽",
    items: ["Приоритетный поиск", "Проверенные кандидаты", "Быстрый выход на работу"],
  },
];

const assistantCards = [
  {
    title: "Клуб RED PRADA",
    text: "Закрытое сообщество для поддержки, обмена опытом и сильных знакомств.",
    action: "Вступить",
  },
  {
    title: "Бизнес-завтраки и встречи",
    text: "Камерные события о работе, развитии и карьере без случайных людей.",
    action: "Ближайшие встречи",
  },
  {
    title: "Карьера",
    text: "Разбор резюме и карьерный аудит от тех, кто нанимает ассистентов.",
    action: "Подробнее",
  },
];

const faqs = [
  {
    question: "Сколько занимает подбор?",
    answer: "Обычно от 5 до 14 рабочих дней — от первой встречи до выхода подходящего кандидата.",
  },
  {
    question: "Как работает гарантия замены?",
    answer: "Если сотрудничество не сложилось в гарантийный период, мы бесплатно проведём повторный поиск.",
  },
  {
    question: "Как проходит оплата?",
    answer: "Фиксируем стоимость, этапы и график оплаты в договоре до начала работы.",
  },
  {
    question: "Как вступить в клуб?",
    answer: "Оставьте короткую заявку. Мы познакомимся, узнаем ваш опыт и расскажем об условиях участия.",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site">
      <header className="header">
        <div className="header__inner">
          <a className="logo" href="#" aria-label="RED PRADA ASSIST — главная">
            <strong>RED PRADA</strong>
            <span>ASSIST</span>
          </a>
          <nav className="nav" aria-label="Основная навигация">
            <a href="#leaders">Руководителям</a>
            <a href="#assistants">Ассистентам</a>
            <a href="#contacts">Контакты</a>
          </nav>
          <div className="header__actions">
            <a className="header-button" href="#request">Найти ассистента</a>
            <button
              className="menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={menuOpen}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
        <nav className={`mobile-nav ${menuOpen ? "mobile-nav--open" : ""}`} aria-label="Мобильная навигация">
          <a href="#leaders" onClick={closeMenu}>Руководителям</a>
          <a href="#assistants" onClick={closeMenu}>Ассистентам</a>
          <a href="#contacts" onClick={closeMenu}>Контакты</a>
        </nav>
      </header>

      <main>
        <section className="hero reveal">
          <div className="container">
            <div className="hero__copy">
              <h1>Ваша правая рука — подобранная <em>точно</em></h1>
              <p>Подбираем персональных и бизнес-ассистентов. Объединяем ассистентов в сообщество.</p>
            </div>
            <div className="hero__choices">
              <a className="choice choice--red" href="#leaders">
                <span>Я ищу ассистента</span>
                <Arrow />
              </a>
              <a className="choice choice--black" href="#assistants">
                <span>Я ассистент</span>
                <Arrow />
              </a>
            </div>
          </div>
        </section>

        <section className="section section--gray reveal" id="leaders">
          <div className="container">
            <div className="section-heading">
              <h2>Находим ассистента, который подходит именно вам</h2>
              <p>Берём подбор на себя — от первой встречи до уверенного выхода на работу.</p>
            </div>
            <div className="steps">
              <article className="simple-card step-card">
                <StepIcon type="talk" />
                <h3>Знакомимся с вами и задачами</h3>
                <p>Понимаем ваш стиль управления, темп и ожидания.</p>
              </article>
              <article className="simple-card step-card">
                <StepIcon type="search" />
                <h3>Находим и проверяем кандидатов</h3>
                <p>Ищем в закрытой базе и проверяем рекомендации.</p>
              </article>
              <article className="simple-card step-card">
                <StepIcon type="support" />
                <h3>Сопровождаем и даём гарантию</h3>
                <p>Помогаем первые 30 дней и заменим, если мэтч не сложился.</p>
              </article>
            </div>
            <p className="facts">5–14 дней до найма <span>·</span> Гарантия замены <span>·</span> Закрытая база проверенных ассистентов</p>
          </div>
        </section>

        <section className="section reveal" id="pricing">
          <div className="container">
            <div className="section-heading">
              <h2>Выберите формат подбора</h2>
              <p>Понятные условия и стоимость до начала работы.</p>
            </div>
            <div className="price-grid">
              {prices.map((item) => (
                <article className={`simple-card price-card ${item.featured ? "price-card--featured" : ""}`} key={item.title}>
                  {item.featured && <span className="popular">Чаще выбирают</span>}
                  <h3>{item.title}</h3>
                  <strong>{item.price}</strong>
                  <ul>
                    {item.items.map((feature) => <li key={feature}><Check />{feature}</li>)}
                  </ul>
                  <Button variant={item.featured ? "primary" : "secondary"}>Оставить заявку</Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--dark reveal" id="request">
          <div className="container request-layout">
            <div className="request-copy">
              <h2>Расскажите, кого вы ищете</h2>
              <p>Свяжемся в течение рабочего дня и предложим подходящий формат.</p>
              <a href="#">Удобнее в мессенджере? Напишите в Telegram <Arrow /></a>
            </div>
            <form className="request-form" onSubmit={(event) => event.preventDefault()}>
              <label>
                Имя
                <input type="text" placeholder="Как к вам обращаться?" />
              </label>
              <label>
                Телефон или Telegram
                <input type="text" placeholder="+7 999 000-00-00 или @username" />
              </label>
              <label>
                Кого ищете
                <select defaultValue="">
                  <option value="" disabled>Выберите вариант</option>
                  <option>Персонального ассистента</option>
                  <option>Бизнес-ассистента</option>
                  <option>Executive-ассистента</option>
                </select>
              </label>
              <Button type="submit">Отправить</Button>
            </form>
          </div>
        </section>

        <section className="section section--gray reveal" id="assistants">
          <div className="container">
            <div className="section-heading">
              <h2>Для тех самых <em>right hand</em></h2>
              <p>Сообщество, события и поддержка на каждом карьерном этапе.</p>
            </div>
            <div className="assistant-grid">
              {assistantCards.map((card) => (
                <article className="simple-card assistant-card" key={card.title}>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                  <Button variant="secondary">{card.action}</Button>
                </article>
              ))}
            </div>
            <article className="next-event">
              <div className="next-event__date"><strong>14</strong><span>июня</span></div>
              <div className="next-event__copy"><h3>Бизнес-завтрак RED PRADA</h3><p>Москва · камерная встреча на 12 человек</p></div>
              <Button>Записаться</Button>
            </article>
          </div>
        </section>

        <section className="section trust reveal">
          <div className="container">
            <div className="founder">
              <div className="founder__photo">
                <img src={`${import.meta.env.BASE_URL}founder-editorial.png`} alt="Основательница RED PRADA ASSIST в офисе" />
              </div>
              <div className="founder__copy">
                <h2>Мы ищем не просто сотрудника. Мы ищем вашего человека.</h2>
                <p>RED PRADA ASSIST вырос из десяти лет работы рядом с предпринимателями. Мы понимаем, как много зависит от человека справа — поэтому смотрим глубже резюме и навыков.</p>
                <p><strong>Александра Прадо</strong><br />Основательница RED PRADA ASSIST</p>
              </div>
            </div>

            <div className="reviews">
              <blockquote>
                <p>«Через две недели я впервые за год ушёл с работы до восьми. Нашли человека, который понимает мой темп без лишних слов».</p>
                <cite>Михаил, CEO fintech-компании</cite>
              </blockquote>
              <blockquote>
                <p>«В клубе я нашла людей, которым не нужно объяснять специфику нашей работы. Это настоящее профессиональное окружение».</p>
                <cite>Анна, executive-ассистент</cite>
              </blockquote>
            </div>

            <div className="faq">
              <h2>Частые вопросы</h2>
              <div className="accordion">
                {faqs.map((item, index) => (
                  <article className={openFaq === index ? "accordion__item accordion__item--open" : "accordion__item"} key={item.question}>
                    <button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}>
                      <span>{item.question}</span>
                      <i aria-hidden="true">{openFaq === index ? "−" : "+"}</i>
                    </button>
                    <div className="accordion__answer"><p>{item.answer}</p></div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="final reveal">
          <div className="container">
            <h2>С какой вы стороны?</h2>
            <div className="final__actions">
              <a className="final-button final-button--dark" href="#request">Найти ассистента <Arrow /></a>
              <a className="final-button final-button--light" href="#assistants">Вступить в сообщество <Arrow /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="contacts">
        <div className="container footer__inner">
          <a className="logo logo--footer" href="#"><strong>RED PRADA</strong><span>ASSIST</span></a>
          <nav aria-label="Ссылки в подвале">
            <a href="#">Telegram</a>
            <a href="#">Instagram*</a>
            <a href="#">Политика конфиденциальности</a>
          </nav>
          <p>© 2025 RED PRADA ASSIST</p>
        </div>
      </footer>

      <a className="mobile-cta" href="#request">Найти ассистента <Arrow /></a>
    </div>
  );
}
