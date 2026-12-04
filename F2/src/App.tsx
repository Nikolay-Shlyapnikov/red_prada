import { FormEvent, ReactNode, useCallback, useEffect, useState } from "react";
import breakfast from "./assets/community-breakfast.png";
import networking from "./assets/community-networking.png";
import assistantWork from "./assets/assistant-work.png";
import founder from "./assets/founder.png";

/* Вариант F2: язык референса Avant Academy — жирный гротеск заглавными,
   фото и видео во всю ширину, красные плоскости, карточки поверх фото.
   Одна длинная страница с якорями. Демо дизайна: формы никуда не отправляют. */

const LINKS = {
  telegramContact: "https://t.me/pastilaolesya",
  telegramChannel: "https://t.me/redpradaassist",
  instagram: "https://instagram.com/redpradaassist",
  policy: "https://redpradaasistagency.tilda.ws/4",
};

// Демо-видео: бесплатный сток Mixkit. Боевое видео вставляется на Tilda.
const VIDEO = {
  hero: "https://assets.mixkit.co/videos/48636/48636-720.mp4",
  founder: `${import.meta.env.BASE_URL}video/founder.mp4`,
};

const NAV = [
  { href: "#leaders", label: "Руководителям" },
  { href: "#club", label: "Ассистентам" },
  { href: "#events", label: "Встречи" },
  { href: "#founder", label: "Об основателе" },
  { href: "#contact", label: "Контакты" },
];

/* ---------- Формы ---------- */

type FormKind = "leader" | "vacancy" | "club" | "breakfast" | "diagnostics" | "mentoring" | "question";

const FORMS: Record<FormKind, { title: string; text: string; extra?: { label: string; placeholder: string; options?: string[] }; submit: string }> = {
  leader: {
    title: "Подобрать ассистента",
    text: "Оставьте контакт — уточним задачу и предложим формат подбора.",
    extra: {
      label: "Формат",
      placeholder: "",
      options: ["Пока не знаю — помогите выбрать", "Express Shortlist", "Right Hand", "Inner Circle"],
    },
    submit: "Отправить",
  },
  vacancy: {
    title: "Разместить вакансию",
    text: "Опубликуем вакансию в сообществе ассистентов. Отбор — ваш.",
    extra: { label: "Кого ищете", placeholder: "Личный ассистент, Москва, полный день" },
    submit: "Разместить за 1 000 ₽",
  },
  club: {
    title: "Вступить в клуб",
    text: "Вход в закрытый чат — после знакомства с администратором.",
    extra: { label: "Где вы работаете", placeholder: "Например: персональный ассистент CEO" },
    submit: "Подать заявку",
  },
  breakfast: {
    title: "Business breakfast",
    text: "Напишем, когда откроется запись на ближайшую встречу.",
    submit: "Сообщите мне",
  },
  diagnostics: {
    title: "Карьерная диагностика",
    text: "Онлайн, 60 минут с HR. Свяжемся и предложим время.",
    extra: { label: "Ваш запрос", placeholder: "Хочу перейти в executive-ассистенты" },
    submit: "Записаться — 9 900 ₽",
  },
  mentoring: {
    title: "Разбор с Олесей",
    text: "Онлайн, 60 минут, один основной запрос.",
    extra: { label: "Ваш запрос", placeholder: "Границы с руководителем" },
    submit: "Записаться — 15 000 ₽",
  },
  question: {
    title: "Задать вопрос",
    text: "Ответим в течение рабочего дня.",
    extra: { label: "Вопрос", placeholder: "Коротко опишите, что вас интересует" },
    submit: "Отправить",
  },
};

type OpenForm = (kind: FormKind, preset?: string) => void;

/* ---------- Данные (заглушки — заменить на реальные) ---------- */

const FORMATS = [
  {
    name: "Express Shortlist",
    price: "49 000 ₽",
    time: "до 5 дней",
    text: "3 анкеты из базы агентства с комментарием. Дальше отбираете сами.",
    tone: "light",
  },
  {
    name: "Right Hand",
    price: "99 000 ₽",
    time: "2–4 недели",
    text: "Поиск под ваши задачи, интервью, видеовизитка и сопровождение до выхода.",
    tone: "red",
  },
  {
    name: "Inner Circle",
    price: "от 180 000 ₽",
    time: "3–6 недель",
    text: "Глубокая диагностика, адаптация ассистента и бесплатная замена.",
    tone: "dark",
  },
];

const EVENTS = [
  { date: "24.01", title: "Business breakfast", note: "Границы с руководителем" },
  { date: "21.02", title: "Business breakfast", note: "Карьерный рост ассистента" },
  { date: "14.03", title: "Assistant Day", note: "Интервью и истории участниц" },
];

const REVIEWS = [
  { text: "Нашли ассистента за три недели. Пришли два человека — и оба подходили.", name: "Андрей", role: "собственник бизнеса" },
  { text: "В клубе я впервые почувствовала, что меня понимают.", name: "Мария", role: "бизнес-ассистент" },
  { text: "Пришла на завтрак одна, ушла с пятью знакомыми и предложением о работе.", name: "Алина", role: "ассистент руководителя" },
  { text: "После разбора с Олесей поговорила с шефом о границах. Работать стало спокойнее.", name: "Екатерина", role: "персональный ассистент" },
];

const MARQUEE = ["Подбор ассистентов", "RED PRADA CLUB", "Business breakfast", "Assistant Day", "Карьера", "Свои люди"];

/* ---------- Мелочи ---------- */

const Arrow = () => <span className="arrow" aria-hidden="true">→</span>;

function Meta({ items }: { items: string[] }) {
  return (
    <ul className="meta">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

function HeroVideo() {
  const [missing, setMissing] = useState(false);
  return missing ? (
    <img className="hero__media" src={networking} alt="" />
  ) : (
    <video className="hero__media" src={VIDEO.hero} poster={networking} autoPlay muted loop playsInline onError={() => setMissing(true)} />
  );
}

/* ---------- Шапка ---------- */

function Header({ openForm }: { openForm: OpenForm }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${solid || open ? "header--solid" : ""} ${open ? "header--open" : ""}`}>
      <a href="#top" className="logo" onClick={() => setOpen(false)}>
        RED PRADA <span>ASSIST</span>
      </a>
      <nav className="header__nav" aria-label="Меню">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
      </nav>
      <button type="button" className="header__cta" onClick={() => openForm("leader")}>
        Подобрать ассистента <Arrow />
      </button>
      <button type="button" className="burger" aria-label={open ? "Закрыть меню" : "Открыть меню"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span />
        <span />
      </button>
    </header>
  );
}

/* ---------- Страница ---------- */

function Page({ openForm }: { openForm: OpenForm }) {
  const [founderPlay, setFounderPlay] = useState(false);
  const [founderMissing, setFounderMissing] = useState(false);

  return (
    <main id="top">
      {/* 1. Первый экран */}
      <section className="hero">
        <HeroVideo />
        <div className="hero__shade" />
        <h1 className="hero__title">
          Свои
          <br />
          люди.
        </h1>
        <p className="hero__lead">Подбираем ассистентов руководителям. Объединяем ассистентов в сообщество.</p>
        <div className="hero__tiles">
          <a href="#leaders" className="tile tile--red">
            <span>Руководителям</span>
            <b>
              Подобрать
              <br />
              ассистента <Arrow />
            </b>
          </a>
          <a href="#club" className="tile tile--white">
            <span>Ассистентам</span>
            <b>
              Вступить
              <br />в клуб <Arrow />
            </b>
          </a>
        </div>
      </section>

      {/* 2. Бегущая строка */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <span key={k}>
              {MARQUEE.map((m) => (
                <span key={m}>
                  {m} <i>●</i>{" "}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Руководителям: фото + карточка */}
      <section className="stage" id="leaders">
        <img className="stage__photo" src={assistantWork} alt="Ассистентка за работой" loading="lazy" />
        <div className="stage__plane stage__plane--red" />
        <article className="card">
          <Meta items={["Москва и онлайн", "от 5 дней", "от 49 000 ₽"]} />
          <h2>
            Подбор ассистента. <span>Свой человек в вашем ритме.</span>
          </h2>
          <p>
            Персональные и бизнес-ассистенты. Ищем в закрытом сообществе, а не на сайтах вакансий. Проверяем интервью,
            рекомендациями и тестовым заданием. Сопровождаем первые недели.
          </p>
          <div className="card__actions">
            <button type="button" className="btn btn--dark" onClick={() => openForm("leader")}>
              Обсудить задачу <Arrow />
            </button>
            <a className="link" href="#formats">
              Форматы и цены <Arrow />
            </a>
          </div>
        </article>
      </section>

      {/* 4. Форматы */}
      <section className="formats" id="formats">
        <h2 className="mega">
          Три формата <span>подбора</span>
        </h2>
        <div className="formats__grid">
          {FORMATS.map((f) => (
            <article key={f.name} className={`format format--${f.tone}`}>
              <div className="format__top">
                <span>{f.name}</span>
                <span>{f.time}</span>
              </div>
              <b className="format__price">{f.price}</b>
              <p>{f.text}</p>
              <button type="button" onClick={() => openForm("leader", f.name)}>
                Выбрать <Arrow />
              </button>
            </article>
          ))}
        </div>
        <button type="button" className="formats__vacancy" onClick={() => openForm("vacancy")}>
          <span>Хотите отбирать сами?</span>
          <b>
            Вакансия в сообществе — 1 000 ₽ <Arrow />
          </b>
        </button>
      </section>

      {/* 5. Ассистентам: клуб */}
      <section className="stage stage--reverse" id="club">
        <img className="stage__photo" src={networking} alt="Участницы RED PRADA CLUB" loading="lazy" />
        <div className="stage__plane stage__plane--dark" />
        <article className="card">
          <Meta items={["Telegram", "вход по заявке", "300+ участниц"]} />
          <h2>
            RED PRADA CLUB. <span>Закрытое сообщество ассистентов.</span>
          </h2>
          <p>
            Чат с теми, кто понимает профессию. Вакансии от руководителей, эфиры с экспертами, разбор сложных ситуаций и
            живые встречи.
          </p>
          <div className="card__actions">
            <button type="button" className="btn btn--red" onClick={() => openForm("club")}>
              Вступить в клуб <Arrow />
            </button>
            <a className="link" href={LINKS.telegramChannel} target="_blank" rel="noreferrer">
              Открытый канал <Arrow />
            </a>
          </div>
        </article>
      </section>

      {/* 6. Встречи: фото на всю ширину */}
      <section className="events" id="events">
        <img className="events__photo" src={breakfast} alt="Бизнес-завтрак ассистентов" loading="lazy" />
        <div className="events__shade" />
        <h2 className="events__title">
          Business
          <br />
          breakfast
        </h2>
        <article className="events__card">
          <span className="events__label">Ближайшие встречи</span>
          <ul>
            {EVENTS.map((e) => (
              <li key={e.date}>
                <b>{e.date}</b>
                <div>
                  <strong>{e.title}</strong>
                  <span>{e.note}</span>
                </div>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn--red btn--wide" onClick={() => openForm("breakfast")}>
            Записаться <Arrow />
          </button>
        </article>
      </section>

      {/* 7. Карьера */}
      <section className="career" id="career">
        <h2 className="mega mega--light">
          Следующий шаг <span>в профессии</span>
        </h2>
        <div className="career__grid">
          <button type="button" className="career__item" onClick={() => openForm("diagnostics")}>
            <span className="career__meta">Онлайн · 60 минут · с HR</span>
            <b>9 900 ₽</b>
            <strong>Карьерная диагностика</strong>
            <span>Разбор опыта, подходящие роли, резюме и текст отклика.</span>
            <i>
              Записаться <Arrow />
            </i>
          </button>
          <button type="button" className="career__item" onClick={() => openForm("mentoring")}>
            <span className="career__meta">Онлайн · 60 минут · с основателем</span>
            <b>15 000 ₽</b>
            <strong>Разбор с Олесей</strong>
            <span>Работа с руководителем, границы, ответственность и рост.</span>
            <i>
              Записаться <Arrow />
            </i>
          </button>
        </div>
      </section>

      {/* 8. Основатель */}
      <section className="founder" id="founder">
        <div className="founder__media">
          {founderPlay && !founderMissing ? (
            <video src={VIDEO.founder} poster={founder} controls autoPlay playsInline onError={() => setFounderMissing(true)} />
          ) : (
            <>
              <img src={founder} alt="Олеся, основательница RED PRADA ASSIST" loading="lazy" />
              {founderMissing ? (
                <span className="founder__note">Здесь будет видео-приветствие</span>
              ) : (
                <button type="button" className="play" onClick={() => setFounderPlay(true)} aria-label="Смотреть видео-приветствие">
                  ▶
                </button>
              )}
            </>
          )}
        </div>
        <div className="founder__text">
          <h2 className="mega">
            Привет,
            <br />я <span>Олеся</span>
          </h2>
          <p>
            Основательница RED PRADA ASSIST. Сама прошла путь ассистента — и знаю, как важно руководителю найти своего
            человека, а ассистенту — своё окружение.
          </p>
          <a className="link" href={LINKS.telegramContact} target="_blank" rel="noreferrer">
            Написать мне в Telegram <Arrow />
          </a>
        </div>
      </section>

      {/* 9. Отзывы */}
      <section className="reviews">
        <h2 className="mega">
          Говорят <span>свои</span>
        </h2>
        <div className="reviews__row">
          {REVIEWS.map((r) => (
            <figure key={r.name}>
              <blockquote>«{r.text}»</blockquote>
              <figcaption>
                <b>{r.name}</b>
                <span>{r.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 10. Контакт */}
      <Contact openForm={openForm} />
    </main>
  );
}

function Contact({ openForm }: { openForm: OpenForm }) {
  const [sent, setSent] = useState(false);
  return (
    <section className="contact" id="contact">
      <h2 className="contact__title">
        Давайте
        <br />
        знакомиться <Arrow />
      </h2>
      <div className="contact__body">
        {sent ? (
          <p className="contact__done">Спасибо! Ответим в течение рабочего дня.</p>
        ) : (
          <form
            className="contact__form"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="contact__role">
              <label>
                <input type="radio" name="role" defaultChecked />
                <span>Я руководитель</span>
              </label>
              <label>
                <input type="radio" name="role" />
                <span>Я ассистент</span>
              </label>
            </div>
            <input required placeholder="Имя" aria-label="Имя" autoComplete="name" />
            <input required placeholder="Телефон или @telegram" aria-label="Телефон или Telegram" />
            <button type="submit" className="btn btn--white btn--wide">
              Отправить <Arrow />
            </button>
            <small>
              Нажимая кнопку, вы соглашаетесь с{" "}
              <a href={LINKS.policy} target="_blank" rel="noreferrer">
                политикой конфиденциальности
              </a>
            </small>
          </form>
        )}
        <div className="contact__alt">
          <a href={LINKS.telegramContact} target="_blank" rel="noreferrer">
            Telegram <Arrow />
          </a>
          <a href={LINKS.instagram} target="_blank" rel="noreferrer">
            Instagram* <Arrow />
          </a>
          <button type="button" onClick={() => openForm("question")}>
            Задать вопрос <Arrow />
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span className="footer__logo">RED PRADA ASSIST</span>
      <nav>
        {NAV.map((n) => (
          <a key={n.href} href={n.href}>
            {n.label}
          </a>
        ))}
      </nav>
      <div className="footer__bottom">
        <span>© 2026 RED PRADA ASSIST</span>
        <a href={LINKS.policy} target="_blank" rel="noreferrer">
          Политика конфиденциальности
        </a>
        <span>* Meta признана экстремистской организацией в РФ</span>
      </div>
    </footer>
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
    <div className="modal" role="dialog" aria-modal="true" aria-label={form.title}>
      <button type="button" className="modal__backdrop" onClick={close} aria-label="Закрыть" />
      <div className="modal__card">
        <button type="button" className="modal__close" onClick={close} aria-label="Закрыть форму">
          ×
        </button>
        {sent ? (
          <>
            <h2>Спасибо!</h2>
            <p>Заявка принята. Свяжемся в ближайшее рабочее время.</p>
            <button type="button" className="btn btn--red btn--wide" onClick={close}>
              Вернуться на сайт <Arrow />
            </button>
          </>
        ) : (
          <form onSubmit={submit}>
            <h2>{form.title}</h2>
            <p>{form.text}</p>
            <input required placeholder="Имя" aria-label="Имя" autoComplete="name" />
            <input required placeholder="Телефон или @telegram" aria-label="Телефон или Telegram" />
            {form.extra &&
              (form.extra.options ? (
                <select aria-label={form.extra.label} defaultValue={preset ?? form.extra.options[0]}>
                  {form.extra.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : (
                <textarea rows={2} aria-label={form.extra.label} placeholder={form.extra.placeholder} />
              ))}
            <button type="submit" className="btn btn--red btn--wide">
              {form.submit} <Arrow />
            </button>
            <small>
              Нажимая кнопку, вы соглашаетесь с{" "}
              <a href={LINKS.policy} target="_blank" rel="noreferrer">
                политикой конфиденциальности
              </a>
            </small>
          </form>
        )}
      </div>
    </div>
  );
}

/* ---------- Приложение ---------- */

export default function App() {
  const [form, setForm] = useState<{ kind: FormKind; preset?: string } | null>(null);
  const openForm = useCallback<OpenForm>((kind, preset) => setForm({ kind, preset }), []);
  const closeForm = useCallback(() => setForm(null), []);

  useEffect(() => {
    document.title = "RED PRADA ASSIST — подбор ассистентов и сообщество";
  }, []);

  return (
    <>
      <Header openForm={openForm} />
      <Page openForm={openForm} />
      <Footer />
      {form && <FormModal kind={form.kind} preset={form.preset} close={closeForm} />}
    </>
  );
}
