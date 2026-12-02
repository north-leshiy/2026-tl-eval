// Снимок 22-слайдовой версии из коммита 3b6998b.
import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { useSlidePageNumber } from '@open-slide/core';
import type { ReactNode } from 'react';
import bgWhite from '../../backgrounds/page white.svg';
import bgCover from '../../backgrounds/face.svg';
import bgClosing from '../../backgrounds/last page 1.svg';
import montserrat from './assets/montserrat-variable.ttf';
import sbSansRegular from './assets/sb-sans-display-regular.woff2';
import sbSansMedium from './assets/sb-sans-display-medium.woff2';
import sbSansBold from './assets/sb-sans-display-bold.woff2';
import qrTelegram from './assets/qr-telegram-reference.png';
import qrThanks from './assets/qr-thanks.svg';
import clientsImg from './assets/techweek/clients.svg';
import logoAgenticdevconf from './assets/techweek/conf-logos/agenticdevconf.png';
import logoAinativeconf from './assets/techweek/conf-logos/ainativeconf.svg';
import logoTechleadconf from './assets/techweek/conf-logos/techleadconf.svg';
import logoCtoconf from './assets/techweek/conf-logos/ctoconf.svg';
import logoPodlodkaCrew from './assets/techweek/conf-logos/podlodka-crew.svg';
import logoTeamleadconf from './assets/techweek/conf-logos/teamleadconf.svg';
import logoAaaconf from './assets/techweek/conf-logos/aaaconf.svg';
import logoPyhconf from './assets/techweek/conf-logos/pyhconf.svg';
import kordonMark from './assets/techweek/products/kordon-mark.svg';
import artelMark from './assets/techweek/products/artel-mark.svg';
import talentmindLogo from './assets/techweek/products/talentmind.svg';

// Register the local font once, including after hot reloads.
const FONT_STYLE_ID = 'osd-font-corporate-eval-before-rewrite';
if (typeof document !== 'undefined') {
  let style = document.getElementById(FONT_STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = FONT_STYLE_ID;
    document.head.appendChild(style);
  }
  style.textContent = `
@font-face { font-family: 'Montserrat'; src: url('${montserrat}') format('truetype'); font-weight: 100 900; font-style: normal; font-display: swap; }
@font-face { font-family: 'SB Sans Display'; src: url('${sbSansRegular}') format('woff2'); font-weight: 400; font-style: normal; font-display: swap; }
@font-face { font-family: 'SB Sans Display'; src: url('${sbSansMedium}') format('woff2'); font-weight: 500; font-style: normal; font-display: swap; }
@font-face { font-family: 'SB Sans Display'; src: url('${sbSansBold}') format('woff2'); font-weight: 700; font-style: normal; font-display: swap; }
`;
}

export const design: DesignSystem = {
  palette: { bg: '#ffffff', text: '#000000', accent: '#00b0ff' },
  fonts: { display: '"Montserrat", sans-serif', body: '"SB Sans Display", sans-serif' },
  typeScale: { hero: 96, body: 48 },
  radius: 0,
};

const styles = `
.eval-archive-page, .eval-archive-page * { font-family: var(--osd-font-body); }
.eval-archive-page :is(h1, h2, h3, h4, h5, h6),
.eval-archive-page :is(h1, h2, h3, h4, h5, h6) *,
.eval-archive-page .intro-product-name, .eval-archive-page .intro-product-name * { font-family: var(--osd-font-display); }
.eval-archive-page {
  width: 100%; height: 100%; box-sizing: border-box; position: relative;
  padding: 64px 166px 80px 64px;
  font-family: var(--osd-font-body); font-size: var(--osd-size-body); line-height: 1.4;
  background: var(--osd-bg); color: var(--osd-text);
  --muted: #656565; --line: #d5d5d5; --highlight: #0079ad;
}
.eval-archive-page .theme-background { position: absolute; inset: 0; width: 1920px; height: 1080px; pointer-events: none; }
.eval-archive-page > :not(.theme-background):not(style) { position: relative; }
.eval-archive-page h2 {
  color: inherit; font-family: var(--osd-font-display); font-size: 96px;
  font-weight: 700; line-height: 1.1; letter-spacing: -2.6px; margin: 0 0 48px;
}
.eval-archive-page p { margin: 0 0 32px; }
.eval-archive-page .lead { font-size: 56px; line-height: 1.35; }
.eval-archive-page .takeaway { color: var(--highlight); font-size: 52px; font-weight: 700; line-height: 1.3; margin-top: 40px; }
.eval-archive-page .small { color: var(--muted); font-size: 48px; margin-top: 40px; }
.eval-archive-page ul, .eval-archive-page ol { padding-left: 56px; margin: 0; }
.eval-archive-page ul { list-style-type: disc; }
.eval-archive-page ol { list-style-type: decimal; }
.eval-archive-page li { padding-left: 8px; }
.eval-archive-page li::marker { color: var(--highlight); }
.eval-archive-page .spaced li { margin-bottom: 28px; }
.eval-archive-page .formula { font-size: 72px; line-height: 1.2; font-weight: 700; color: var(--highlight); margin: 48px 0 40px; }
.eval-archive-page .eyebrow { color: var(--muted); font-size: 36px; line-height: 1.4; font-weight: 500; text-transform: none; letter-spacing: 0; margin-bottom: 72px; }
.eval-archive-page.cover, .eval-archive-page.divider, .eval-archive-page.closing { background: #000; color: #fff; --highlight: #00b0ff; --muted: #d5d5d5; }
.eval-archive-page.cover h2 { font-size: var(--osd-size-hero); line-height: 1.1; letter-spacing: -2.6px; margin-bottom: 48px; max-width: 1300px; }
.eval-archive-page.cover .subtitle { font-size: 56px; max-width: 1150px; line-height: 1.3; }
.eval-archive-page.cover .speaker { margin-top: 100px; font-size: 48px; line-height: 1.35; }
.eval-archive-page.cover .speaker strong { display: block; font-weight: 700; }
.eval-archive-page.divider h2 { max-width: 1260px; margin-top: 290px; }
.eval-archive-page.divider p { max-width: 1180px; font-size: 48px; margin-top: 48px; }
.eval-archive-page dl { margin: 0; }
.eval-archive-page dl > div { display: grid; grid-template-columns: 550px 1fr; gap: 48px; padding: 24px 0; border-top: 2px solid var(--line); }
.eval-archive-page dt { color: var(--highlight); font-weight: 700; }
.eval-archive-page dd { margin: 0; }
.eval-archive-page .levels, .eval-archive-page .compact { font-size: 48px; }
.eval-archive-page .compact > div { grid-template-columns: 520px 1fr; }
.eval-archive-page table { width: 100%; border-collapse: collapse; font-size: 48px; line-height: 1.35; margin: 0; }
.eval-archive-page th, .eval-archive-page td { padding: 24px 28px 24px 0; border-bottom: 2px solid var(--line); text-align: left; vertical-align: top; }
.eval-archive-page th { color: var(--highlight); font-weight: 700; }
.eval-archive-page .audience-table { line-height: 1.25; }
.eval-archive-page .audience-table th, .eval-archive-page .audience-table td { padding-top: 8px; padding-bottom: 8px; }
.eval-archive-page .metrics { margin-top: 40px; }
.eval-archive-page .metrics th { width: 460px; }
.eval-archive-page .example { font-size: 64px; line-height: 1.3; color: var(--highlight); margin-bottom: 40px; }
.eval-archive-page .hero-number { font-size: 152px; line-height: 1; font-weight: 700; color: var(--highlight); letter-spacing: -5px; margin: 40px 0 32px; }
.eval-archive-page .page-number { position: absolute !important; left: 1812.25px; top: 43.68px; width: 78.2px; height: 78.2px; display: flex; align-items: center; justify-content: center; font-size: 36px; line-height: 1; font-weight: 500; color: #838383; }
.eval-archive-page.cover .page-number, .eval-archive-page.divider .page-number, .eval-archive-page.closing .page-number { display: none; }
.eval-archive-page.closing h2 { font-size: 112px; max-width: 1170px; margin: 0; }
.eval-archive-page.closing .closing-speaker { position: absolute; left: 64px; top: 258px; font-size: 48px; line-height: 1.4; }
.eval-archive-page.closing .closing-speaker strong { font-weight: 700; }
.eval-archive-page.closing .qr-link { position: absolute; display: block; color: white; text-decoration: none; }
.eval-archive-page.closing .qr-link img { display: block; width: 100%; height: 100%; }
.eval-archive-page.closing .telegram-qr { left: 64px; top: 462px; width: 440px; height: 512.186px; }
.eval-archive-page.closing .thanks-qr { left: 1340px; top: 64px; width: 480px; height: 480px; }
.eval-archive-page.closing .telegram-label { position: absolute; left: 552px; top: 700px; font-size: 48px; line-height: 1.45; }
.eval-archive-page.closing .thanks-label { position: absolute; left: 1260px; top: 576px; width: 640px; text-align: center; font-size: 48px; font-weight: 700; }
.eval-archive-page.closing .qr-label-accent { color: #00b0ff; }
.eval-archive-page .intro-bio-list { font-size: 48px; line-height: 1.35; }
.eval-archive-page[data-source-id="about"] h2 { margin-bottom: 32px; }
.eval-archive-page .intro-bio-list > li { margin-bottom: 12px; }
.eval-archive-page .intro-bio-list > li:last-child { margin-bottom: 0; }
.eval-archive-page .intro-bio-list .intro-details { margin-top: 12px; }
.eval-archive-page .intro-details li { margin-bottom: 12px; }
.eval-archive-page .intro-details li:last-child { margin-bottom: 0; }
.eval-archive-page .intro-conf-logos { display: grid; grid-template-columns: repeat(8, 1fr); align-items: center; gap: 24px; margin: 16px 0 8px; }
.eval-archive-page .intro-conf-logos img { width: 100%; height: 48px; object-fit: contain; filter: grayscale(1); }
.eval-archive-page .intro-highlight { color: var(--highlight); }
.eval-archive-page .intro-clients-image { position: absolute !important; left: 64px; top: 120px; width: 1690px; height: 950.625px; }
.eval-archive-page .intro-products { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
.eval-archive-page .intro-product { border: 2px solid var(--line); padding: 32px; min-height: 650px; }
.eval-archive-page .intro-product-logo { height: 120px; display: flex; align-items: center; gap: 18px; }
.eval-archive-page .intro-product-mark { width: 80px; height: 80px; flex: none; }
.eval-archive-page .intro-product-name { font-size: 56px; font-weight: 700; letter-spacing: -1px; white-space: nowrap; }
.eval-archive-page .intro-product-ai { color: #b38326; }
.eval-archive-page .intro-talentmind { width: 320px; height: 102.4px; object-fit: contain; }
.eval-archive-page .intro-product p { font-size: 48px; line-height: 1.4; margin: 40px 0 0; }
`;

function Slide({ children, variant = '', sourceId }: { children: ReactNode; variant?: string; sourceId: string }) {
  const { current, total } = useSlidePageNumber();
  return (
    <section className={`eval-archive-page ${variant}`} data-source-id={sourceId}>
      <style>{styles}</style>
      <img className="theme-background" src={variant === 'closing' ? bgClosing : variant ? bgCover : bgWhite} alt="" aria-hidden="true" />
      {children}
      <span className="page-number" aria-label={`Слайд ${current} из ${total}`}>{current}</span>
    </section>
  );
}

const Cover: Page = () => (
  <Slide sourceId="cover" variant="cover">
    <p className="eyebrow">Кодовые агенты в разработке</p>
    <h2>Хватит измерять<br />harness на глаз:<br />внедряем evals<br />и метрики</h2>
    <p className="speaker"><strong>Иван Поддубный</strong>CTO Вебпрактик</p>
  </Slide>
);

const CONFERENCE_LOGOS = [
  { src: logoAgenticdevconf, alt: 'AgenticDevConf' },
  { src: logoAinativeconf, alt: 'AI Native Conf' },
  { src: logoTechleadconf, alt: 'TechLead Conf' },
  { src: logoCtoconf, alt: 'CTO Conf' },
  { src: logoPodlodkaCrew, alt: 'Podlodka Crew' },
  { src: logoTeamleadconf, alt: 'TeamLead Conf' },
  { src: logoAaaconf, alt: 'AAA Conf' },
  { src: logoPyhconf, alt: 'ПыхКонф' },
];

const About: Page = () => (
  <Slide sourceId="about">
    <h2>Кто я</h2>
    <ul className="intro-bio-list">
      <li>15+ лет в IT: fullstack → тимлид → CTO</li>
      <li>CTO в Вебпрактик, 150+ человек</li>
      <li>Программный комитет конференций:
        <div className="intro-conf-logos">
          {CONFERENCE_LOGOS.map(logo => <img key={logo.alt} src={logo.src} alt={logo.alt} />)}
        </div>
      </li>
      <li>Помогаю в качестве организатора некоторым ростовским ИТ сообществам</li>
      <li>1,5 года трансформирую SDLC-процессы:
        <ul className="intro-details">
          <li>100% adoption среди разработчиков ещё в 2025</li>
          <li><strong>Масштабирую</strong> сквозной SDD-процесс на все команды</li>
          <li><strong>Начинаю</strong> перестраивать процессы на сквозных инженеров</li>
        </ul>
      </li>
    </ul>
  </Slide>
);

const Clients: Page = () => (
  <Slide sourceId="clients">
    <img className="intro-clients-image" src={clientsImg} alt="Логотипы клиентов Вебпрактик" />
    <h2>Вебпрактик — <span className="intro-highlight">веб-интегратор</span> для корпораций</h2>
  </Slide>
);

const Products: Page = () => (
  <Slide sourceId="products">
    <h2>Продуктовое направление</h2>
    <div className="intro-products">
      <div className="intro-product">
        <div className="intro-product-logo">
          <img className="intro-product-mark" src={kordonMark} alt="" />
          <span className="intro-product-name">Кордон <span className="intro-product-ai">AI</span></span>
        </div>
        <p>ИИ-шлюз в контуре компании: защита персданных и контроль расходов на модели</p>
      </div>
      <div className="intro-product">
        <div className="intro-product-logo">
          <img className="intro-product-mark" src={artelMark} alt="" />
          <span className="intro-product-name">Артель <span className="intro-product-ai">AI</span></span>
        </div>
        <p>Сотрудники и ИИ-агенты ведут процессы компании на одной доске</p>
      </div>
      <div className="intro-product">
        <div className="intro-product-logo">
          <img className="intro-talentmind" src={talentmindLogo} alt="TalentMind" />
        </div>
        <p>ИИ-оценка soft skills и совместимости кандидатов по записям интервью</p>
      </div>
    </div>
  </Slide>
);

const Decision: Page = () => (
  <Slide sourceId="decision">
    <h2>Агент обновился.<br />Можно давать ему больше задач?</h2>
    <p className="lead">На демо всё получилось.<br />В рейтинге новая модель выше.</p>
    <p className="takeaway">Что из этого говорит о работе<br />с нашей кодовой базой?</p>
  </Slide>
);

const ThreeLevels: Page = () => (
  <Slide sourceId="three-levels">
    <h2>Три уровня оценки</h2>
    <dl className="levels">
    <div><dt>Публичный бенчмарк</dt><dd>Насколько хорошо AI умеет программировать?</dd></div>
    <div><dt>Корпоративный eval</dt><dd>Насколько хорошо он работает<br />в условиях нашей компании?</dd></div>
    <div><dt>Проектный eval</dt><dd>Насколько хорошо он работает<br />с конкретной системой?</dd></div>
    </dl>
  </Slide>
);

const Unit: Page = () => (
  <Slide sourceId="unit">
    <h2>Что именно проверяем</h2>
    <p className="formula">Модель + харнес + окружение</p>
    <p>Промпты, инструменты и доступный контекст.<br />Инструкции репозитория и навыки.<br />Тесты, зависимости и бюджет выполнения.</p>
    <p className="takeaway">Одна модель в разных условиях<br />может давать разные результаты</p>
  </Slide>
);

const Why: Page = () => (
  <Slide sourceId="why">
    <h2>За каким решением идём в eval</h2>
    <ul className="spaced">
    <li>Какой агент подходит нашим задачам?</li>
    <li>Помогли новые инструкции и инструменты?</li>
    <li>Какие задачи уже можно делегировать?</li>
    <li>Где человек всё ещё тратит много времени?</li>
    </ul>
  </Slide>
);

const Transfer: Page = () => (
  <Slide sourceId="transfer">
    <h2>Что рейтинг не знает о нас</h2>
    <p className="lead">Legacy, внутренние библиотеки,<br />правила ревью, неявные требования.</p>
    <p>Агент может пройти тесты и оставить код,<br />который команда долго доводит до мержа.</p>
    <p className="takeaway">Свой eval проверяет этот разрыв</p>
  </Slide>
);

const Who: Page = () => (
  <Slide sourceId="who">
    <h2>Где свой eval полезнее</h2>
    <table className="audience-table">
    <thead><tr><th>Контекст</th><th>С чего начать</th></tr></thead>
    <tbody>
    <tr><td>Короткий типовой проект</td><td>Общие наборы и выборочные проверки</td></tr>
    <tr><td>Крупный долгосрочный проект</td><td>Свой набор повторяющихся задач</td></tr>
    <tr><td>Legacy или уникальный стек</td><td>Проверки особенностей системы</td></tr>
    <tr><td>Критичная бизнес-система</td><td>Проверки существенных рисков</td></tr>
    <tr><td>Тиражируемый продукт</td><td>Регулярные прогоны перед обновлением</td></tr>
    </tbody>
    </table>
  </Slide>
);

const Practices: Page = () => (
  <Slide sourceId="practices" variant="divider">
    <h2>Публичные бенчмарки<br />как инженерные практики</h2>
    <p>Какие проблемы измерения они помогают увидеть?</p>
  </Slide>
);

const Contract: Page = () => (
  <Slide sourceId="contract">
    <h2>Тест требует то,<br />чего нет в задаче</h2>
    <p>В задании просят добавить функциональность.<br />В проверке зашито конкретное имя класса.</p>
    <p className="takeaway">Проверяем наблюдаемое поведение<br />или явно задаём контракт</p>
  </Slide>
);

const History: Page = () => (
  <Slide sourceId="history">
    <h2>Историческая задача<br />нуждается в восстановлении</h2>
    <ul className="spaced">
    <li>Снимок кода до решения, без готового патча</li>
    <li>Контекст, доступный исполнителю в тот момент</li>
    <li>Рабочее окружение с фиксированными зависимостями</li>
    <li>Проверка, допускающая другие корректные решения</li>
    </ul>
  </Slide>
);

const Task: Page = () => (
  <Slide sourceId="task">
    <h2>Что входит в одну eval-задачу</h2>
    <dl className="compact">
    <div><dt>Запрос</dt><dd>Что должен получить пользователь</dd></div>
    <div><dt>Исходное состояние</dt><dd>Код, данные и воспроизводимая среда</dd></div>
    <div><dt>Условия</dt><dd>Доступные инструменты, диалог и лимиты</dd></div>
    <div><dt>Критерии приёмки</dt><dd>Как отличить пригодное решение от ошибки</dd></div>
    </dl>
  </Slide>
);

const Example: Page = () => (
  <Slide sourceId="example">
    <h2>Пример задачи для eval</h2>
    <p className="example">«Выгрузка заказов должна учитывать<br />часовой пояс клиента»</p>
    <ul>
    <li>Проверяем границы дат и обратную совместимость</li>
    <li>Смотрим, какие требования агент уточнил</li>
    <li>Оцениваем изменения вне нужного участка</li>
    </ul>
    <p className="small">Условный пример. Реальную задачу берём из своей системы.</p>
  </Slide>
);

const Acceptance: Page = () => (
  <Slide sourceId="acceptance">
    <h2>Что нужно, чтобы принять код</h2>
    <ol className="spaced">
    <li>Нужная функциональность работает</li>
    <li>Существующее поведение не сломалось</li>
    <li>Архитектура и стиль подходят проекту</li>
    <li>Изменения укладываются в границы задачи</li>
    </ol>
  </Slide>
);

const Judge: Page = () => (
  <Slide sourceId="judge">
    <h2>Кто проверяет результат</h2>
    <dl className="compact">
    <div><dt>Тесты и анализаторы</dt><dd>Поведение, регрессии и формальные правила</dd></div>
    <div><dt>LLM-оценка</dt><dd>Критерии, которые сложно выразить тестом</dd></div>
    <div><dt>Человек</dt><dd>Калибровка оценок и разбор спорных случаев</dd></div>
    </dl>
    <p className="takeaway">Проверяющего тоже нужно проверять</p>
  </Slide>
);

const SmallSet: Page = () => (
  <Slide sourceId="small-set">
    <h2>Начать можно с небольшого набора</h2>
    <p className="hero-number">10–20 задач</p>
    <p>Предлагаемый первый пилот:<br />типовые работы и несколько дорогих ошибок.</p>
    <p className="takeaway">По каждой неудаче должно быть понятно,<br />что менять дальше</p>
  </Slide>
);

const Comparison: Page = () => (
  <Slide sourceId="comparison">
    <h2>Как сравнивать конфигурации</h2>
    <p>Одинаковые задачи, среда и лимиты.<br />Повторные прогоны при нестабильном результате.</p>
    <table className="metrics">
    <tbody>
    <tr><th>Результат</th><td>Сколько задач прошли приёмку</td></tr>
    <tr><th>Затраты</th><td>Цена, время агента и работа проверяющего</td></tr>
    <tr><th>Причины ошибок</th><td>Агент, среда или дефект самой задачи</td></tr>
    </tbody>
    </table>
  </Slide>
);

const Spec: Page = () => (
  <Slide sourceId="spec">
    <h2>Eval и спецификация</h2>
    <p className="lead">Спецификация описывает,<br />какого результата мы ждём.</p>
    <p className="lead">Eval проверяет,<br />может ли агент его получить.</p>
    <p className="small">Если проверяем проектирование, оставляем пространство для решений.</p>
  </Slide>
);

const Pilot: Page = () => (
  <Slide sourceId="pilot">
    <h2>Первый пилот в компании</h2>
    <ol className="spaced">
    <li>Выбираем одно решение, которое хотим принять</li>
    <li>Собираем задачи и проверяем окружение</li>
    <li>Сравниваем текущую конфигурацию с кандидатом</li>
    <li>Разбираем ошибки и фиксируем следующий шаг</li>
    </ol>
  </Slide>
);

const Closing: Page = () => (
  <Slide sourceId="closing" variant="closing">
    <h2>Спасибо!</h2>
    <p className="closing-speaker"><strong>Иван Поддубный</strong><br />CTO Вебпрактик</p>
    <a className="qr-link telegram-qr" href="https://t.me/techlead_stream" target="_blank" rel="noreferrer" aria-label="Telegram-канал techlead_stream">
      <img src={qrTelegram} alt="QR-код Telegram-канала techlead_stream" />
    </a>
    <p className="telegram-label">Мой Telegram-канал<br /><strong className="qr-label-accent">@techlead_stream</strong></p>
    <a className="qr-link thanks-qr" href="https://t.me/tlconf_bot?start=vote11230516" target="_blank" rel="noreferrer" aria-label="Сказать спасибо за доклад">
      <img src={qrThanks} alt="QR-код с красным сердечком: сказать спасибо за доклад" />
    </a>
    <p className="thanks-label">Сказать спасибо</p>
  </Slide>
);

export const meta: SlideMeta = {
  title: 'Архив: версия до новой канвы · 22 слайда',
  createdAt: '2026-12-02T19:44:51.975Z',
};

export const notes: (string | undefined)[] = [
  "Рамка доклада: оцениваем кодового агента вместе с его харнесом. Не обсуждаем оценку качества AI-функции внутри продукта. Главные цели из заметки Eval: понять пользу и границы применимости своего eval и получить понятную тропу для старта.",
  "Представиться: Иван Поддубный, 15+ лет в IT, путь от fullstack через тимлида до CTO Вебпрактик. В компании 150+ человек. Рассказать об участии в программных комитетах и ростовских ИТ-сообществах. Последние 1,5 года трансформирую SDLC: 100% adoption среди разработчиков ещё в 2025, масштабирую сквозной SDD и начинаю переход к сквозным инженерам. Содержание перенесено из презентации TechWeek.",
  "Вебпрактик — веб-интегратор для корпораций. Показать клиентов на слайде. Слайд и логотипы перенесены из презентации TechWeek.",
  "Коротко представить продуктовые направления: Кордон AI — ИИ-шлюз в контуре компании, Артель AI — сотрудники и агенты на одной доске, TalentMind — оценка soft skills и совместимости по интервью. Формулировки и логотипы перенесены из презентации TechWeek.",
  "Предлагаемая вводная ситуация, а не реальный кейс компании. Решения о внедрении нужны уже сейчас: какую конфигурацию выбрать, какие задачи доверять, когда подключать человека. Демонстрация показывает один удачный случай, а для решения нужен повторяемый способ проверки.",
  "Это рамка из исходной заметки. Публичная оценка помогает выбирать кандидатов. Корпоративная добавляет наши повторяющиеся ограничения и практики. Проектная углубляется в особенности одной системы. Уровни дополняют друг друга.",
  "Под харнесом понимаем оболочку работы агента: как он получает задачу, вызывает инструменты, читает контекст и завершает работу. Проверяем целую рабочую конфигурацию. Для сравнения меняем выбранный фактор и фиксируем остальные. Это развитие исходной рамки заметки об eval кодового харнеса.",
  "Предлагаемые применения корпоративного eval. Сам по себе отчёт с баллами не цель. До сбора набора выбираем решение, которое хотим принять. Например, обновлять ли модель или оставлять ли новый навык в рабочем харнесе.",
  "Это возможные ограничения переноса публичного результата на конкретную организацию, а не утверждение о каждом публичном бенчмарке. На наших задачах важно отдельно смотреть стоимость доведения результата до принятого изменения.",
  "Сокращение таблицы из Eval. Проектный eval требует поддержки. Его ценность растёт там, где агент будет работать долго, ошибки дороги, а особенности системы плохо представлены в общих наборах. Это качественная рекомендация, а не расчёт окупаемости.",
  "В заметке предложено строить рассказ на проблемах и способах их решения. Далее используем эту логику без обзора всех семейств бенчмарков. Названия и точные характеристики публичных наборов лучше разбирать отдельно с первоисточниками.",
  "Проблема из первого блока заметки: тест может требовать имя, которое агенту не сообщили. Для своего набора полезно разделить проверку поведения и проверку обязательного интерфейса. Если имя файла или класса действительно часть требования, агент должен иметь возможность это узнать. Иначе фиксируем дефект задачи, а не провал агента.",
  "В заметке этот раздел оставлен вопросом. Здесь предложен способ его раскрыть. Старая задача полезна как материал, но описание и среду часто приходится восстанавливать. Если ответ доступен агенту из истории или открытых источников, это ограничивает интерпретацию результата. Тест не должен отвергать другую корректную реализацию лишь за отличие от исторического патча.",
  "Предлагаемый минимальный состав задачи. Важно заранее решить, агент получает полную инструкцию сразу или может уточнять её в диалоге. Сравнение режимов требует одинакового протокола ответов. Воспроизводимость среды проверяем до запуска агента.",
  "Полностью условный пример, не утверждение о проекте пользователя. На нём удобно обсудить неявные требования и границы изменений. Если задача допускает вопросы, ответы на них должны следовать одному заранее определённому сценарию.",
  "Вдохновлено перечнем комплексного verifier в блоке FrontierCode исходной заметки. Здесь это наши предлагаемые критерии приёмки, а не описание конкретной версии публичного бенчмарка. Начинаем с объективных проверок. Для экспертных критериев нужна понятная шкала и примеры оценок.",
  "Идея дополнительной стоимости и сложности LLM-верификации есть в заметке. Предлагаемая практика: сравнивать оценки судьи с разбором инженера на небольшом наборе примеров, хранить версию промпта и модели судьи. Учитывать стоимость проверки отдельно от стоимости исполнения.",
  "В заметке: не обесценивать пару десятков задач. Число 10–20 здесь является предложением для пилота, а не статистически обоснованным порогом и не характеристикой публичных наборов. Маленький набор позволяет быстро разбирать ошибки, но не даёт основания для тонких сравнений с близкими баллами. Разделяем задачи, по которым настраиваем харнес, и отложенные задачи для проверки улучшения.",
  "Развитие практической части заметки. Храним результаты по каждой задаче, диалоги и изменения кода. Изменения на малом наборе рассматриваем поштучно. Повторные прогоны помогают увидеть нестабильность, но сами по себе не исправляют смещённый набор задач.",
  "Раздел Eval + Open Spec в исходнике был заготовкой без содержания. Этот слайд предлагает связь на уровне принципов и не утверждает ничего об API или возможностях конкретного инструмента OpenSpec. Избыточно подробная инструкция может превратить проверку проектирования в проверку следования спецификации.",
  "Предлагаемая тропа старта для второй основной цели из заметки. Не начинаем с отдельной платформы. Для пилота достаточно воспроизводимых запусков и сохранённых результатов. MLflow, упомянутый в исходнике как вопрос, можно рассмотреть позднее, когда понятны требования к хранению и сравнению прогонов.",
  "Поблагодарить аудиторию. Слева QR-код Telegram-канала techlead_stream, справа QR-код голосования TeamLead Conf: https://t.me/tlconf_bot?start=vote11230516. Предложить оставить отзыв и задать вопросы."
];

export default [
  Cover,
  About,
  Clients,
  Products,
  Decision,
  ThreeLevels,
  Unit,
  Why,
  Transfer,
  Who,
  Practices,
  Contract,
  History,
  Task,
  Example,
  Acceptance,
  Judge,
  SmallSet,
  Comparison,
  Spec,
  Pilot,
  Closing,
] satisfies Page[];
