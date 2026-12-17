import { ArrowRight, DownloadSimple } from '@/components/icons';
import { PROFILE } from '@/constants/profile';
import { trackGoal } from '@/lib/analytics';

const Hero = () => (
  <section id="hero" aria-labelledby="hero-title" className="pf-hero">
    <div className="pf-wrap pf-hero-grid">
      <div>
        <p className="pf-kicker"><span className="pf-marker" aria-hidden /> Портфолио разработчика</p>
        <h1 id="hero-title" className="pf-hero-title">{PROFILE.firstName} {PROFILE.lastName}<span aria-hidden>.</span></h1>
        <p className="pf-hero-role">{PROFILE.title}</p>
        <p className="pf-hero-copy">
          Разрабатываю интерфейсы для интернет-магазинов и корпоративных сайтов.
          Работаю с React и TypeScript, подключаю API и дорабатываю 1С-Битрикс.
        </p>
        <div className="pf-actions">
          <a href="#projects" className="btn-primary">Смотреть проекты <ArrowRight size={17} aria-hidden /></a>
          <a href={PROFILE.resumePath} download={PROFILE.resumeFileName} className="pf-resume" onClick={() => trackGoal('resume_download')}>
            <DownloadSimple size={17} aria-hidden /> Резюме <span>PDF</span>
          </a>
        </div>
      </div>

      <aside className="pf-facts" aria-label="Коротко о разработчике">
        <p className="pf-kicker">Коротко обо мне</p>
        <dl>
          <div><dt>Где работаю</dt><dd>{PROFILE.city} · удалённо</dd></div>
          <div><dt>Направления</dt><dd>E-commerce · Корпоративные сайты</dd></div>
          <div><dt>Основной стек</dt><dd>React · TypeScript · 1С-Битрикс</dd></div>
          <div className="pf-quick-projects"><dt>Избранные работы</dt><dd><a href="#work-medstandart">Медстандарт</a> · <a href="#work-varde">Varde Home</a></dd></div>
        </dl>
      </aside>
    </div>
  </section>
);

export default Hero;
