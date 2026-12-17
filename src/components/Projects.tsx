import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from '@/components/icons';
import { trackGoal } from '@/lib/analytics';

const projects = [
  {
    id: 1,
    title: 'Yulia Wave — интернет-магазин косметики',
    url: 'yuliawave.com',
    items: [
      'React + TypeScript: каталог, корзина, модалки — вёрстка по макетам Figma.',
      'Формы с React Hook Form и Zod, интеграция REST API, оптимизация изображений.',
      'React-виджеты в Bitrix: инфоблоки, свойства, вывод контента из админки.',
    ],
    tech: ['React', 'TypeScript', 'MUI', 'Bitrix', 'REST API', 'Figma'],
    liveUrl: 'https://yuliawave.com',
  },
  {
    id: 2,
    title: 'FTA45 — сайт автосервиса',
    url: 'fta45.ru',
    items: [
      'Bitrix: кастомные компоненты, бургер-меню, модальные формы обратной связи.',
      'Яндекс.Карты: маршруты, метки, контактная информация на карте.',
      'Адаптивная вёрстка по Figma, локальная разработка в Docker / WSL2.',
    ],
    tech: ['Bitrix', 'BEM', 'Yandex Maps', 'Docker', 'Figma'],
    liveUrl: 'https://fta45.ru',
  },
  {
    id: 3,
    title: 'Alpine Floor — сеть из 3+ магазинов',
    url: 'alpinefloor.su',
    items: [
      'React + MUI: единая дизайн-система для нескольких доменов, табы и модалки.',
      'Карта магазинов на Яндекс.Картах, Swiper, JSON-конфиг для контента без правки кода.',
      'TypeScript, валидация форм, кастомные обёртки для графики.',
    ],
    tech: ['React', 'TypeScript', 'MUI', 'Swiper', 'Yandex Maps', 'JSON'],
    liveUrl: 'https://alpinefloor.su',
  },
  {
    id: 4,
    title: 'Bojeni — интернет-магазин с тёмной темой',
    url: 'bojeni.ru',
    items: [
      'Bitrix: кастомные компоненты, светлая и тёмная тема интерфейса.',
      'Яндекс.Карты в модалках, SVG-иконки, выгрузка PDF из каталога.',
      'Swiper, REST API, настройка инфоблоков и свойств в админке.',
    ],
    tech: ['Bitrix', 'Yandex Maps', 'Swiper', 'REST API', 'SVG', 'Figma'],
    liveUrl: 'https://bojeni.ru',
  },
  {
    id: 5,
    title: 'Varde Home — магазин товаров для дома',
    url: 'varde-home.ru',
    items: [
      'Tailwind CSS: pixel-perfect вёрстка по Figma, кастомные шрифты.',
      'Полностью переработанный Swiper: стрелки, пагинация, анимации.',
      'SVG-иконки, типографика текстовых страниц, модальные окна.',
    ],
    tech: ['Tailwind CSS', 'Swiper', 'SVG', 'Figma'],
    liveUrl: 'https://varde-home.ru',
  },
  {
    id: 6,
    title: 'MedStandart — медицинский маркетплейс',
    url: 'medstandart-market.ru',
    items: [
      'Bitrix: кастомный каталог, шаблоны для нестандартных выводов товаров.',
      'Самостоятельное наполнение контента через админку: товары, услуги, статьи.',
      'Docker-окружение для сборки и развёртывания, адаптивная вёрстка.',
    ],
    tech: ['Bitrix', 'Docker', 'Figma', 'Адаптив'],
    liveUrl: 'https://medstandart-market.ru',
  },
  {
    id: 7,
    title: 'G.Nature — редизайн легаси-сайта',
    url: 'gnature.ru',
    items: [
      'Адаптация старых Bitrix-шаблонов под новый дизайн без полного переписывания.',
      'Переиспользуемые компоненты, кроссбраузерная и адаптивная вёрстка.',
      'Кастомные блоки для текстов и баннеров — правки без деплоя.',
    ],
    tech: ['Bitrix', 'Bootstrap', 'PHP', 'Легаси'],
    liveUrl: 'https://gnature.ru',
  },
];

const caseKeys = ['yulia-wave', 'fta45', 'alpine-floor', 'bojeni', 'varde', 'medstandart', 'gnature'];
const caseOrder = [6, 5, 1, 2, 3, 4, 7] as const;
const caseDuration = 6_000;
const details: Record<number, { name: string; category: string; role: string; visual: string[] }> = {
  6: {
    name: 'Медстандарт-маркет',
    category: 'Медицинский маркетплейс',
    role: 'Разработал нестандартные шаблоны каталога на 1С-Битрикс. Настроил редактирование товаров, услуг и статей через админку.',
    visual: ['Каталог', 'Карточки товаров', 'Управление контентом'],
  },
  5: {
    name: 'Varde Home',
    category: 'Интернет-магазин мебели и света',
    role: 'Сверстал адаптивные страницы по Figma и переработал слайдер Swiper: навигацию, пагинацию и анимации.',
    visual: ['Адаптив', 'Слайдер', 'Типографика'],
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

function ProjectLink({ url, domain, title }: { url: string; domain: string; title: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="pf-case-link"
      aria-label={`Открыть ${title} на ${domain} в новой вкладке`}
      onClick={() => trackProjectClick(domain, title)}
    >
      {domain} <ArrowUpRight size={16} aria-hidden />
    </a>
  );
}

function ProjectShowcase() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<{ elapsed: number; last: number | null }>({ elapsed: 0, last: null });
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const [hovering, setHovering] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [announcement, setAnnouncement] = useState('');
  const project = cases[active];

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
    const onPreference = (event: MediaQueryListEvent) => { if (event.matches) setPaused(true); };
    document.addEventListener('visibilitychange', syncVisibility);
    preference.addEventListener('change', onPreference);
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility);
      preference.removeEventListener('change', onPreference);
    };
  }, []);

  useEffect(() => {
    if (paused || !pageVisible || !inView || hovering || keyboardFocus) return;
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
  }, [active, paused, pageVisible, inView, hovering, keyboardFocus]);

  const selectCase = (next: number) => {
    const index = (next + cases.length) % cases.length;
    clockRef.current.elapsed = 0;
    clockRef.current.last = null;
    showcaseRef.current?.style.setProperty('--pf-case-progress', '0');
    setActive(index);
    setAnnouncement(`Проект ${index + 1} из ${cases.length}: ${cases[index].name}`);
  };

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
      <div className="pf-showcase-toolbar">
        <p>Кейс {String(active + 1).padStart(2, '0')} / {String(cases.length).padStart(2, '0')}</p>
        <div className="pf-showcase-buttons" aria-label="Управление показом">
          <button type="button" onClick={() => selectCase(active - 1)} aria-label="Предыдущий проект">←</button>
          <button type="button" onClick={() => selectCase(active + 1)} aria-label="Следующий проект">→</button>
          <button type="button" onClick={() => setPaused((current) => !current)}>
            {paused ? 'Пуск' : 'Пауза'}
          </button>
        </div>
      </div>
      <ul className="pf-showcase-selectors" aria-label="Выбрать проект">
        {cases.map((item, index) => (
          <li key={item.key}>
            <button type="button" aria-controls="featured-case" aria-current={index === active ? 'true' : undefined}
              className={index < active ? 'pf-showcase-select pf-showcase-select--completed' : 'pf-showcase-select'}
              onClick={() => selectCase(index)}
            >
              <span className="pf-showcase-select-number" aria-hidden>{String(index + 1).padStart(2, '0')}</span>
              <span className="pf-showcase-select-name">{item.key === 'medstandart' ? 'Медстандарт' : item.name}</span>
              <span className="pf-showcase-progress" aria-hidden><span /></span>
            </button>
          </li>
        ))}
      </ul>
      <p className="sr-only" aria-live="polite">{announcement}</p>

      <article id="featured-case" aria-labelledby="featured-case-title" className="pf-case pf-showcase-panel">
        <div className={`pf-case-plate pf-case-plate--${project.key}`}>
          <div className="pf-case-plate-top">
            <span>Кейс / {String(active + 1).padStart(2, '0')}</span><span>{project.category}</span>
          </div>
          <h3 id="featured-case-title">{project.name}</h3>
          <ul aria-label="Работа в проекте">
            {project.visual.map((topic) => <li key={topic}>{topic}</li>)}
          </ul>
        </div>
        <div className="pf-case-body">
          <p className="pf-kicker">Что я сделал</p>
          {project.role && <p className="pf-case-role">{project.role}</p>}
          <ul className="pf-row-contributions" aria-label="Мой вклад">
            {project.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <ul className="pf-tags" aria-label="Технологии">
            {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
          <ProjectLink url={project.liveUrl} domain={project.url} title={project.name} />
        </div>
      </article>
    </div>
  );
}

const Projects = () => (
  <section id="projects" aria-labelledby="projects-title" className="pf-projects">
    <div className="pf-wrap">
      <header className="pf-section-heading">
        <div>
          <p className="pf-kicker"><span className="pf-marker" aria-hidden /> 01 / Работы</p>
          <h2 id="projects-title">Избранные проекты<span aria-hidden>.</span></h2>
        </div>
        <p>Семь реальных проектов. Выбери любой, чтобы посмотреть, что именно я сделал.</p>
      </header>

      <ProjectShowcase />

      <div className="pf-other">
        <header className="pf-section-heading">
          <div>
            <p className="pf-kicker">Каталог работ</p>
            <h3>Все семь проектов</h3>
          </div>
        </header>
        {cases.map((project, index) => (
          <article id={`work-${project.key}`} key={project.id} className="pf-project-row">
            <span className="pf-row-index" aria-hidden>{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h4>{project.title}</h4>
              <ul className="pf-row-contributions" aria-label="Мой вклад">
                {project.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <ul className="pf-tags" aria-label="Технологии">
                {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
            </div>
            <ProjectLink url={project.liveUrl} domain={project.url} title={project.title} />
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
