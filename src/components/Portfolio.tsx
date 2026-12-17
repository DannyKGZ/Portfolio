import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Navigation from './Navigation';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import Integrations from './Integrations';
import Footer from './Footer';
import { PROFILE } from '@/constants/profile';
import { useSectionAnalytics } from '@/hooks/useSectionAnalytics';
import '../portfolio.css';

const Contact = lazy(() => import('./Contact'));

const ContactFallback = () => (
  <a href={`mailto:${PROFILE.email}`} className="text-sm text-primary underline underline-offset-4">
    Написать на почту
  </a>
);

function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.location.hash === '#contact') {
      setShouldLoad(true);
      section.scrollIntoView({ block: 'start' });
      return;
    }

    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '350px 0px' },
    );
    observer.observe(section);

    const onHashChange = () => {
      if (window.location.hash === '#contact') {
        setShouldLoad(true);
        observer.disconnect();
      }
    };
    window.addEventListener('hashchange', onHashChange);

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  return (
    <section id="contact" ref={sectionRef} aria-labelledby="contact-title" className="pf-contact min-h-[720px]">
      <div className="pf-wrap">
        <header className="pf-section-heading">
          <div>
            <p className="pf-kicker"><span className="pf-marker" aria-hidden /> 03 / Контакты</p>
            <h2 id="contact-title">Связаться со мной<span aria-hidden>.</span></h2>
          </div>
        </header>

        {shouldLoad ? (
          <Suspense fallback={<ContactFallback />}>
            <Contact />
          </Suspense>
        ) : <ContactFallback />}
      </div>
    </section>
  );
}

const Portfolio = () => {
  useSectionAnalytics();

  return (
    <div className="portfolio-page">
      <a href="#portfolio-main" className="pf-skip">К содержанию</a>
      <Navigation />
      <main id="portfolio-main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Integrations />
        <About />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
