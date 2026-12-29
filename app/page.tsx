"use client";

import Image from "next/image";
import {
  useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore,
  type MouseEvent, type TouchEvent,
} from "react";
import { getImageDimensions } from "./image-dimensions";
import {
  aboutParagraphs, CATEGORY_TITLE_KO, experience, featured, filters,
  portfolioCategories, projects, researchHouses, workIndex, type Project,
} from "./portfolio-data";
import "./portfolio.css";

type Lang = "en" | "ko";
type View = "grid" | "list";
const pdf = "/Kim-Dong-Hyeon-A3-Portfolio.pdf";
const email = "ehdgus1213@gmail.com";
const linkedIn = "https://www.linkedin.com/in/dong-hyeon-kim-staycalm";
const pad = (n: number) => String(n).padStart(2, "0");
const title = (project: Project, lang: Lang) => lang === "ko" ? project.titleKo : project.title;
const category = (project: Project, lang: Lang) =>
  lang === "ko" ? CATEGORY_TITLE_KO[project.category.number] : project.category.title;

function Mark() {
  return (
    <svg aria-hidden="true" className="pf-mark" viewBox="0 0 44 40" fill="currentColor">
      <path d="M1 11 20.5 1v8.6L9 15.5V35l-8-4.1zM12 17.5 32 7.2V16l-12 6.1V40l-8-4.1zM23 24.1 43 14v17.2l-8 4.1v-8.5L23 33z" />
    </svg>
  );
}

const icons = {
  prev: <path d="m14.75 5.5-6.5 6.5 6.5 6.5" />,
  next: <path d="m9.25 5.5 6.5 6.5-6.5 6.5" />,
  up: <path d="m5 15 7-7 7 7" />,
  close: <path d="M5 5l14 14M5 19 19 5" />,
  menu: <path d="M1 8h22M1 16h22" />,
  file: <path d="M5 2h9l5 5v15H5z M14 2v6h5M8.5 12h7m-7 4H14" />,
  grid: <path fill="currentColor" stroke="none" d="M2 2h8.5v8.5H2zm11.5 0H22v8.5h-8.5zM2 13.5h8.5V22H2zm11.5 0H22V22h-8.5z" />,
  list: <path strokeWidth="2.2" d="M2 5h20M2 12h20M2 19h20" />,
  expand: <path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6" />,
  globe: <><circle cx="12" cy="12" r="9.5" /><ellipse cx="12" cy="12" rx="4" ry="9.5" /><path d="M2.5 12h19" /></>,
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.65"
      viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg>
  );
}

function PortfolioLink({ lang }: { lang: Lang }) {
  return (
    <a className="pf-pdf" href={pdf} download="KIM-DONG-HYEON-A3-Portfolio.pdf">
      <Icon name="file" />{lang === "ko" ? "포트폴리오 PDF" : "Portfolio PDF"}
    </a>
  );
}

function Header({ lang, switchLang, detail }: {
  lang: Lang; switchLang: () => void; detail: boolean;
}) {
  const ko = lang === "ko";
  const [menu, setMenu] = useState(false);
  const [current, setCurrent] = useState("work");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const trackSection = () => {
      const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setCurrent(detail ? "work" : atEnd || top("contact") < window.innerHeight * .48
        ? "contact" : top("about") < window.innerHeight * .38 ? "about" : "work");
    };
    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    return () => {
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
    };
  }, [detail]);

  useEffect(() => {
    if (!menu) return;
    const dismiss = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [menu]);

  return (
    <header className="pf-header">
      <div className="pf-wrap pf-bar">
        <a href="#top" className="pf-brand" onClick={() => setMenu(false)}>
          <Mark />
          <h1>KIM DONG HYEON</h1>
          <span>{ko ? "공간·전시 디자이너" : "Spatial & Exhibition Designer"}</span>
        </a>
        {menu && <button className="pf-scrim" aria-label={ko ? "메뉴 닫기" : "Close menu"} onClick={() => setMenu(false)} />}
        <nav id="pf-menu" className={menu ? "is-open" : ""} aria-label={ko ? "주 메뉴" : "Main"}>
          {[
            ["work", ko ? "작업" : "Work"],
            ["about", ko ? "소개" : "About"],
            ["contact", ko ? "연락처" : "Contact"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined}
              onClick={() => setMenu(false)}>{label}</a>
          ))}
          <PortfolioLink lang={lang} />
        </nav>
        <button className="pf-language" onClick={switchLang} lang={ko ? "en" : "ko"}
          aria-label={ko ? "Switch to English" : "한국어로 보기"}>
          <Icon name="globe" />{ko ? "EN" : "KO"}
        </button>
        <button ref={toggle} className="pf-menu-toggle" onClick={() => setMenu(!menu)}
          aria-label={ko ? "메뉴" : "Menu"} aria-controls="pf-menu" aria-expanded={menu}>
          <Icon name={menu ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}

function useSwipe(step: (delta: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart(e: TouchEvent) {
      const t = e.touches[0];
      start.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
    },
    onTouchEnd(e: TouchEvent) {
      if (!start.current || e.touches.length) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.current.x, dy = t.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) step(dx < 0 ? 1 : -1);
    },
  };
}

const fullSize = "(min-width: 2000px) 1850px, 94vw";
const gridSize = "(min-width: 2000px) 600px, (min-width: 980px) 30vw, (min-width: 640px) 46vw, 94vw";

function Showcase({ lang, remember }: { lang: Lang; remember: () => void }) {
  const [index, setIndex] = useState(0);
  const total = featured.length;
  const step = (d: number) => setIndex((i) => (i + d + total) % total);
  const swipe = useSwipe(step);
  const { project, position } = featured[index];
  const ko = lang === "ko";
  return (
    <section className="pf-showcase" aria-label={ko ? "대표 프로젝트" : "Featured projects"}
      aria-roledescription={ko ? "슬라이드" : "carousel"}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }} {...swipe}>
      <a href={project.href} onClick={remember} className="pf-feature" data-project={project.id}
        aria-label={`${title(project, lang)} · ${ko ? "프로젝트 보기" : "View project"}`}>
        <Image key={project.id} className="pf-scene" src={project.images[0].src}
          alt="" fill sizes={fullSize} style={{ objectPosition: position }}
          {...(index === 0 ? { preload: true } : { loading: "eager", fetchPriority: "high" })} />
        <div className="pf-caption" aria-live="polite" aria-atomic="true">
          <div className="pf-overline">{ko ? "대표 프로젝트" : "Featured project"}</div>
          <h2 key={project.id}>{title(project, lang)}</h2>
          <p>
            <span>{category(project, lang)}</span>
            {project.gallery.year && (
              <span className="pf-year">
                {project.gallery.year.replace(" - ", " – ").replace("Present", ko ? "현재" : "Present")}
              </span>
            )}
          </p>
        </div>
      </a>
      <div className="pf-control">
        <div className="pf-count" aria-hidden="true">
          {pad(index + 1)}
          <span><i style={{ transform: `scaleX(${(index + 1) / total})` }} /></span>
          {pad(total)}
        </div>
        {[-1, 1].map((d) => (
          <button key={d} type="button" className="pf-circle"
            aria-label={d < 0 ? ko ? "이전 대표작" : "Previous featured project" : ko ? "다음 대표작" : "Next featured project"}
            onClick={() => step(d)}><Icon name={d < 0 ? "prev" : "next"} /></button>
        ))}
      </div>
    </section>
  );
}

function ProjectIndex({ lang, selected, remember }: {
  lang: Lang; selected: string; remember: (id: string) => void;
}) {
  const [view, setView] = useState<View>("grid");
  const ko = lang === "ko";
  const results = selected ? projects.filter((p) => p.category.number === selected) : workIndex;
  const disciplines = ["", ...portfolioCategories.map((c) => c.number)];
  return (
    <section id="work" aria-labelledby="pf-works-title" tabIndex={-1}>
      <div className="pf-tools">
        <h2 id="pf-works-title">{ko ? "프로젝트" : "Projects"}<sup aria-live="polite">{results.length}</sup></h2>
        <nav className="pf-filters" aria-label={ko ? "분야" : "Filter by discipline"}>
          {[disciplines.slice(0, 4), disciplines.slice(4)].map((group) => (
            <div key={group[0]} className="pf-filter-row">
              {group.map((id) => (
                <a key={id} href={id ? `#work/${id}` : "#work"} aria-current={selected === id ? "true" : undefined}>
                  {id ? filters[id][ko ? 1 : 0] : ko ? "전체" : "All"}
                </a>
              ))}
            </div>
          ))}
        </nav>
        <div className="pf-views" role="group" aria-label={ko ? "보기 방식" : "Layout"}>
          {(["grid", "list"] as const).map((mode) =>
            <button key={mode} type="button" aria-pressed={view === mode}
              aria-label={mode === "grid" ? ko ? "사진으로 보기" : "Grid view" : ko ? "목록으로 보기" : "List view"}
              onClick={() => setView(mode)}><Icon name={mode} /></button>
          )}
        </div>
      </div>
      <ul className={`pf-works pf-${view}`}>
        {results.map((p) => (
          <li key={p.id}>
            <a id={`tile-${p.id}`} href={p.href} className="pf-tile"
              onClick={(e) => remember(e.currentTarget.id)}>
              <div className="pf-photo">
                <Image src={p.cover} fill sizes={view === "grid" ? gridSize : "112px"} alt="" />
              </div>
              <div className="pf-tile-title">
                <h3>{title(p, lang)}</h3>
                <span lang={ko ? "en" : "ko"}>{title(p, ko ? "en" : "ko")}</span>
              </div>
              {!selected && <span className="pf-field">{filters[p.category.number][ko ? 1 : 0]}</span>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Daily concept homes get their own strip so they stay visible without flooding the main index.
function ConceptHomes({ lang, remember }: { lang: Lang; remember: (id: string) => void }) {
  const ko = lang === "ko";
  const homes = projects.filter((p) => p.category.number === "07");
  if (!homes.length) return null;
  const dates = new Map(researchHouses.map((h) => [h.id, h.date.replaceAll("-", ".")]));
  return (
    <section id="concept-homes" className="pf-homes" aria-labelledby="pf-homes-title" tabIndex={-1}>
      <div className="pf-homes-head">
        <div>
          <h2 id="pf-homes-title">{ko ? "컨셉 하우스" : "Concept Homes"}<sup>{homes.length}</sup></h2>
          <p>{ko ? "매일 한 채씩 구상하는 집. 공간과 재료, 빛을 직접 설계하고 AI로 시각화합니다."
            : "A new home, conceived every day. I design the space, materials and light, then visualize it with AI."}</p>
        </div>
        <a className="pf-homes-all" href="#work/07">{ko ? "전체 보기" : "View all"}<Icon name="next" /></a>
      </div>
      <ul className="pf-homes-row">
        {homes.slice(0, 12).map((p) => (
          <li key={p.id}>
            <a id={`home-${p.id}`} href={p.href} onClick={(e) => remember(e.currentTarget.id)}>
              <div className="pf-photo"><Image src={p.cover} fill sizes="(min-width: 720px) 22vw, 62vw" alt="" /></div>
              <h3>{title(p, lang)}</h3>
              <span>{dates.get(p.id)}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Profile({ lang }: { lang: Lang }) {
  const ko = lang === "ko";
  return (
    <section id="about" className="pf-section" tabIndex={-1}>
      <div className="pf-profile">
        <h2>{ko ? "소개" : "About"}</h2>
        <div>
          <p>{ko ? "서울을 기반으로 활동하는 공간 디자이너 김동현입니다." : "I’m Kim Dong Hyeon, a spatial designer based in Seoul, South Korea."}</p>
          <p>{aboutParagraphs.slice(1).map((p) => p[lang]).join(" ")}</p>
        </div>
      </div>
      <div id="resume" className="pf-profile" tabIndex={-1}>
        <h2>{ko ? "경력" : "Experience"}</h2>
        <div>
          <ul>
            {experience.map(({ period, role, roleKo, company, companyKo }) => (
              <li key={period}>
                <span>{ko ? period.replace("Present", "현재") : period}</span>
                <strong>{ko ? roleKo : role}</strong>
                {company && <span>{ko ? companyKo : company}</span>}
              </li>
            ))}
          </ul>
          <PortfolioLink lang={lang} />
        </div>
      </div>
    </section>
  );
}

function Footer({ lang }: { lang: Lang }) {
  const ko = lang === "ko";
  return (
    <footer id="contact" tabIndex={-1}>
      <div className="pf-wrap">
        <h2>{ko ? "연락처" : "Contact"}</h2>
        <a className="pf-mail" href={`mailto:${email}`}>{email}</a>
        <div className="pf-social">
          <a href={linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <span>{ko ? "대한민국 서울" : "Seoul, South Korea"}</span>
        </div>
        <div className="pf-bottom">
          <span>© {new Date().getFullYear()} KIM DONG HYEON</span>
          <a href="#top">{ko ? "맨 위로" : "Back to top"}<Icon name="up" /></a>
        </div>
      </div>
    </footer>
  );
}

function ProjectNotes({ project, lang }: { project: Project; lang: Lang }) {
  const ko = lang === "ko", g = project.gallery;
  const film = g.film;
  const paragraphs = ko ? film?.paragraphsKo : film?.paragraphs;
  const question = ko ? film?.closingQuestionKo : film?.closingQuestion;
  const description = ko ? g.descriptionKo : g.description;
  const rows = [
    [ko ? "분야" : "Discipline", category(project, lang)],
    [ko ? "프로젝트 유형" : "Project type", g.scope ? (ko ? project.subtitleKo : project.subtitle) : null],
    [ko ? "제작 분야" : "Production", ko ? film?.categoryKo : film?.category],
    [ko ? "연도" : "Year", ko ? g.year?.replace("Present", "현재") : g.year],
    [ko ? "역할" : "Role", ko ? g.roleKo : g.role],
    [ko ? "장소" : "Location", ko ? g.locationKo : g.location],
    [ko ? "범위" : "Scope", ko ? g.scopeKo : g.scope],
  ].filter(([, value]) => value);
  return (
    <div className="pf-notes">
      <dl>{rows.map(([name, val]) => <div key={name}><dt>{name}</dt><dd>{val}</dd></div>)}</dl>
      <div>
        {description && <p>{description}</p>}
        {paragraphs?.map((p) => <p key={p}>{p}</p>)}
        {question && <blockquote>{question}<br />{ko ? film?.closingAnswerKo : film?.closingAnswer}</blockquote>}
      </div>
    </div>
  );
}

function ImageViewer({ project, start, lang, close }: {
  project: Project; start: number; lang: Lang; close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const image = project.images[index];
  const total = project.images.length;
  const ko = lang === "ko";
  const step = (d: number) => setIndex((i) => (i + d + total) % total);
  const swipe = useSwipe(step);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} className="pf-lightbox" onCancel={close} aria-label={title(project, lang)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }} {...swipe}>
      <div className="pf-light-top">
        <span>{title(project, lang)}</span>
        <button type="button" aria-label={ko ? "닫기" : "Close"} onClick={close}><Icon name="close" /></button>
      </div>
      <div className="pf-light-photo">
        <Image key={image.src} src={image.src} fill loading="eager" sizes="100vw" alt={image.label || title(project, lang)} />
      </div>
      <div className="pf-light-nav">
        {total > 1 && <button className="pf-circle" aria-label={ko ? "이전 사진" : "Previous image"} onClick={() => step(-1)}><Icon name="prev" /></button>}
        <span aria-live="polite">{image.label && `${image.label} · `}{pad(index + 1)} / {pad(total)}</span>
        {total > 1 && <button className="pf-circle" aria-label={ko ? "다음 사진" : "Next image"} onClick={() => step(1)}><Icon name="next" /></button>}
      </div>
    </dialog>
  );
}

type Origin = { hash: string; scrollY: number; focusId: string };

function ProjectDetail({ project, lang, origin }: {
  project: Project; lang: Lang; origin: Origin | null;
}) {
  const [active, setActive] = useState<number | null>(null);
  const ko = lang === "ko";
  const filter = origin ? origin.hash.match(/^#work\/(\d\d)$/)?.[1] : project.category.number;
  const sequence = origin?.focusId === "" ? featured.map((f) => f.project)
    : filter ? projects.filter((p) => p.category.number === filter) : workIndex;
  const next = sequence[(sequence.indexOf(project) + 1) % sequence.length];
  const returnTo = origin?.hash ?? `#work/${project.category.number}`;
  function goBack(event: MouseEvent<HTMLAnchorElement>) {
    if (!origin || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.history.back();
  }

  const picture = (i: number) => {
    const { src, label } = project.images[i];
    const { width, height } = getImageDimensions(src);
    const wide = i % 3 === 0 || (i === project.images.length - 1 && i % 3 === 1);
    return (
      <figure key={src} className={wide ? "pf-wide" : undefined}>
        <button className="pf-enlarge" onClick={() => setActive(i)}
          aria-label={ko ? `${title(project, lang)} 사진 ${i + 1} 확대` : `Enlarge ${title(project, lang)} image ${i + 1}`}>
          <Image src={src} width={width} height={height} alt={label || title(project, lang)}
            loading={i === 0 ? "eager" : "lazy"} sizes={wide ? fullSize : "(min-width: 720px) 46vw, 94vw"} />
          <span><Icon name="expand" /></span>
        </button>
        {label && <figcaption>{label}</figcaption>}
      </figure>
    );
  };

  return (
    <article className="pf-project" tabIndex={-1}>
      <a className="pf-back" href={returnTo || "#top"} onClick={goBack}>
        <Icon name="prev" />{ko ? "돌아가기" : "Back"}
      </a>
      <header>
        <h2>{title(project, lang)}</h2>
        <span lang={ko ? "en" : "ko"}>{title(project, ko ? "en" : "ko")}</span>
      </header>
      {picture(0)}
      <ProjectNotes project={project} lang={lang} />
      {project.images.length > 1 &&
        <div className="pf-gallery">
          {project.images.slice(1).map((_, i) => picture(i + 1))}
        </div>}
      <nav className="pf-more" aria-label={ko ? "다른 프로젝트" : "More projects"}>
        <a href={returnTo || "#top"} onClick={goBack}><Icon name="grid" />{ko ? "돌아가기" : "Back"}</a>
        <a href={next.href} onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          window.location.replace(next.href);
        }}>
          <span>{ko ? "다음 프로젝트" : "Next project"}</span>{title(next, lang)}
        </a>
      </nav>
      {active !== null && <ImageViewer project={project} start={active} lang={lang} close={() => setActive(null)} />}
    </article>
  );
}

function subscribeHash(changed: () => void) {
  window.addEventListener("hashchange", changed);
  return () => window.removeEventListener("hashchange", changed);
}
const currentHash = () => window.location.hash;
const initialHash = () => "";

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const hash = useSyncExternalStore(subscribeHash, currentHash, initialHash);
  const project = projects.find((item) => item.href === hash);
  const [origin, setOrigin] = useState<Origin | null>(null);
  const underlying = project && origin ? origin.hash : hash;
  const selected = portfolioCategories.find((c) => underlying === `#work/${c.number}`)?.number ?? "";
  const currentOrigin = project ? origin : null;
  const previousOrigin = useRef<Origin | null>(null);

  useEffect(() => {
    const restore = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => { history.scrollRestoration = restore; };
  }, []);

  useLayoutEffect(() => {
    const prior = previousOrigin.current;
    previousOrigin.current = currentOrigin;
    const frame = requestAnimationFrame(() => {
      if (!project && prior?.hash === hash) {
        window.scrollTo(0, prior.scrollY);
        const target = prior.focusId ? document.getElementById(prior.focusId) : document.querySelector<HTMLElement>(".pf-feature");
        target?.focus({ preventScroll: true });
        const bounds = target?.getBoundingClientRect();
        if (bounds && (bounds.bottom <= 0 || bounds.top >= window.innerHeight)) {
          target?.scrollIntoView({ block: "center" });
        }
      } else if (project) {
        window.scrollTo(0, 0);
        document.querySelector<HTMLElement>(".pf-project")?.focus({ preventScroll: true });
      } else if (hash && hash !== "#top") {
        const anchor = document.getElementById(hash.startsWith("#work/") ? "work" : hash.slice(1));
        anchor?.scrollIntoView({ block: "start" });
      } else {
        window.scrollTo(0, 0);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, project, currentOrigin]);

  const remember = (focusId: string) => setOrigin({ hash, scrollY: window.scrollY, focusId });

  return (
    <div className="pf" id="top" lang={lang}>
      <Header lang={lang} detail={!!project} switchLang={() => setLang(lang === "en" ? "ko" : "en")} />
      <main className="pf-wrap">
        <div hidden={!!project}>
          <Showcase lang={lang} remember={() => remember("")} />
          <ProjectIndex lang={lang} selected={selected} remember={remember} />
          {selected !== "07" && <ConceptHomes lang={lang} remember={remember} />}
          <Profile lang={lang} />
        </div>
        {project && <ProjectDetail key={project.id} project={project} lang={lang} origin={origin} />}
      </main>
      <Footer lang={lang} />
    </div>
  );
}
