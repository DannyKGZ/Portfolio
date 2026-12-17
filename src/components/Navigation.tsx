import { useState, useEffect, useRef } from 'react';
import { List, X } from '@/components/icons';

const navItems = [
  { name: 'Главная', id: 'hero' },
  { name: 'Обо мне', id: 'about' },
  { name: 'Проекты', id: 'projects' },
  { name: 'Контакты', id: 'contact' },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) mobileMenuRef.current?.close();
    };

    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  const openMenu = () => {
    mobileMenuRef.current?.showModal();
    setIsOpen(true);
  };

  const closeMenu = () => mobileMenuRef.current?.close();

  return (
    <>
      <nav aria-label="Основная навигация" className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container px-6 py-4">
          <div className="flex items-center justify-between">
            <a href="#hero" aria-label="Главная" className="text-lg font-bold tracking-tight font-[Space_Grotesk]">
              РР<span className="text-primary">.</span>
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="nav-link">
                  {item.name}
                </a>
              ))}
              <a href="#contact" className="btn-primary text-sm py-2 px-4">
                Связаться
              </a>
            </div>

            <button type="button" onClick={openMenu} className="md:hidden p-2 text-foreground" aria-label="Меню" aria-haspopup="dialog" aria-controls="mobile-menu" aria-expanded={isOpen}>
              <List size={24} />
            </button>
          </div>
        </div>
      </nav>

      <dialog
        id="mobile-menu"
        ref={mobileMenuRef}
        onClose={() => setIsOpen(false)}
        aria-label="Меню"
        className="fixed inset-0 m-0 w-full h-full max-w-none max-h-none overflow-y-auto bg-background text-foreground md:hidden"
      >
        <div className="flex items-center justify-between p-6 border-b border-border">
          <span className="text-lg font-bold font-[Space_Grotesk]">РР<span className="text-primary">.</span></span>
          <button type="button" onClick={closeMenu} className="p-2" aria-label="Закрыть">
            <X size={24} />
          </button>
        </div>
        <nav aria-label="Мобильная навигация" className="flex flex-col p-6 gap-6 mt-4">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={closeMenu} className="text-2xl font-bold text-left font-[Space_Grotesk] hover:text-primary transition-colors">
              {item.name}
            </a>
          ))}
          <a href="#contact" onClick={closeMenu} className="btn-primary mt-4 justify-center">
            Связаться со мной
          </a>
        </nav>
      </dialog>
    </>
  );
};

export default Navigation;
