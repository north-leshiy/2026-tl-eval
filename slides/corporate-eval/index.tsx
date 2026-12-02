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
const FONT_STYLE_ID = 'osd-font-corporate-eval';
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
  fonts: { display: '"SB Sans Display", sans-serif', body: '"SB Sans Display", sans-serif' },
  typeScale: { hero: 96, body: 48 },
  radius: 20,
};

const styles = `
.eval-page, .eval-page * { font-family: var(--osd-font-body); }
.eval-page :is(h1, h2, h3, h4, h5, h6),
.eval-page :is(h1, h2, h3, h4, h5, h6) *,
.eval-page .intro-product-name, .eval-page .intro-product-name * { font-family: var(--osd-font-display); }
.eval-page {
  width: 100%; height: 100%; box-sizing: border-box; position: relative;
  padding: 30px 166px 80px 64px;
  font-family: var(--osd-font-body); font-size: var(--osd-size-body); line-height: 1.4;
  background: var(--osd-bg); color: var(--osd-text);
  --muted: #656565; --line: #d5d5d5; --highlight: #0079ad;
}
.eval-page .theme-background { position: absolute; inset: 0; width: 1920px; height: 1080px; pointer-events: none; }
.eval-page > :not(.theme-background):not(style) { position: relative; }
.eval-page h2 {
  color: inherit; font-family: var(--osd-font-display); font-size: 96px;
  font-weight: 700; line-height: 1.1; letter-spacing: -2.6px; margin: 0 0 48px;
}
.eval-page p { margin: 0 0 32px; }
.eval-page .lead { font-size: 56px; line-height: 1.35; }
.eval-page .takeaway { color: var(--highlight); font-size: 52px; font-weight: 700; line-height: 1.3; margin-top: 40px; }
.eval-page .small { color: var(--muted); font-size: 48px; margin-top: 40px; }
.eval-page ul, .eval-page ol { padding-left: 56px; margin: 0; }
.eval-page ul { list-style-type: disc; }
.eval-page ol { list-style-type: decimal; }
.eval-page li { padding-left: 8px; }
.eval-page li::marker { color: var(--highlight); }
.eval-page .spaced li { margin-bottom: 28px; }
.eval-page .formula { font-size: 72px; line-height: 1.2; font-weight: 700; color: var(--highlight); margin: 48px 0 40px; }
.eval-page .eyebrow { color: var(--muted); font-size: 36px; line-height: 1.4; font-weight: 500; text-transform: none; letter-spacing: 0; margin-bottom: 72px; }
.eval-page.cover, .eval-page.divider, .eval-page.closing { padding-top: 64px; background: #000; color: #fff; --highlight: #00b0ff; --muted: #d5d5d5; }
.eval-page.cover h2 { font-size: var(--osd-size-hero); line-height: 1.1; letter-spacing: -2.6px; margin-bottom: 48px; max-width: 1300px; }
.eval-page.cover .subtitle { font-size: 56px; max-width: 1150px; line-height: 1.3; }
.eval-page.cover .speaker { margin-top: 100px; font-size: 48px; line-height: 1.35; }
.eval-page.cover .speaker strong { display: block; font-weight: 700; }
.eval-page.divider h2 { max-width: 1260px; margin-top: 290px; }
.eval-page.divider p { max-width: 1180px; font-size: 48px; margin-top: 48px; }
.eval-page dl { margin: 0; }
.eval-page dl > div { display: grid; grid-template-columns: 550px 1fr; gap: 48px; padding: 24px 0; border-top: 2px solid var(--line); }
.eval-page dt { color: var(--highlight); font-weight: 700; }
.eval-page dd { margin: 0; }
.eval-page .levels, .eval-page .compact { font-size: 48px; }
.eval-page .compact > div { grid-template-columns: 520px 1fr; }
.eval-page table { width: 100%; border-collapse: collapse; font-size: 48px; line-height: 1.35; margin: 0; }
.eval-page th, .eval-page td { padding: 24px 28px 24px 0; border-bottom: 2px solid var(--line); text-align: left; vertical-align: top; }
.eval-page th { color: var(--highlight); font-weight: 700; }
.eval-page .audience-table { line-height: 1.25; }
.eval-page .audience-table th, .eval-page .audience-table td { padding-top: 8px; padding-bottom: 8px; }
.eval-page .metrics { margin-top: 40px; }
.eval-page .metrics th { width: 460px; }
.eval-page .example { font-size: 64px; line-height: 1.3; color: var(--highlight); margin-bottom: 40px; }
.eval-page .hero-number { font-size: 152px; line-height: 1; font-weight: 700; color: var(--highlight); letter-spacing: -5px; margin: 40px 0 32px; }
.eval-page .page-number { position: absolute !important; left: 1812.25px; top: 43.68px; width: 78.2px; height: 78.2px; display: flex; align-items: center; justify-content: center; font-size: 36px; line-height: 1; font-weight: 500; color: #838383; }
.eval-page.cover .page-number, .eval-page.divider .page-number, .eval-page.closing .page-number { display: none; }
.eval-page.closing h2 { font-size: 112px; max-width: 1170px; margin: 0; }
.eval-page.closing .closing-speaker { position: absolute; left: 64px; top: 258px; font-size: 48px; line-height: 1.4; }
.eval-page.closing .closing-speaker strong { font-weight: 700; }
.eval-page.closing .qr-link { position: absolute; display: block; color: white; text-decoration: none; }
.eval-page.closing .qr-link img { display: block; width: 100%; height: 100%; }
.eval-page.closing .telegram-qr { left: 64px; top: 462px; width: 440px; height: 512.186px; }
.eval-page.closing .thanks-qr { left: 1340px; top: 64px; width: 480px; height: 480px; }
.eval-page.closing .telegram-label { position: absolute; left: 552px; top: 700px; font-size: 48px; line-height: 1.45; }
.eval-page.closing .thanks-label { position: absolute; left: 1260px; top: 576px; width: 640px; text-align: center; font-size: 48px; font-weight: 700; }
.eval-page.closing .qr-label-accent { color: #00b0ff; }
.eval-page .intro-bio-list { font-size: 48px; line-height: 1.35; }
.eval-page[data-source-id="about"] h2 { margin-bottom: 32px; }
.eval-page .intro-bio-list > li { margin-bottom: 12px; }
.eval-page .intro-bio-list > li:last-child { margin-bottom: 0; }
.eval-page .intro-bio-list .intro-details { margin-top: 12px; }
.eval-page .intro-details li { margin-bottom: 12px; }
.eval-page .intro-details li:last-child { margin-bottom: 0; }
.eval-page .intro-conf-logos { display: grid; grid-template-columns: repeat(8, 1fr); align-items: center; gap: 24px; margin: 16px 0 8px; }
.eval-page .intro-conf-logos img { width: 100%; height: 48px; object-fit: contain; filter: grayscale(1); }
.eval-page .intro-highlight { color: var(--highlight); }
.eval-page .intro-clients-image { position: absolute !important; left: 64px; top: 120px; width: 1690px; height: 950.625px; }
.eval-page .intro-products { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
.eval-page .intro-product { border: 2px solid var(--line); border-radius: var(--osd-radius); padding: 32px; min-height: 650px; }
.eval-page .intro-product-logo { height: 120px; display: flex; align-items: center; gap: 18px; }
.eval-page .intro-product-mark { width: 80px; height: 80px; flex: none; }
.eval-page .intro-product-name { font-size: 56px; font-weight: 700; letter-spacing: -1px; white-space: nowrap; }
.eval-page .intro-product-ai { color: #b38326; }
.eval-page .intro-talentmind { width: 320px; height: 102.4px; object-fit: contain; }
.eval-page .intro-product p { font-size: 48px; line-height: 1.4; margin: 40px 0 0; }
.eval-page .scope-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }
.eval-page .scope-card { border: 2px solid #d5d5d5; border-radius: var(--osd-radius); padding: 32px 36px; background: #f5f5f5; }
.eval-page .scope-card.scope-in { border-color: #00b0ff; background: #effaff; }
.eval-page .scope-label { font-size: 36px; font-weight: 700; color: #777; margin: 0 0 16px; }
.eval-page .scope-in .scope-label { color: var(--highlight); }
.eval-page .scope-card h3 { font-size: 60px; line-height: 1.15; font-weight: 700; margin: 0 0 24px; }
.eval-page .scope-node { border: 1px solid #c5c5c5; border-radius: calc(var(--osd-radius) / 2); background: #fff; padding: 8px; text-align: center; font-size: 44px; line-height: 1.2; }
.eval-page .scope-agent { font-weight: 700; }
.eval-page .scope-in .scope-agent { color: var(--highlight); border-color: #00b0ff; }
.eval-page .scope-arrow { height: 32px; font-size: 40px; line-height: 32px; text-align: center; color: #777; }
.eval-page .audience-question { display: grid; grid-template-columns: 100px 1fr; gap: 48px; padding: 48px 0; border-top: 2px solid #d5d5d5; }
.eval-page .question-number { font-size: 48px; color: var(--highlight); font-weight: 700; padding-top: 12px; }
.eval-page .audience-question p { font-size: 64px; line-height: 1.3; margin: 0; }
.eval-page .agenda-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; margin-top: 160px; }
.eval-page .agenda-part { border-left: 8px solid #00b0ff; padding: 20px 48px 40px; }
.eval-page .agenda-part > span { color: var(--highlight); font-size: 48px; }
.eval-page .agenda-part h3 { font-size: 128px; line-height: 1.1; font-weight: 700; margin: 32px 0 0; }
.eval-page .harness-nesting { position: relative; width: 1690px; height: 710px; margin-top: 40px; }
.eval-page .harness-layer { position: absolute; border: 3px solid #00b0ff; border-radius: var(--osd-radius); padding: 24px 32px; box-sizing: border-box; }
.eval-page .harness-layer h3 { font-size: 52px; line-height: 1.15; font-weight: 700; margin: 0 0 8px; }
.eval-page .harness-layer p { font-size: 44px; line-height: 1.25; margin: 0; }
.eval-page .layer-corporate { inset: 0; background: #e8f7ff; }
.eval-page .layer-soft { left: 70px; top: 150px; width: 1550px; height: 510px; background: #f0fbff; }
.eval-page .layer-hard { left: 140px; top: 300px; width: 1410px; height: 310px; background: #f8fdff; }
.eval-page .layer-llm { left: 210px; top: 450px; width: 1270px; height: 110px; background: #fff; display: flex; align-items: center; gap: 72px; }
.eval-page .layer-llm h3 { margin: 0; }
.eval-page[data-source-id="strategic-asset"] h2, .eval-page[data-source-id="strategic-asset-more"] h2,
.eval-page[data-source-id="asset-classification"] h2, .eval-page[data-source-id="expertise-loop"] h2 { margin-bottom: 32px; }
.eval-page .strategy-table { table-layout: fixed; line-height: 1.25; }
.eval-page .strategy-table th, .eval-page .strategy-table td { padding: 8px 24px 8px 0; }
.eval-page .strategy-table th:first-child { width: 500px; }
.eval-page .strategy-table thead th { color: #656565; }
.eval-page .asset-row { display: grid; grid-template-columns: 400px 660px 1fr; align-items: center; gap: 32px; border-top: 2px solid #d5d5d5; padding: 6px 0; font-size: 48px; line-height: 1.2; }
.eval-page .asset-row > strong { font-weight: 700; }
.eval-page .asset-status { color: #656565; }
.eval-page .asset-owned { color: var(--highlight); }
.eval-page .asset-assumption { font-size: 40px; line-height: 1.35; color: #656565; margin: 24px 0 0; }
.eval-page .expertise-grid { display: grid; grid-template-columns: 730px 900px; gap: 60px; }
.eval-page .knowledge-stage { border-left: 4px solid #00b0ff; padding-left: 24px; margin-bottom: 24px; }
.eval-page .knowledge-stage > span { display: block; font-size: 32px; line-height: 1.2; font-weight: 700; color: var(--highlight); }
.eval-page .knowledge-stage p { font-size: 48px; line-height: 1.3; margin: 8px 0 0; }
.eval-page .expertise-cycle { position: relative; width: 900px; height: 620px; }
.eval-page .expertise-cycle svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.eval-page .expertise-cycle svg > path { fill: none; stroke: #727272; stroke-width: 4; stroke-linejoin: round; marker-end: url(#expertise-arrow); }
.eval-page .cycle-box { position: absolute; display: flex; justify-content: center; align-items: center; text-align: center; border: 3px solid #00b0ff; background: #effaff; font-size: 44px; line-height: 1.2; border-radius: var(--osd-radius); }
.eval-page .cycle-expertise { left: 225px; top: 0; width: 450px; height: 112px; }
.eval-page .cycle-improve { left: 630px; top: 240px; width: 270px; height: 144px; }
.eval-page .cycle-eval { left: 225px; top: 508px; width: 450px; height: 112px; }
.eval-page .cycle-weakness { left: 0; top: 240px; width: 270px; height: 144px; }
.eval-page .cycle-box > span { width: 100%; }
.eval-page .cycle-center { position: absolute; left: 275px; top: 250px; width: 350px; text-align: center; font-size: 44px; line-height: 1.3; color: var(--highlight); }
.eval-page .change-inputs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.eval-page .change-inputs > div { height: 144px; border: 2px solid #d5d5d5; border-radius: var(--osd-radius); padding: 16px 24px; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 48px; line-height: 1.2; }
.eval-page .change-connector { height: 80px; text-align: center; font-size: 64px; line-height: 80px; color: var(--highlight); }
.eval-page .change-outputs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.eval-page .change-outputs > div { background: #effaff; border-top: 6px solid #00b0ff; border-radius: var(--osd-radius); padding: 24px; min-height: 240px; text-align: center; }
.eval-page.closing .thanks-qr img { border-radius: calc(var(--osd-radius) / 2); }
.eval-page .change-outputs h3 { font-size: 64px; line-height: 1.1; font-weight: 700; margin: 0 0 12px; }
.eval-page .change-outputs p { font-size: 48px; line-height: 1.25; margin: 0; }

`;

function Slide({ children, variant = '', sourceId }: { children: ReactNode; variant?: string; sourceId: string }) {
  const { current, total } = useSlidePageNumber();
  return (
    <section className={`eval-page ${variant}`} data-source-id={sourceId}>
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

const Disclaimer: Page = () => (
  <Slide sourceId="disclaimer">
    <h2>О каком eval говорим</h2>
    <div className="scope-grid">
      <div className="scope-card scope-out">
        <p className="scope-label">НЕ ОБСУЖДАЕМ</p>
        <h3>Eval продуктовых<br />агентов</h3>
        <div className="scope-node">Запрос пользователя</div>
        <div className="scope-arrow" aria-hidden="true">↓</div>
        <div className="scope-node scope-agent">Агент в продукте</div>
        <div className="scope-arrow" aria-hidden="true">↓</div>
        <div className="scope-node">Ответ пользователю</div>
      </div>
      <div className="scope-card scope-in">
        <p className="scope-label">ОБСУЖДАЕМ</p>
        <h3>Eval кодинговых<br />агентов</h3>
        <div className="scope-node">Задача разработки</div>
        <div className="scope-arrow" aria-hidden="true">↓</div>
        <div className="scope-node scope-agent">Кодинговый агент + harness</div>
        <div className="scope-arrow" aria-hidden="true">↓</div>
        <div className="scope-node">Изменения в коде</div>
      </div>
    </div>
  </Slide>
);

const Audience: Page = () => (
  <Slide sourceId="audience">
    <h2>У кого уже есть eval?</h2>
    <div className="audience-question">
      <span className="question-number">01</span>
      <p>У кого есть в компании eval для харнеса кодинговых агентов?</p>
    </div>
    <div className="audience-question">
      <span className="question-number">02</span>
      <p>Кто писал eval для скиллов?</p>
    </div>
  </Slide>
);

const Agenda: Page = () => (
  <Slide sourceId="agenda">
    <h2>Структура</h2>
    <div className="agenda-grid">
      <div className="agenda-part"><span>01</span><h3>Зачем</h3></div>
      <div className="agenda-part"><span>02</span><h3>Как</h3></div>
    </div>
  </Slide>
);

const WhySection: Page = () => (
  <Slide sourceId="why-section" variant="divider">
    <h2>Зачем нужен<br />корпоративный<br />eval / benchmark</h2>
  </Slide>
);

const HarnessLayers: Page = () => (
  <Slide sourceId="harness-layers">
    <h2>Что такое harness</h2>
    <div className="harness-nesting" role="img" aria-label="Вложенные уровни: корпоративный harness, soft harness, hard harness, LLM">
      <div className="harness-layer layer-corporate">
        <h3>Corporate harness</h3>
        <p>Soft harness и инженерная среда компании</p>
      </div>
      <div className="harness-layer layer-soft">
        <h3>Soft harness</h3>
        <p>Skills, инструкции, workflows, MCP</p>
      </div>
      <div className="harness-layer layer-hard">
        <h3>Hard harness</h3>
        <p>Агентный движок: Codex, Claude Code, OpenCode</p>
      </div>
      <div className="harness-layer layer-llm"><h3>LLM</h3><p>GPT, Claude, Gemini</p></div>
    </div>
  </Slide>
);

const StrategicAsset: Page = () => (
  <Slide sourceId="strategic-asset">
    <h2>Harness становится<br />стратегическим активом компании</h2>
    <table className="strategy-table">
      <thead><tr><th>Фактор</th><th>Стратегическое значение</th></tr></thead>
      <tbody>
        <tr><th>Независимость от моделей</th><td>Возможность менять LLM без потери накопленных инженерных компетенций</td></tr>
        <tr><th>Накопление знаний</th><td>Формализация корпоративных практик в инструкциях, skills, инструментах и проверках</td></tr>
        <tr><th>Масштабируемость</th><td>Улучшение харнеса повышает эффективность множества разработчиков и агентов одновременно</td></tr>
        <tr><th>Конкурентное преимущество</th><td>Компании с одинаковыми моделями могут получать принципиально разные результаты</td></tr>
      </tbody>
    </table>
  </Slide>
);

const StrategicAssetMore: Page = () => (
  <Slide sourceId="strategic-asset-more">
    <h2>Harness становится<br />стратегическим активом компании</h2>
    <table className="strategy-table">
      <thead><tr><th>Фактор</th><th>Стратегическое значение</th></tr></thead>
      <tbody>
        <tr><th>Управляемость</th><td>Возможность контролировать качество, безопасность и стоимость агентной разработки</td></tr>
        <tr><th>Преемственность</th><td>Инженерные компетенции остаются в компании при смене сотрудников и AI-вендоров</td></tr>
        <tr><th>Непрерывное улучшение</th><td>Возможность системно оптимизировать процесс разработки через eval</td></tr>
      </tbody>
    </table>
  </Slide>
);

const AssetClassification: Page = () => (
  <Slide sourceId="asset-classification">
    <h2>Что именно является<br />стратегическим активом</h2>
    <div className="asset-classification-table">
      <div className="asset-row"><strong>LLM</strong><span>GPT, Claude, Gemini</span><span className="asset-status">Внешний ресурс</span></div>
      <div className="asset-row"><strong>Hard Harness</strong><span>Codex, Claude Code, OpenCode</span><span className="asset-status">Заменяемая технология</span></div>
      <div className="asset-row"><strong>Soft Harness</strong><span>Skills, инструкции, workflows, MCP</span><strong className="asset-owned">Стратегический актив</strong></div>
      <div className="asset-row"><strong>Инженерная среда</strong><span>Тесты, стенды, контракты, CI/CD</span><strong className="asset-owned">Стратегический актив</strong></div>
      <div className="asset-row"><strong>Corporate Eval</strong><span>Задачи, верификаторы, метрики</span><strong className="asset-owned">Стратегический актив</strong></div>
    </div>
    <p className="asset-assumption">В этой классификации предполагается, что компания использует готовые модели и агентные движки, а не разрабатывает собственные.</p>
  </Slide>
);

const ExpertiseLoop: Page = () => (
  <Slide sourceId="expertise-loop">
    <h2>Харнес как капитализация<br />инженерной экспертизы</h2>
    <div className="expertise-grid">
      <div className="expertise-story">
        <div className="knowledge-stage"><span>Раньше</span><p>Экспертиза в головах сотрудников</p></div>
        <div className="knowledge-stage"><span>Затем</span><p>Регламенты, документация и автоматизированные проверки</p></div>
        <div className="knowledge-stage"><span>Harness</span><p>Механизмы, которые исполняют и применяют агенты</p></div>
      </div>
      <div className="expertise-cycle" role="img" aria-label="Цикл: инженерная экспертиза, улучшение харнеса, корпоративный eval, выявление слабых мест. Результат — рост эффективности.">
        <svg viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">
          <defs><marker id="expertise-arrow" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M2 2L10 6L2 10" fill="none" stroke="#727272" strokeWidth="2" /></marker></defs>
          <path d="M750 56H850V218" /><path d="M850 384V564H770" /><path d="M250 564H150V406" /><path d="M150 240V56H230" />
        </svg>
        <div className="cycle-box cycle-expertise"><span>Инженерная<br />экспертиза</span></div>
        <div className="cycle-box cycle-improve"><span>Улучшение<br />харнеса</span></div>
        <div className="cycle-box cycle-eval"><span>Корпоративный Eval</span></div>
        <div className="cycle-box cycle-weakness"><span>Выявление<br />слабых мест</span></div>
        <div className="cycle-center">Рост<br /><strong>эффективности</strong></div>
      </div>
    </div>
  </Slide>
);

const ConfigurationImpact: Page = () => (
  <Slide sourceId="configuration-impact">
    <h2>Любое изменение<br />может повлиять на результат</h2>
    <div className="change-inputs">
      <div>Модель</div><div>Промпт</div><div>Инструменты</div>
      <div>Скиллы</div><div>Hard harness</div><div>Архитектура приложения</div>
    </div>
    <div className="change-connector" aria-hidden="true">↓</div>
    <div className="change-outputs">
      <div><h3>Качество</h3><p>Работы харнеса над задачами</p></div>
      <div><h3>Стоимость</h3><p>Выполнения работы</p></div>
      <div><h3>Скорость</h3><p>Выполнения работы</p></div>
    </div>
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
  title: 'Хватит измерять harness на глаз: внедряем evals и метрики',
  createdAt: '2026-12-01T14:34:53.989Z',
};

export const notes: (string | undefined)[] = [
  "Рамка доклада: оцениваем кодового агента вместе с его харнесом. Не обсуждаем оценку качества AI-функции внутри продукта. Главные цели из заметки Eval: понять пользу и границы применимости своего eval и получить понятную тропу для старта.",
  "Представиться: Иван Поддубный, 15+ лет в IT, путь от fullstack через тимлида до CTO Вебпрактик. В компании 150+ человек. Рассказать об участии в программных комитетах и ростовских ИТ-сообществах. Последние 1,5 года трансформирую SDLC: 100% adoption среди разработчиков ещё в 2025, масштабирую сквозной SDD и начинаю переход к сквозным инженерам. Содержание перенесено из презентации TechWeek.",
  "Вебпрактик — веб-интегратор для корпораций. Показать клиентов на слайде. Слайд и логотипы перенесены из презентации TechWeek.",
  "Коротко представить продуктовые направления: Кордон AI — ИИ-шлюз в контуре компании, Артель AI — сотрудники и агенты на одной доске, TalentMind — оценка soft skills и совместимости по интервью. Формулировки и логотипы перенесены из презентации TechWeek.",
  "Сразу обозначить рамку: не говорим об eval продуктовых агентов. Разбираем eval для кодинговых агентов и их harness. Схемы иллюстрируют различие между задачей продуктового агента и изменением кода.",
  "Попросить поднять руки тех, у кого в компании уже есть eval для харнеса кодинговых агентов. Затем спросить, кто писал eval для скиллов. Дать аудитории время ответить.",
  "Две части доклада: зачем нужен корпоративный eval и как его строить.",
  "Перейти к разделу «Зачем нужен корпоративный eval / benchmark».",
  "Рабочая классификация для этого доклада. LLM находится внутри агентного движка — hard harness. Soft harness — skills, инструкции, workflows и MCP. Корпоративный harness дополняет их инженерной средой и практиками компании. Вложенность — наглядная схема уровней, а не утверждение об обязательной архитектуре любого продукта.",
  "Четыре фактора из канвы автора: независимость от моделей, накопление знаний, масштабируемость и конкурентное преимущество. Возможность менять LLM сохраняет накопленные инженерные компетенции. Практики формализуются в инструкциях, skills, инструментах и проверках. Улучшение harness действует сразу на многих разработчиков и агентов. Одинаковые модели не гарантируют одинакового результата у разных компаний.",
  "Продолжение таблицы автора: управляемость, преемственность и непрерывное улучшение. Контролируем качество, безопасность и стоимость. Компетенции остаются при смене людей и вендоров. Через eval системно оптимизируем разработку.",
  "Содержание скриншота автора: https://w6p.ru/MWMzN2E.png. LLM — внешний ресурс, hard harness — заменяемая технология. Soft harness, инженерная среда и corporate eval — стратегические активы. В этой классификации предполагается, что компания использует готовые модели и агентные движки, а не разрабатывает собственные.",
  "Содержание скриншота автора: https://w6p.ru/ZmI4N2Y.png. Раньше значительная часть инженерной экспертизы существовала в головах сотрудников. Затем компании начали переносить её в регламенты, документацию и автоматизированные проверки. Харнес позволяет сделать следующий шаг — превратить эту экспертизу в непосредственно исполняемые или применяемые агентами механизмы. При этом формируется цикл накопления инженерного капитала: инженерная экспертиза, улучшение харнеса, корпоративный eval, выявление слабых мест, новая инженерная экспертиза. В центре цикла — рост эффективности.",
  "Изменение модели, промпта, инструментов, скиллов, hard harness и даже архитектуры приложения может изменить качество работы харнеса над задачами, стоимость и скорость выполнения работы. Направление изменений заранее не предполагаем: важно измерять каждый из трёх результатов.",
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
  Disclaimer,
  Audience,
  Agenda,
  WhySection,
  HarnessLayers,
  StrategicAsset,
  StrategicAssetMore,
  AssetClassification,
  ExpertiseLoop,
  ConfigurationImpact,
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
