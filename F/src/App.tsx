import { FormEvent, ReactNode, useCallback, useEffect, useState } from "react";
import breakfast from "./assets/community-breakfast.png";
import networking from "./assets/community-networking.png";
import assistantWork from "./assets/assistant-work.png";
import founder from "./assets/founder.png";

/* ---------- Контакты и ссылки ---------- */

const LINKS = {
  telegramContact: "https://t.me/pastilaolesya",
  telegramChannel: "https://t.me/redpradaassist",
  instagram: "https://instagram.com/redpradaassist",
  policy: "https://redpradaasistagency.tilda.ws/4",
};

// Демо-видео первого экрана: бесплатный сток Mixkit (лицензия Mixkit Free License),
// подгружается напрямую. Боевое видео заказчицы вставляется уже на Tilda.
// Видео-приветствие кладётся в public/video. Пока файла нет — показывается постер.
const VIDEO = {
  hero: "https://assets.mixkit.co/videos/48636/48636-720.mp4",
  founder: `${import.meta.env.BASE_URL}video/founder.mp4`,
};

/* ---------- Маршруты (три страницы) ---------- */

type Page = "home" | "leaders" | "assistants";

const PAGES: { id: Page; label: string; hash: string }[] = [
  { id: "home", label: "Главная", hash: "#/" },
  { id: "leaders", label: "Руководителям", hash: "#/leaders" },
  { id: "assistants", label: "Ассистентам", hash: "#/assistants" },
];

function pageFromHash(): Page {
  const hash = window.location.hash;
  if (hash.startsWith("#/leaders")) return "leaders";
  if (hash.startsWith("#/assistants")) return "assistants";
  return "home";
}

function hrefFor(page: Page) {
  return PAGES.find((p) => p.id === page)!.hash;
}

/* ---------- Формы ---------- */

type FormKind =
  | "leader"
  | "vacancy"
  | "club"
  | "breakfast"
  | "assistantDay"
  | "diagnostics"
  | "mentoring";

const FORMS: Record<
  FormKind,
  { title: ReactNode; text: string; extra?: { label: string; placeholder: string; options?: string[] }; submit: string }
> = {
  leader: {
    title: <>Обсудим <em>вашу задачу</em></>,
    text: "Оставьте контакты — уточним задачу и предложим подходящий формат подбора.",
    extra: {
      label: "Формат подбора",
      placeholder: "Пока не знаю — помогите выбрать",
      options: ["Пока не знаю — помогите выбрать", "Express Shortlist", "Right Hand", "Inner Circle"],
    },
    submit: "Отправить заявку",
  },
  vacancy: {
    title: <>Разместить <em>вакансию</em></>,
    text: "Опубликуем вакансию в сообществе ассистентов. Отбор кандидатов вы проводите сами.",
    extra: { label: "Кого ищете", placeholder: "Например: личный ассистент, Москва, полный день" },
    submit: "Разместить за 1 000 ₽",
  },
  club: {
    title: <>Заявка в <em>RED PRADA CLUB</em></>,
    text: "Вход в закрытый чат — после одобрения администратора. Мы напишем вам в Telegram.",
    extra: { label: "Где вы сейчас работаете", placeholder: "Например: персональный ассистент CEO" },
    submit: "Подать заявку",
  },
  breakfast: {
    title: <>Business <em>breakfast</em></>,
    text: "Сообщим, когда откроется запись на ближайшую встречу.",
    submit: "Сообщите мне",
  },
  assistantDay: {
    title: <>Assistant <em>Day</em></>,
    text: "Интервью и ваша история в профессии. Расскажите коротко о себе — мы свяжемся.",
    extra: { label: "О чём хотите рассказать", placeholder: "Ваш опыт, кейс, путь в профессии" },
    submit: "Хочу участвовать",
  },
  diagnostics: {
    title: <>Карьерная <em>диагностика</em></>,
    text: "Онлайн, 60 минут с HR. Мы свяжемся и предложим время.",
    extra: { label: "Ваш запрос", placeholder: "Например: хочу перейти в executive-ассистенты" },
    submit: "Записаться — 9 900 ₽",
  },
  mentoring: {
    title: <>Разбор с <em>Олесей</em></>,
    text: "Онлайн, 60 минут, один основной запрос. Мы свяжемся и предложим время.",
    extra: { label: "Ваш запрос", placeholder: "Например: границы с руководителем" },
    submit: "Записаться — 15 000 ₽",
  },
};

type OpenForm = (kind: FormKind, preset?: string) => void;

/* ---------- Мелкие компоненты ---------- */

const Arrow = () => <span className="arrow" aria-hidden="true">→</span>;

function Logo() {
  return (
    <span className="logo">
      RED <em>Prada</em> ASSIST
    </span>
  );
}

function Button({
  children,
  onClick,
  href,
  variant = "red",
  external = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "red" | "white" | "outline" | "outline-light";
  external?: boolean;
}) {
  const className = `btn btn--${variant}`;
  if (href) {
    return (
      <a className={className} href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children} <Arrow />
      </a>
    );
  }
  return (
    <button type="button" className={className} onClick={onClick}>
      {children} <Arrow />
    </button>
  );
}

function TextLink({
  children,
  onClick,
  href,
  external = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  external?: boolean;
}) {
  if (href) {
    return (
      <a className="text-link" href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children} <Arrow />
      </a>
    );
  }
  return (
    <button type="button" className="text-link" onClick={onClick}>
      {children} <Arrow />
    </button>
  );
}

function VideoBlock({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const [missing, setMissing] = useState(false);
  return (
    <div className={`video ${className}`}>
      {missing ? (
        <img src={poster} alt="" />
      ) : (
        <video src={src} poster={poster} autoPlay muted loop playsInline onError={() => setMissing(true)} />
      )}
      {missing && <span className="video__note">Здесь будет видео с мероприятия</span>}
    </div>
  );
}

/* ---------- Шапка и футер ---------- */

function Header({ page }: { page: Page }) {
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [page]);

  return (
    <header className={`header ${open ? "header--open" : ""}`}>
      <a href="#/" className="header__logo" aria-label="RED PRADA ASSIST — на главную">
        <Logo />
      </a>
      <nav className="header__nav" aria-label="Основное меню">
        {PAGES.map((p) => (
          <a key={p.id} href={p.hash} className={p.id === page ? "is-active" : ""} aria-current={p.id === page ? "page" : undefined}>
            {p.label}
          </a>
        ))}
        <a className="header__contact" href={LINKS.telegramContact} target="_blank" rel="noreferrer">
          Связаться в Telegram
        </a>
      </nav>
      <button
        type="button"
        className="burger"
        aria-label={open ? "Закрыть меню" : "Открыть меню"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Logo />
          <p>Подбор ассистентов руководителям и сообщество для ассистентов.</p>
        </div>
        <nav className="footer__col" aria-label="Страницы">
          {PAGES.map((p) => (
            <a key={p.id} href={p.hash}>
              {p.label}
            </a>
          ))}
        </nav>
        <div className="footer__col">
          <a href={LINKS.telegramContact} target="_blank" rel="noreferrer">Написать в Telegram</a>
          <a href={LINKS.telegramChannel} target="_blank" rel="noreferrer">Telegram-канал</a>
          <a href={LINKS.instagram} target="_blank" rel="noreferrer">Instagram*</a>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© 2026 RED PRADA ASSIST</span>
        <a href={LINKS.policy} target="_blank" rel="noreferrer">Политика конфиденциальности</a>
        <span>* Meta признана экстремистской организацией в РФ</span>
      </div>
    </footer>
  );
}

/* ---------- Главная ---------- */

const FORMATS = [
  {
    name: "Express Shortlist",
    price: "49 000 ₽",
    text: "До 3 анкет из готовой базы. Дальнейший отбор — самостоятельно.",
    points: ["3 кандидата из базы агентства", "Короткий комментарий по каждому", "Срок — до 5 рабочих дней"],
  },
  {
    name: "Right Hand",
    price: "99 000 ₽",
    text: "Поиск, интервью и видеовизитка. Сопровождение до выхода.",
    points: ["Поиск под ваши задачи и ритм", "Интервью и видеовизитка кандидата", "Сопровождение до выхода на работу"],
    featured: true,
  },
  {
    name: "Inner Circle",
    price: "от 180 000 ₽",
    text: "Углублённый подбор, адаптация и бесплатная замена.",
    points: ["Глубокая диагностика задач", "Адаптация ассистента", "Бесплатная замена"],
  },
];

const STATS = [
  { value: "300+", label: "ассистентов в сообществе" },
  { value: "120+", label: "подборов для руководителей" },
  { value: "5 дней", label: "до первых кандидатов" },
  { value: "0 ₽", label: "замена в формате Inner Circle" },
];

const REVIEWS = [
  {
    text: "Нашли ассистента за три недели. Мне не пришлось смотреть десятки резюме — пришли два человека, и оба подходили.",
    name: "Андрей",
    role: "собственник бизнеса",
  },
  {
    text: "В клубе я впервые почувствовала, что меня понимают. Здесь можно спросить что угодно и получить ответ от тех, кто уже это проходил.",
    name: "Мария",
    role: "бизнес-ассистент",
  },
  {
    text: "После разбора с Олесей поговорила с руководителем о границах и обязанностях. Работать стало спокойнее.",
    name: "Екатерина",
    role: "персональный ассистент",
  },
];

const CAREER_ROWS = [
  { name: "Карьерная диагностика с HR", text: "Разбор опыта, резюме под роль и текст отклика. Онлайн, 60 минут.", price: "9 900 ₽", kind: "diagnostics" as const },
  { name: "Разбор с основателем Олесей", text: "Работа с руководителем, границы, рост в профессии. Онлайн, 60 минут.", price: "15 000 ₽", kind: "mentoring" as const },
  { name: "Assistant Day", text: "Интервью и ваша история в профессии на площадке сообщества.", price: "по заявке", kind: "assistantDay" as const },
];

const FAQ = [
  {
    q: "Сколько времени занимает подбор?",
    a: "Первых кандидатов показываем в течение 5 рабочих дней. Полный подбор в формате Right Hand обычно занимает 2–4 недели.",
  },
  {
    q: "Что если ассистент не подойдёт?",
    a: "В формате Inner Circle замена бесплатная. В остальных форматах обсуждаем ситуацию индивидуально и помогаем найти решение.",
  },
  {
    q: "Подбираете только персональных ассистентов?",
    a: "Нет, и персональных, и бизнес-ассистентов. Перед поиском разбираем задачи, график и стиль работы руководителя.",
  },
  {
    q: "Как вступить в RED PRADA CLUB?",
    a: "Оставьте заявку — администратор свяжется с вами и пригласит в закрытый чат после короткого знакомства.",
  },
  {
    q: "Можно ли сначала просто задать вопрос?",
    a: "Конечно. Напишите нам в Telegram — ответим и подскажем, какой формат вам подходит.",
  },
];

function Steps() {
  return (
    <ol className="steps">
      <li>
        <b>Знакомимся</b>
        <span>Разбираем ваши задачи, темп и стиль работы.</span>
      </li>
      <li>
        <b>Ищем и проверяем</b>
        <span>Ищем в закрытой сети, проверяем опыт и рекомендации.</span>
      </li>
      <li>
        <b>Сопровождаем</b>
        <span>Помогаем с выходом и первыми неделями работы.</span>
      </li>
    </ol>
  );
}

function FormatsGrid({ openForm }: { openForm: OpenForm }) {
  return (
    <div className="formats">
      {FORMATS.map((f) => (
        <article key={f.name} className={`format ${f.featured ? "format--featured" : ""}`}>
          <h3>{f.name}</h3>
          <b className="format__price">{f.price}</b>
          <p>{f.text}</p>
          <ul>
            {f.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <Button variant={f.featured ? "red" : "outline"} onClick={() => openForm("leader", f.name)}>
            Выбрать
          </Button>
        </article>
      ))}
    </div>
  );
}

function ContactSection() {
  const [sent, setSent] = useState(false);

  return (
    <section className="contact" id="contact">
      <div className="contact__inner">
        <div className="contact__text">
          <h2>
            Оставьте <em>заявку</em>
          </h2>
          <p>Расскажите, кто вы и чем мы можем помочь. Ответим в течение рабочего дня.</p>
          <a className="text-link" href={LINKS.telegramContact} target="_blank" rel="noreferrer">
            Или напишите сразу в Telegram <Arrow />
          </a>
        </div>
        {sent ? (
          <div className="contact__done">
            <h3>Спасибо, заявка принята</h3>
            <p>Мы свяжемся с вами в ближайшее рабочее время.</p>
          </div>
        ) : (
          <form
            className="contact__form"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <fieldset className="contact__role">
              <legend>Я</legend>
              <label>
                <input type="radio" name="role" value="leader" defaultChecked />
                <span>Руководитель — ищу ассистента</span>
              </label>
              <label>
                <input type="radio" name="role" value="assistant" />
                <span>Ассистент — хочу в сообщество</span>
              </label>
            </fieldset>
            <input required name="name" autoComplete="name" placeholder="Имя" aria-label="Имя" />
            <input required name="contact" placeholder="Телефон или @telegram" aria-label="Телефон или Telegram" />
            <button type="submit" className="btn btn--white">
              Отправить заявку <Arrow />
            </button>
            <small>
              Нажимая кнопку, вы соглашаетесь с{" "}
              <a href={LINKS.policy} target="_blank" rel="noreferrer">
                политикой конфиденциальности
              </a>
              .
            </small>
          </form>
        )}
      </div>
    </section>
  );
}

function HomePage({ openForm }: { openForm: OpenForm }) {
  return (
    <>
      <section className="hero">
        <VideoBlock src={VIDEO.hero} poster={networking} className="hero__video" />
        <div className="hero__shade" />
        <div className="hero__content">
          <h1>
            Свои люди. <em>Для руководителей и ассистентов.</em>
          </h1>
          <p>Подбираем ассистентов руководителям. Объединяем ассистентов в&nbsp;профессиональное сообщество.</p>
        </div>
        <div className="hero__doors">
          <a className="door door--red" href={hrefFor("leaders")}>
            <span className="door__label">Руководителям</span>
            <span className="door__text">Подбор персонального и бизнес-ассистента. От&nbsp;49&nbsp;000&nbsp;₽.</span>
            <span className="door__cta">Подобрать ассистента <Arrow /></span>
          </a>
          <a className="door door--white" href={hrefFor("assistants")}>
            <span className="door__label">Ассистентам</span>
            <span className="door__text">Клуб, бизнес-завтраки и помощь с карьерой.</span>
            <span className="door__cta">Присоединиться <Arrow /></span>
          </a>
        </div>
      </section>

      <section className="stats reveal" aria-label="RED PRADA ASSIST в цифрах">
        {STATS.map((s) => (
          <div key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </section>

      <section className="section reveal">
        <div className="section__head">
          <h2 className="section__title">
            Подбор ассистента <em>руководителю</em>
          </h2>
          <p>Находим человека под задачи и ритм руководителя — персонального или бизнес-ассистента.</p>
        </div>
        <Steps />
      </section>

      <section className="section section--tight reveal">
        <FormatsGrid openForm={openForm} />
        <p className="formats__note">
          Хотите отбирать сами?{" "}
          <button type="button" className="inline-link" onClick={() => openForm("vacancy")}>
            Разместите вакансию в сообществе за 1 000 ₽
          </button>
        </p>
      </section>

      <section className="section reveal">
        <h2 className="section__title">
          Что говорят <em>свои</em>
        </h2>
        <div className="reviews">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="review">
              <blockquote>«{r.text}»</blockquote>
              <figcaption>
                <b>{r.name}</b>, {r.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section reveal">
        <div className="section__head">
          <h2 className="section__title">
            Быть среди <em>своих</em>
          </h2>
          <p>Для ассистентов: окружение, живые встречи и поддержка в профессии.</p>
        </div>
        <div className="two-cards">
          <a className="photo-card" href={hrefFor("assistants")}>
            <img src={networking} alt="Встреча участниц RED PRADA CLUB" loading="lazy" />
            <h3>
              RED PRADA <em>CLUB</em>
            </h3>
            <p>Закрытое сообщество ассистентов в Telegram. Вход по заявке.</p>
            <span className="text-link">О клубе <Arrow /></span>
          </a>
          <a className="photo-card" href={hrefFor("assistants")}>
            <img src={breakfast} alt="Бизнес-завтрак ассистентов" loading="lazy" />
            <h3>
              Business <em>breakfast</em>
            </h3>
            <p>Живые встречи и профессиональные знакомства.</p>
            <span className="text-link">О встречах <Arrow /></span>
          </a>
        </div>
      </section>

      <section className="section split reveal">
        <div className="split__head">
          <h2>
            Следующий шаг <em>в профессии</em>
          </h2>
          <p>Индивидуальная помощь ассистентам с карьерой и работой с руководителем.</p>
          <div className="actions">
            <Button href={hrefFor("assistants")}>Всё для ассистентов</Button>
          </div>
        </div>
        <ul className="price-rows">
          {CAREER_ROWS.map((r) => (
            <li key={r.name}>
              <button type="button" className="price-rows__btn" onClick={() => openForm(r.kind)}>
                <strong>{r.name}</strong>
                <span>{r.text}</span>
                <b>{r.price}</b>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <FounderBlock />

      <section className="section faq-section reveal">
        <h2 className="section__title">
          Частые <em>вопросы</em>
        </h2>
        <div className="faq">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <ContactSection />
    </>
  );
}

function FounderBlock() {
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

  return (
    <section className="section founder reveal">
      <div className="founder__media">
        {playing && !missing ? (
          <video src={VIDEO.founder} poster={founder} controls autoPlay playsInline onError={() => setMissing(true)} />
        ) : (
          <>
            <img src={founder} alt="Олеся, основательница RED PRADA ASSIST" loading="lazy" />
            {!missing && (
              <button type="button" className="play" onClick={() => setPlaying(true)} aria-label="Смотреть видео-приветствие">
                <span>▶</span>
              </button>
            )}
            {missing && <span className="video__note">Здесь будет видео-приветствие</span>}
          </>
        )}
      </div>
      <div className="founder__text">
        <h2>
          Привет, я <em>Олеся</em>
        </h2>
        <p>Основательница RED PRADA ASSIST.</p>
        <p>Помогаю руководителям найти своего человека, а ассистентам — окружение и рост в профессии.</p>
        <TextLink href={LINKS.telegramContact} external>
          Написать мне в Telegram
        </TextLink>
      </div>
    </section>
  );
}

/* ---------- Руководителям ---------- */

function LeadersPage({ openForm }: { openForm: OpenForm }) {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero__text">
          <h1>
            Ваш ассистент. Ваш рабочий <em>ритм.</em>
          </h1>
          <p>Подбираем человека под задачи руководителя — персонального или бизнес-ассистента.</p>
          <div className="actions">
            <Button onClick={() => openForm("leader")}>Обсудить задачу</Button>
            <TextLink href={LINKS.telegramContact} external>
              Написать в Telegram
            </TextLink>
          </div>
        </div>
        <img className="page-hero__img" src={assistantWork} alt="Ассистентка за работой" />
      </section>

      <section className="section reveal">
        <h2 className="section__title">
          Как мы <em>работаем</em>
        </h2>
        <Steps />
      </section>

      <section className="section reveal" id="formats">
        <h2 className="section__title">
          Выберите <em>формат</em> подбора
        </h2>
        <FormatsGrid openForm={openForm} />
      </section>

      <section className="section reveal">
        <div className="vacancy">
          <div>
            <h3>Разместить вакансию</h3>
            <p>Для самостоятельного отбора кандидатов: публикуем вакансию в сообществе ассистентов.</p>
          </div>
          <b className="vacancy__price">1 000 ₽</b>
          <Button variant="outline" onClick={() => openForm("vacancy")}>
            Разместить
          </Button>
        </div>
      </section>

      <section className="band">
        <h2>
          Обсудим <em>вашу задачу?</em>
        </h2>
        <div className="actions actions--center">
          <Button variant="white" onClick={() => openForm("leader")}>Оставить заявку</Button>
          <Button variant="outline-light" href={LINKS.telegramContact} external>
            Написать в Telegram
          </Button>
        </div>
      </section>
    </>
  );
}

/* ---------- Ассистентам ---------- */

function AssistantsPage({ openForm }: { openForm: OpenForm }) {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero__text">
          <h1>
            Окружение и поддержка <em>в профессии</em>
          </h1>
          <p>Клуб, живые встречи и помощь с карьерными задачами.</p>
          <div className="actions">
            <Button onClick={() => openForm("club")}>Вступить в клуб</Button>
            <TextLink href={LINKS.telegramChannel} external>
              Открытый Telegram-канал
            </TextLink>
          </div>
        </div>
        <img className="page-hero__img" src={networking} alt="Встреча ассистентов" />
      </section>

      <section className="section offer reveal">
        <div className="offer__text">
          <h2>
            RED PRADA <em>CLUB</em>
          </h2>
          <p>Закрытый чат ассистентов в Telegram. Общение, обмен опытом и профессиональные знакомства.</p>
          <div className="actions">
            <Button onClick={() => openForm("club")}>Подать заявку</Button>
          </div>
          <small>Вход после одобрения администратора.</small>
          <TextLink href={LINKS.telegramChannel} external>
            Новости и анонсы — в открытом канале
          </TextLink>
        </div>
        <div className="offer__facts">
          <div><b>Общение</b><span>Чат с теми, кто понимает специфику профессии</span></div>
          <div><b>Опыт</b><span>Кейсы, советы и поддержка коллег</span></div>
          <div><b>Знакомства</b><span>Профессиональные связи и возможности</span></div>
        </div>
      </section>

      <section className="section offer offer--photo reveal">
        <div className="offer__text">
          <h2>
            Business <em>breakfast</em>
          </h2>
          <p>Знакомимся, обсуждаем профессию и обмениваемся опытом.</p>
          <div className="actions">
            <Button onClick={() => openForm("breakfast")}>Узнать об открытии записи</Button>
          </div>
          <TextLink onClick={() => openForm("assistantDay")}>Assistant Day — интервью и ваша история в профессии</TextLink>
        </div>
        <img src={breakfast} alt="Бизнес-завтрак RED PRADA" loading="lazy" />
      </section>

      <section className="section reveal">
        <h2 className="section__title">
          Ваш следующий <em>профессиональный шаг</em>
        </h2>
        <div className="careers">
          <article className="career">
            <h3>Карьерная диагностика с HR</h3>
            <div className="career__price">
              <b>9 900 ₽</b>
              <span>онлайн · 60 минут</span>
            </div>
            <p>Разбор опыта и подходящих ролей. Резюме под выбранную роль и текст отклика включены.</p>
            <small>Один круг правок.</small>
            <Button onClick={() => openForm("diagnostics")}>Записаться на диагностику</Button>
          </article>
          <article className="career">
            <h3>Индивидуальный разбор с основателем Олесей</h3>
            <div className="career__price">
              <b>15 000 ₽</b>
              <span>онлайн · 60 минут</span>
            </div>
            <p>Работа с руководителем, границы, ответственность и профессиональный рост.</p>
            <small>Один основной запрос.</small>
            <Button onClick={() => openForm("mentoring")}>Записаться на разбор</Button>
          </article>
        </div>
      </section>

      <section className="band">
        <h2>
          Быть среди <em>своих</em>
        </h2>
        <div className="actions actions--center">
          <Button variant="white" onClick={() => openForm("club")}>Вступить в клуб</Button>
          <Button variant="outline-light" href={LINKS.telegramContact} external>
            Задать вопрос
          </Button>
        </div>
      </section>
    </>
  );
}

/* ---------- Модальная форма ---------- */

function FormModal({ kind, preset, close }: { kind: FormKind; preset?: string; close: () => void }) {
  const [sent, setSent] = useState(false);
  const form = FORMS[kind];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [close]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Форма заявки">
      <button type="button" className="modal__backdrop" onClick={close} aria-label="Закрыть" />
      <div className="modal__card">
        <button type="button" className="modal__close" onClick={close} aria-label="Закрыть форму">
          ×
        </button>
        {sent ? (
          <div className="modal__done">
            <h2>
              Спасибо, <em>заявка принята</em>
            </h2>
            <p>Мы свяжемся с вами в ближайшее рабочее время.</p>
            <Button onClick={close}>Вернуться на сайт</Button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h2>{form.title}</h2>
            <p>{form.text}</p>
            <label>
              <span>Имя</span>
              <input required name="name" autoComplete="name" placeholder="Как к вам обращаться" />
            </label>
            <label>
              <span>Телефон или Telegram</span>
              <input required name="contact" placeholder="+7 … или @username" />
            </label>
            {form.extra &&
              (form.extra.options ? (
                <label>
                  <span>{form.extra.label}</span>
                  <select name="extra" defaultValue={preset ?? form.extra.options[0]}>
                    {form.extra.options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
              ) : (
                <label>
                  <span>{form.extra.label}</span>
                  <textarea name="extra" rows={2} placeholder={form.extra.placeholder} />
                </label>
              ))}
            <button type="submit" className="btn btn--red btn--wide">
              {form.submit} <Arrow />
            </button>
            <small className="modal__legal">
              Нажимая кнопку, вы соглашаетесь с{" "}
              <a href={LINKS.policy} target="_blank" rel="noreferrer">
                политикой конфиденциальности
              </a>
              .
            </small>
            <a className="modal__alt" href={LINKS.telegramContact} target="_blank" rel="noreferrer">
              Удобнее сразу в Telegram? Напишите нам <Arrow />
            </a>
          </form>
        )}
      </div>
    </div>
  );
}

/* ---------- Приложение ---------- */

function useReveal(page: Page) {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [page]);
}

export default function App() {
  const [page, setPage] = useState<Page>(pageFromHash);
  const [form, setForm] = useState<{ kind: FormKind; preset?: string } | null>(null);

  useEffect(() => {
    const onHash = () => {
      setPage(pageFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const titles: Record<Page, string> = {
      home: "RED PRADA ASSIST — подбор ассистентов и сообщество",
      leaders: "Руководителям — RED PRADA ASSIST",
      assistants: "Ассистентам — RED PRADA ASSIST",
    };
    document.title = titles[page];
  }, [page]);

  useReveal(page);

  const openForm = useCallback<OpenForm>((kind, preset) => setForm({ kind, preset }), []);
  const closeForm = useCallback(() => setForm(null), []);

  return (
    <div className={`site site--${page}`}>
      <Header page={page} />
      <main>
        {page === "home" && <HomePage openForm={openForm} />}
        {page === "leaders" && <LeadersPage openForm={openForm} />}
        {page === "assistants" && <AssistantsPage openForm={openForm} />}
      </main>
      <Footer />
      {page !== "home" && (
        <button
          type="button"
          className="mobile-cta"
          onClick={() => openForm(page === "leaders" ? "leader" : "club")}
        >
          {page === "leaders" ? "Оставить заявку" : "Вступить в клуб"} <Arrow />
        </button>
      )}
      {form && <FormModal kind={form.kind} preset={form.preset} close={closeForm} />}
    </div>
  );
}
