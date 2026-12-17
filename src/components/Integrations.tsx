import { useState, type KeyboardEvent } from 'react';

const integrations = [
  {
    title: 'Bitrix24 → MAX',
    status: 'Заказ с Kwork · В работе',
    description: 'Уведомления для агентов в MAX. При переводе карточки на выбранную стадию в Bitrix24 система должна определять нужных получателей и отправлять сообщение только им.',
  },
  {
    title: 'ApiWb · Wildberries FBS',
    status: 'Заказ с Kwork',
    description: 'Сервис сверяет наличие и количество товаров на складе продавца с остатками в Wildberries FBS. Сопоставляет товары по штрихкоду, отправляет изменения, считывает остатки обратно и показывает, что обновилось и где возникли ошибки. Сейчас источник данных — CSV-файл; API складской системы можно подключить вместо выгрузки.',
  },
  {
    title: 'Феникс · квест-бот для MAX',
    url: 'https://max.ru/id231907246242_bot',
    status: 'Заказ с Kwork',
    description: 'Бот-подсказчик для туристического квеста в Сочи и Сириусе. Шесть точек маршрута, по три подсказки на каждую: от намёка до почти прямого ответа. Бот показывает открытые подсказки и даёт ссылку на точку на карте.',
  },
];

const Integrations = () => {
  const [active, setActive] = useState(0);
  const move = (offset: number) => {
    setActive(index => (index + offset + integrations.length) % integrations.length);
  };

  const handleSelectorKeys = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let target: number;
    switch (event.key) {
      case 'ArrowLeft': target = (index - 1 + integrations.length) % integrations.length; break;
      case 'ArrowRight': target = (index + 1) % integrations.length; break;
      case 'Home': target = 0; break;
      case 'End': target = integrations.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(target);
    event.currentTarget.parentElement?.querySelectorAll('button')[target]?.focus();
  };

  return (
    <section id="integrations" aria-labelledby="integrations-title" className="pf-integrations">
      <div className="pf-wrap">
        <header className="pf-section-heading">
          <div>
            <p className="pf-kicker"><span className="pf-marker" aria-hidden /> Дополнительно</p>
            <h2 id="integrations-title">Интеграции и доработки<span aria-hidden>.</span></h2>
          </div>
        </header>
        <div className="pf-integration-controls">
          <div className="pf-integration-selectors" role="group" aria-label="Выбор интеграции">
            {integrations.map(({ title }, index) => (
              <button key={title} type="button" aria-pressed={active === index} aria-controls="integration-project"
                onClick={() => setActive(index)} onKeyDown={event => handleSelectorKeys(event, index)}>
                {title}
              </button>
            ))}
          </div>
          <div className="pf-integration-arrows" role="group" aria-label="Листать интеграции">
            <button type="button" aria-label="Предыдущая интеграция" aria-controls="integration-project" onClick={() => move(-1)}>←</button>
            <button type="button" aria-label="Следующая интеграция" aria-controls="integration-project" onClick={() => move(1)}>→</button>
          </div>
        </div>
        <div id="integration-project" className="pf-slide-stack" aria-live="polite">
          {integrations.map(({ title, status, description, url }, index) => (
            <article key={title} aria-hidden={active !== index || undefined} className="pf-integration-card">
              <h3>{title}</h3>
              <p className="pf-kicker pf-integration-status">{status}</p>
              <p>{description}</p>
              {url && (
                <a className="pf-case-link" href={url} target="_blank" rel="noopener noreferrer"
                  tabIndex={active === index ? undefined : -1}>Открыть бота в MAX</a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Integrations;
