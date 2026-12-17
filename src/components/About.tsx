import { PROFILE } from '@/constants/profile';

const stack = [
  { title: 'Фронтенд', items: ['React', 'TypeScript', 'Next.js', 'JavaScript'] },
  { title: 'Интерфейсы', items: ['Figma', 'Tailwind CSS', 'Material UI', 'Адаптивная вёрстка'] },
  { title: 'CMS и данные', items: ['1С-Битрикс', 'REST API', 'React Hook Form', 'Zod'] },
  { title: 'Инструменты', items: ['Git', 'Docker', 'Vite', 'WSL2'] },
];

const About = () => (
  <section id="about" aria-labelledby="about-title" className="pf-about">
    <div className="pf-wrap">
      <header className="pf-section-heading">
        <div>
          <p className="pf-kicker"><span className="pf-marker" aria-hidden /> 02 / Профиль</p>
          <h2 id="about-title">Обо мне<span aria-hidden>.</span></h2>
        </div>
      </header>
      <div className="pf-about-grid">
        <div className="pf-about-copy">
          <p>Я веб-разработчик. Делаю интернет-магазины и корпоративные сайты, от каталога и карточек товаров до корзины и форм.</p>
          <p>Подключаю API, дорабатываю 1С-Битрикс и настраиваю управление контентом. Работаю с React и TypeScript. В портфолио семь коммерческих проектов: от магазина мебели и света до медицинского маркетплейса.</p>
          <p><strong>ИИ в разработке.</strong> Активно использую Claude Code, Codex, DeepSeek и Cursor для прототипирования, разбора кода, рефакторинга и тестов.</p>
          <a className="pf-case-link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">Профиль на GitHub <span aria-hidden>↗</span></a>
        </div>
        <div className="pf-stack" aria-label="Стек">
          {stack.map(({ title, items }) => (
            <div className="pf-stack-row" key={title}>
              <h3>{title}</h3>
              <ul className="pf-tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
