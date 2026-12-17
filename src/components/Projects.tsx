import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from '@/components/icons';
import { trackGoal } from '@/lib/analytics';

type PortfolioProject = {
  id: number;
  title: string;
  url?: string;
  liveUrl?: string;
  items: string[];
  tech: string[];
};

const projects: PortfolioProject[] = [
  {
    id: 1,
    title: 'Yulia Wave — интернет-магазин косметики',
    url: 'yuliawave.com',
    items: [
      'Каталог, корзина и модальные окна на React и TypeScript.',
      'Формы на React Hook Form и Zod. Интеграция REST API.',
      'React-виджеты и инфоблоки 1С-Битрикс. Оптимизация изображений.',
    ],
    tech: ['React', 'TypeScript', 'MUI', 'Bitrix', 'REST API', 'Figma'],
    liveUrl: 'https://yuliawave.com',
  },
  {
    id: 2,
    title: 'FTA45 — сайт автосервиса',
    url: 'fta45.ru',
    items: [
      'Компоненты 1С-Битрикс, мобильное меню и формы связи.',
      'Яндекс.Карты: маршруты, метки и контакты.',
      'Адаптивная вёрстка по Figma. Окружение Docker / WSL2.',
    ],
    tech: ['Bitrix', 'BEM', 'Yandex Maps', 'Docker', 'Figma'],
    liveUrl: 'https://fta45.ru',
  },
  {
    id: 3,
    title: 'Alpine Floor — сеть из 3+ магазинов',
    url: 'alpinefloor.su',
    items: [
      'Дизайн-система на React и MUI для нескольких магазинов.',
      'Яндекс.Карты, слайдеры Swiper и JSON-конфигурация контента.',
      'TypeScript, валидация форм и обёртки для графики.',
    ],
    tech: ['React', 'TypeScript', 'MUI', 'Swiper', 'Yandex Maps', 'JSON'],
    liveUrl: 'https://alpinefloor.su',
  },
  {
    id: 4,
    title: 'Bojeni — интернет-магазин с тёмной темой',
    url: 'bojeni.ru',
    items: [
      'Компоненты 1С-Битрикс, светлая и тёмная темы.',
      'Яндекс.Карты, SVG-иконки и выгрузка PDF из каталога.',
      'Слайдеры Swiper, REST API и инфоблоки.',
    ],
    tech: ['Bitrix', 'Yandex Maps', 'Swiper', 'REST API', 'SVG', 'Figma'],
    liveUrl: 'https://bojeni.ru',
  },
  {
    id: 5,
    title: 'Varde Home — магазин товаров для дома',
    url: 'varde-home.ru',
    items: [
      'Адаптивная вёрстка по Figma на Tailwind CSS.',
      'Слайдер Swiper: стрелки, пагинация и анимации.',
      'SVG-иконки, типографика, шрифты и модальные окна.',
    ],
    tech: ['Tailwind CSS', 'Swiper', 'SVG', 'Figma'],
    liveUrl: 'https://varde-home.ru',
  },
  {
    id: 6,
    title: 'MedStandart — медицинский маркетплейс',
    url: 'medstandart-market.ru',
    items: [
      'Каталог и шаблоны вывода товаров на 1С-Битрикс.',
      'Редактирование товаров, услуг и статей через админку.',
      'Адаптивная вёрстка и Docker-окружение.',
    ],
    tech: ['Bitrix', 'Docker', 'Figma', 'Адаптив'],
    liveUrl: 'https://medstandart-market.ru',
  },
  {
    id: 7,
    title: 'G.Nature — редизайн легаси-сайта',
    url: 'gnature.ru',
    items: [
      'Адаптация шаблонов 1С-Битрикс под новый дизайн.',
      'Переиспользуемые компоненты, адаптивная и кроссбраузерная вёрстка.',
      'Редактируемые текстовые блоки и баннеры.',
    ],
    tech: ['Bitrix', 'Bootstrap', 'PHP', 'Легаси'],
    liveUrl: 'https://gnature.ru',
  },
  {
    id: 8,
    title: 'MaxFootballBot — бот для записи на футбол в MAX',
    items: [
      'Запись на игры, список игроков и история изменений.',
      'Учёт оплат, список должников и журнал ручных операций.',
      'Права админов по чатам. Перенос или отмена отдельной игры.',
    ],
    tech: ['TypeScript', 'Node.js', 'SQLite', 'MAX Bot API'],
  },
];

const caseKeys = ['yulia-wave', 'fta45', 'alpine-floor', 'bojeni', 'varde', 'medstandart', 'gnature', 'maxfootballbot'];
const caseOrder = [6, 5, 1, 2, 3, 4, 7, 8] as const;
const caseDuration = 6_000;
const details: Partial<Record<number, { name: string; category: string; role?: string; visual: string[] }>> = {
  6: {
    name: 'Медстандарт-маркет',
    category: 'Медицинский маркетплейс',
    role: 'Каталог на 1С-Битрикс и шаблоны вывода товаров. Настройка редактирования товаров, услуг и статей в админке.',
    visual: ['Каталог', 'Карточки товаров', 'Управление контентом'],
  },
  5: {
    name: 'Varde Home',
    category: 'Интернет-магазин мебели и света',
    role: 'Адаптивные страницы по Figma. Навигация, пагинация и анимации в Swiper.',
    visual: ['Адаптив', 'Слайдер', 'Типографика'],
  },
  8: {
    name: 'MaxFootballBot',
    category: 'Личный проект · MAX',
    visual: ['Запись на игры', 'Оплаты', 'Права админов'],
  },
};

const cases = caseOrder.map((id) => {
  const project = projects[id - 1];
  const [name, category] = project.title.split(' — ', 2);
  return {
    ...project,
    key: caseKeys[id - 1],
    ...({ name, category, role: undefined, visual: project.tech.slice(0, 3) }),
    ...details[id],
  };
});

const trackProjectClick = (url: string, title: string) => trackGoal('project_click', { url, title });

function ProjectLink({ url, domain, title, tabIndex }: { url: string; domain: string; title: string; tabIndex?: number }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="pf-case-link" tabIndex={tabIndex}
      aria-label={`Открыть ${title} на ${domain} в новой вкладке`}
      onClick={() => trackProjectClick(domain, title)}
    >
      {domain} <ArrowUpRight size={16} aria-hidden />
    </a>
  );
}

function ProjectShowcase() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const clockRef = useRef<{ elapsed: number; last: number | null }>({ elapsed: 0, last: null });
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const [hovering, setHovering] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    const showcase = showcaseRef.current;
    if (!showcase || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.01), { threshold: 0.01 });
    observer.observe(showcase);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const syncVisibility = () => setPageVisible(!document.hidden);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onPreference = (event: MediaQueryListEvent) => { setReducedMotion(event.matches); };
    document.addEventListener('visibilitychange', syncVisibility);
    preference.addEventListener('change', onPreference);
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility);
      preference.removeEventListener('change', onPreference);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || !pageVisible || !inView || hovering || keyboardFocus) return;
    const clock = clockRef.current;
    clock.last = null;
    let frame = 0;
    const update = (now: number) => {
      if (clock.last !== null) clock.elapsed += now - clock.last;
      clock.last = now;
      if (clock.elapsed >= caseDuration) {
        clock.elapsed = 0;
        clock.last = null;
        showcaseRef.current?.style.setProperty('--pf-case-progress', '0');
        setActive((current) => (current + 1) % cases.length);
        return;
      }
      showcaseRef.current?.style.setProperty('--pf-case-progress', String(clock.elapsed / caseDuration));
      frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [active, reducedMotion, pageVisible, inView, hovering, keyboardFocus]);

  const selectCase = useCallback((next: number) => {
    const index = (next + cases.length) % cases.length;
    clockRef.current.elapsed = 0;
    clockRef.current.last = null;
    showcaseRef.current?.style.setProperty('--pf-case-progress', '0');
    setActive(index);
    setAnnouncement(`Проект ${index + 1} из ${cases.length}: ${cases[index].name}`);
  }, []);

  useEffect(() => {
    const openLinkedCase = () => {
      const index = cases.findIndex(c => location.hash === `#work-${c.key}`);
      if (index < 0) return;
      selectCase(index);
      showcaseRef.current?.scrollIntoView({ block: 'start' });
    };
    openLinkedCase();
    window.addEventListener('hashchange', openLinkedCase);
    return () => window.removeEventListener('hashchange', openLinkedCase);
  }, [selectCase]);

  return (
    <div
      ref={showcaseRef}
      className="pf-showcase"
      onPointerEnter={(event) => { if (event.pointerType !== 'touch') setHovering(true); }}
      onPointerLeave={() => setHovering(false)}
      onFocusCapture={(event) => setKeyboardFocus(event.target instanceof HTMLElement && event.target.matches(':focus-visible'))}
      onKeyDownCapture={() => setKeyboardFocus(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false); }}
    >
      <p className="sr-only" aria-live="polite">{announcement}</p>

      <div id="featured-case" className="pf-slide-stack"
        onPointerDown={event => {
          if (event.pointerType === 'touch' && event.isPrimary) {
            swipeStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          }
        }}
        onPointerCancel={() => { swipeStart.current = null; }}
        onPointerUp={event => {
          const start = swipeStart.current;
          if (start?.id !== event.pointerId) return;
          swipeStart.current = null;
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.35) selectCase(active + (dx < 0 ? 1 : -1));
        }}
      >
        {cases.map((project, index) => (
          <article key={project.key} id={`work-${project.key}`} aria-labelledby={`featured-case-${project.key}`} aria-hidden={active !== index || undefined}
              className="pf-case pf-showcase-panel">
            <div className={`pf-case-plate pf-case-plate--${project.key}`}>
              <div className="pf-case-plate-top">
                <span>Кейс / {String(index + 1).padStart(2, '0')}</span><span>{project.category}</span>
              </div>
              <h3 id={`featured-case-${project.key}`}>{project.name}</h3>
              <ul aria-label="Работа в проекте">
                {project.visual.map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
            </div>
            <div className="pf-case-body">
              <p className="pf-kicker">Работы по проекту</p>
              {project.role && <p className="pf-case-role">{project.role}</p>}
              <ul className="pf-row-contributions" aria-label="Работы по проекту">
                {project.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <ul className="pf-tags" aria-label="Технологии">
                {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
              {project.liveUrl && project.url && <ProjectLink url={project.liveUrl} domain={project.url} title={project.name} tabIndex={active === index ? undefined : -1} />}
            </div>
          </article>
        ))}
      </div>
      <div className="pf-showcase-toolbar">
        <span className="pf-showcase-progress" aria-hidden><span /></span>
      </div>
      <div className="pf-showcase-neighbors" role="group" aria-label="Листать проекты">
        {([-1, 1] as const).map(offset => {
          const neighbor = cases[(active + offset + cases.length) % cases.length];
          return (
            <button key={offset} type="button" aria-controls="featured-case" onClick={() => selectCase(active + offset)}>
              <span>{offset < 0 ? '← Предыдущий' : 'Следующий →'}</span>
              <strong>{neighbor.key === 'medstandart' ? 'Медстандарт' : neighbor.name}</strong>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const Projects = () => (
  <section id="projects" aria-labelledby="projects-title" className="pf-projects">
    <div className="pf-wrap">
      <header className="pf-section-heading">
        <div>
          <h2 id="projects-title">Проекты<span aria-hidden>.</span></h2>
        </div>
      </header>

      <ProjectShowcase />

    </div>
  </section>
);

export default Projects;
