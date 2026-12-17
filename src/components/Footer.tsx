import { ArrowUp } from '@/components/icons';
import { PROFILE } from '@/constants/profile';

const Footer = () => (
  <footer id="footer" className="pf-footer">
    <div className="pf-wrap pf-footer-row">
      <div><p>{PROFILE.firstName} {PROFILE.lastName}</p><small>Портфолио · {new Date().getFullYear()}</small></div>
      <nav aria-label="Ссылки и контакты">
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={PROFILE.hh} target="_blank" rel="noopener noreferrer">HH.ru</a>
        <a href={PROFILE.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
        <a href={PROFILE.vk} target="_blank" rel="noopener noreferrer">VK</a>
        <a href="#hero">Наверх <ArrowUp size={14} aria-hidden /></a>
      </nav>
    </div>
  </footer>
);

export default Footer;
