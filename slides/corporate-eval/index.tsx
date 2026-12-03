import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { Step, Steps, useSlidePageNumber } from '@open-slide/core';
import type { ReactNode } from 'react';
import bgWhite from '../../backgrounds/page white.svg';
import bgCover from '../../backgrounds/face.svg';
import bgClosing from '../../backgrounds/last page 1.svg';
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

export const design: DesignSystem = {
  palette: { bg: '#ffffff', text: '#000000', accent: '#00b0ff' },
  fonts: { display: 'Arial, "Liberation Sans", sans-serif', body: 'Arial, "Liberation Sans", sans-serif' },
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
  --section-gap: 56px; --column-gap: 48px; --card-padding: 40px;
}
.eval-page .theme-background { position: absolute; inset: 0; width: 1920px; height: 1080px; pointer-events: none; }
.eval-page > :not(.theme-background):not(style) { position: relative; }
.eval-page h2 {
  color: inherit; font-family: var(--osd-font-display); font-size: 96px;
  font-weight: 700; line-height: 1.1; letter-spacing: -2.6px; margin: 0 0 var(--section-gap);
}
.eval-page p { margin: 0 0 32px; }
.eval-page .lead { font-size: 56px; line-height: 1.35; }
.eval-page .takeaway { color: var(--highlight); font-size: 52px; font-weight: 700; line-height: 1.3; margin-top: 40px; }
.eval-page ul, .eval-page ol { padding-left: 56px; margin: 0; }
.eval-page ul { list-style-type: disc; }
.eval-page ol { list-style-type: decimal; }
.eval-page li { padding-left: 8px; }
.eval-page li::marker { color: var(--highlight); }
.eval-page :is(ul, ol) > li + li { margin-top: 16px; }
.eval-page .spaced > li + li { margin-top: 32px; }
.eval-page[data-source-id="conclusions"] .spaced > li { text-wrap: balance; }
.eval-page :is(.autonomy-points, .conclusions-list) > li:has(> [data-osd-step="pending"]) { visibility: hidden; }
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
.eval-page dl > div { display: grid; grid-template-columns: 550px 1fr; gap: var(--column-gap); padding: 28px 0; border-top: 2px solid var(--line); }
.eval-page dt { color: var(--highlight); font-weight: 700; }
.eval-page dd { margin: 0; }
.eval-page .levels, .eval-page .compact { font-size: 48px; }
.eval-page .compact > div { grid-template-columns: 520px 1fr; }
.eval-page table { width: 100%; border-collapse: collapse; font-size: 48px; line-height: 1.4; margin: 0; }
.eval-page th, .eval-page td { padding: 24px var(--column-gap) 24px 0; border-bottom: 2px solid var(--line); text-align: left; vertical-align: top; }
.eval-page tr > :last-child { padding-right: 0; }
.eval-page th { color: var(--highlight); font-weight: 700; }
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
.eval-page .intro-bio-list .intro-details { margin-top: 16px; }
.eval-page .intro-conf-logos { display: grid; grid-template-columns: repeat(8, 1fr); align-items: center; gap: 32px; margin: 20px 0 12px; }
.eval-page .intro-conf-logos img { width: 100%; height: 48px; object-fit: contain; filter: grayscale(1); }
.eval-page .intro-highlight { color: var(--highlight); }
.eval-page .intro-clients-image { position: absolute !important; left: 64px; top: 120px; width: 1690px; height: 950.625px; }
.eval-page .intro-products { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--column-gap); }
.eval-page .intro-product { border: 2px solid var(--line); border-radius: var(--osd-radius); padding: var(--card-padding); min-height: 650px; }
.eval-page .intro-product-logo { height: 120px; display: flex; align-items: center; gap: 18px; }
.eval-page .intro-product-mark { width: 80px; height: 80px; flex: none; }
.eval-page .intro-product-name { font-size: 56px; font-weight: 700; letter-spacing: -1px; white-space: nowrap; }
.eval-page .intro-product-ai { color: #b38326; }
.eval-page .intro-talentmind { width: 320px; height: 102.4px; object-fit: contain; }
.eval-page .intro-product p { font-size: 48px; line-height: 1.4; margin: 40px 0 0; }
.eval-page .scope-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--section-gap); }
.eval-page .scope-card { border: 2px solid var(--line); border-radius: var(--osd-radius); padding: var(--card-padding); background: #f5f5f5; }
.eval-page .scope-card.scope-in { border-color: #00b0ff; background: #effaff; }
.eval-page .scope-label { font-size: 36px; font-weight: 700; color: #777; margin: 0 0 16px; }
.eval-page .scope-in .scope-label { color: var(--highlight); }
.eval-page .scope-card h3 { font-size: 60px; line-height: 1.15; font-weight: 700; margin: 0 0 24px; }
.eval-page .scope-node { border: 1px solid #c5c5c5; border-radius: calc(var(--osd-radius) / 2); background: #fff; padding: 20px 24px; text-align: center; font-size: 44px; line-height: 1.25; }
.eval-page .scope-agent { font-weight: 700; }
.eval-page .scope-in .scope-agent { color: var(--highlight); border-color: #00b0ff; }
.eval-page .scope-arrow { height: 48px; font-size: 40px; line-height: 48px; text-align: center; color: #777; }
.eval-page .audience-question { display: grid; grid-template-columns: 100px 1fr; gap: 48px; padding: 48px 0; border-top: 2px solid #d5d5d5; }
.eval-page .question-number { font-size: 48px; color: var(--highlight); font-weight: 700; padding-top: 12px; }
.eval-page .audience-question p { font-size: 64px; line-height: 1.3; margin: 0; }
.eval-page .harness-nesting { position: relative; width: 1690px; height: 792px; }
.eval-page .harness-layer { position: absolute; border: 3px solid var(--osd-accent); border-radius: var(--osd-radius); padding: 28px var(--card-padding); box-sizing: border-box; }
.eval-page .harness-layer h3 { font-size: 48px; line-height: 1.15; font-weight: 700; margin: 0 0 12px; }
.eval-page .harness-layer p { font-size: 40px; line-height: 1.25; margin: 0; }
.eval-page .harness-layer .harness-examples { display: flex; gap: var(--column-gap); margin-top: 12px; font-size: 36px; color: var(--highlight); }
.eval-page .layer-corporate { inset: 0; background: #e8f7ff; }
.eval-page .layer-soft { left: 80px; right: 80px; top: 234px; bottom: 32px; background: #f0fbff; }
.eval-page .layer-hard { left: 160px; right: 160px; top: 406px; bottom: 64px; background: #f8fdff; }
.eval-page .layer-llm { left: 240px; right: 240px; top: 578px; bottom: 96px; background: #fff; display: flex; align-items: center; gap: 72px; }
.eval-page .layer-llm h3 { margin: 0; }
.eval-page[data-source-id="strategic-asset"] h2, .eval-page[data-source-id="strategic-asset-more"] h2,
.eval-page[data-source-id="asset-classification"] h2, .eval-page[data-source-id="expertise-loop"] h2 { margin-bottom: 48px; }
.eval-page .strategy-table { table-layout: fixed; font-size: 44px; line-height: 1.35; }
.eval-page .strategy-table :is(th, td) { padding-block: 16px; }
.eval-page .strategy-table th:first-child { width: 520px; }
.eval-page .strategy-table thead th { color: #656565; }
.eval-page .verifier-options-table { font-size: 38px; line-height: 1.25; }
.eval-page .verifier-options-table th[scope="rowgroup"] { padding: 8px 16px; font-size: 34px; background: color-mix(in srgb, var(--osd-accent) 8%, var(--osd-bg)); }
.eval-page .verifier-options-table th[scope="row"] { color: inherit; font-weight: 400; }
.eval-page .eval-report-example { margin-top: 56px; }
.eval-page .eval-report-example h3 { margin: 0 0 24px; font-size: 44px; line-height: 1.2; font-weight: 700; }
.eval-page .eval-report-example .harness-test-flow { margin: 0; }
.eval-page .eval-economics-table th[scope="row"] { color: inherit; }
.eval-page .asset-row { display: grid; grid-template-columns: 368px 720px 1fr; align-items: start; gap: var(--column-gap); border-top: 2px solid var(--line); padding: 16px 0; font-size: 44px; line-height: 1.3; }
.eval-page .asset-row > strong { font-weight: 700; }
.eval-page .asset-status { color: #656565; }
.eval-page .asset-owned { color: var(--highlight); }
.eval-page .asset-assumption { font-size: 36px; line-height: 1.35; color: var(--muted); margin: 32px 0 0; }
.eval-page .expertise-grid { display: grid; grid-template-columns: 730px 900px; gap: 60px; }
.eval-page .knowledge-stage { border-left: 4px solid #00b0ff; padding-left: 32px; }
.eval-page .knowledge-stage + .knowledge-stage { margin-top: 32px; }
.eval-page .knowledge-stage > span { display: block; font-size: 32px; line-height: 1.2; font-weight: 700; color: var(--highlight); }
.eval-page .knowledge-stage p { font-size: 46px; line-height: 1.35; margin: 12px 0 0; }
.eval-page .expertise-cycle { position: relative; width: 900px; height: 620px; }
.eval-page .expertise-cycle svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.eval-page .expertise-cycle svg > path { fill: none; stroke: #727272; stroke-width: 4; stroke-linejoin: round; marker-end: url(#expertise-arrow); }
.eval-page .cycle-box { position: absolute; display: flex; justify-content: center; align-items: center; box-sizing: border-box; padding: 16px 24px; text-align: center; border: 3px solid #00b0ff; background: #effaff; font-size: 36px; line-height: 1.25; border-radius: var(--osd-radius); }
.eval-page .cycle-expertise { left: 225px; top: 0; width: 450px; height: 128px; }
.eval-page .cycle-improve { left: 630px; top: 240px; width: 270px; height: 144px; }
.eval-page .cycle-eval { left: 225px; top: 492px; width: 450px; height: 128px; }
.eval-page .cycle-weakness { left: 0; top: 240px; width: 270px; height: 144px; }
.eval-page .cycle-box > span { width: 100%; }
.eval-page .cycle-center { position: absolute; left: 275px; top: 265px; width: 350px; text-align: center; font-size: 36px; line-height: 1.3; color: var(--highlight); }
.eval-page .change-inputs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px var(--column-gap); }
.eval-page .change-inputs > div { min-height: 144px; border: 2px solid var(--line); border-radius: var(--osd-radius); padding: 24px 32px; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 44px; line-height: 1.25; }
.eval-page .change-connector { height: 80px; text-align: center; font-size: 64px; line-height: 80px; color: var(--highlight); }
.eval-page .change-outputs { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--column-gap); }
.eval-page .change-outputs > div { background: #effaff; border-top: 6px solid #00b0ff; border-radius: var(--osd-radius); padding: 32px var(--card-padding); min-height: 240px; text-align: center; }
.eval-page.closing .thanks-qr img { border-radius: calc(var(--osd-radius) / 2); }
.eval-page .change-outputs h3 { font-size: 60px; line-height: 1.1; font-weight: 700; margin: 0 0 20px; }
.eval-page .change-outputs p { font-size: 44px; line-height: 1.3; margin: 0; }
.eval-page .eval-use-cases { font-size: 44px; line-height: 1.28; }
.eval-page .eval-use-cases > div { padding-block: 20px; }
.eval-page .eval-comparison { table-layout: fixed; font-size: 42px; line-height: 1.28; }
.eval-page .eval-comparison :is(th, td) { padding: 20px 0; vertical-align: middle; }
.eval-page .eval-comparison :is(th, td):not(:first-child) { text-align: center; }
.eval-page .eval-comparison th:first-child { padding-right: var(--column-gap); }
.eval-page .eval-comparison tbody th { color: inherit; font-weight: 400; }
.eval-page .eval-comparison td { color: var(--muted); }
.eval-page .eval-comparison td strong { color: var(--highlight); }
.eval-page .harness-test-flow { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; align-items: center; gap: 40px; margin: 112px 0 88px; }
.eval-page .harness-test-flow > p { display: grid; align-content: center; min-height: 176px; box-sizing: border-box; padding: 32px; border: 2px solid var(--line); border-radius: var(--osd-radius); text-align: center; font-size: 44px; line-height: 1.25; margin: 0; }
.eval-page .harness-test-flow > span { color: var(--highlight); font-size: 56px; line-height: 1; }
.eval-page .autonomy-points { display: grid; gap: 48px; list-style: none; padding: 0; }
.eval-page .autonomy-points > li { margin: 0; padding: 0; }
.eval-page .autonomy-points .takeaway { margin: 0; }
.eval-page .investment-question { color: var(--highlight); font-size: 76px; line-height: 1.15; font-weight: 700; margin: 0; }
.eval-page .eval-parts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--column-gap); margin-top: 48px; }
.eval-page .eval-part { padding: 36px var(--card-padding); border: 2px solid var(--line); border-top: 6px solid var(--osd-accent); border-radius: var(--osd-radius); }
.eval-page .eval-part h3 { font-size: 48px; line-height: 1.15; margin: 0 0 16px; }
.eval-page .eval-part p { font-size: 36px; line-height: 1.3; margin: 0; }
.eval-page .eval-part .eval-part-question { color: var(--highlight); font-size: 34px; font-weight: 700; margin-bottom: 32px; }
.eval-page .eval-parts.two-columns { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.eval-page .eval-parts.two-columns .eval-part p:last-child { font-size: 42px; }
.eval-page .environment-timeline { --endpoints-inset: calc((100% - var(--column-gap) * 2) / 6); margin-top: 40px; }
.eval-page .environment-timeline ol { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--column-gap); list-style: none; padding: 0 0 52px; }
.eval-page .environment-timeline ol::before { content: ''; position: absolute; inset: auto 96px 0 var(--endpoints-inset); height: 3px; background: var(--muted); }
.eval-page .environment-timeline ol::after { content: ''; position: absolute; right: 96px; bottom: -7px; width: 14px; height: 14px; border: solid var(--muted); border-width: 3px 3px 0 0; transform: rotate(45deg); }
.eval-page .environment-timeline li { position: relative; margin: 0; padding: 0 24px; text-align: center; }
.eval-page .environment-timeline li::after { content: ''; position: absolute; z-index: 1; left: 50%; bottom: -60px; width: 20px; height: 20px; box-sizing: border-box; border: 3px solid var(--muted); border-radius: 50%; background: var(--osd-bg); transform: translateX(-50%); }
.eval-page .environment-timeline h3 { font-size: 42px; line-height: 1.2; margin: 0 0 16px; }
.eval-page .environment-timeline p { font-size: 36px; line-height: 1.35; margin: 0; }
.eval-page .environment-replay { position: relative; display: grid; justify-items: center; align-items: end; margin: 0 calc(var(--endpoints-inset) - 1.5px); height: 104px; box-sizing: border-box; border: 3px solid var(--osd-accent); border-top: 0; border-radius: 0 0 var(--osd-radius) var(--osd-radius); }
.eval-page .environment-replay::before { content: ''; position: absolute; top: 14px; left: -9px; width: 12px; height: 12px; border: solid var(--osd-accent); border-width: 3px 0 0 3px; transform: rotate(45deg); }
.eval-page .environment-replay p { padding: 0 24px; background: var(--osd-bg); color: var(--highlight); font-weight: 700; transform: translateY(50%); }
.eval-page .environment-timeline + .takeaway { margin: 88px 0 16px; }
.eval-page .feedback-loop { --stages: 3; --loop-color: #216238; --loop-fill: #e0f2e7; }
.eval-page .feedback-loop.is-slow { --stages: 5; --loop-color: #8a4c00; --loop-fill: #fff0d6; border-top: 2px solid var(--line); margin-top: 32px; padding-top: 32px; }
.eval-page .feedback-loop h3 { margin: 0 0 24px; color: var(--loop-color); font-size: 44px; font-weight: 700; }
.eval-page .feedback-loop ol { display: grid; grid-template-columns: repeat(var(--stages), minmax(0, 1fr)); gap: var(--column-gap); list-style: none; padding: 0; }
.eval-page .feedback-loop li { position: relative; display: grid; align-items: center; min-height: 100px; box-sizing: border-box; margin: 0; padding: 20px 24px; border: 2px solid var(--loop-color); border-radius: var(--osd-radius); background: var(--loop-fill); font-size: 44px; text-align: center; }
.eval-page .feedback-loop li:not(:last-child)::after { content: '→' / ''; position: absolute; top: 50%; left: 100%; width: var(--column-gap); color: var(--loop-color); font-size: 38px; line-height: 1; transform: translateY(-50%); }
.eval-page .feedback-loop-return { --inset: calc((100% - (var(--stages) - 1) * var(--column-gap)) / var(--stages) / 2); position: relative; height: 54px; margin: 0 var(--inset); border: 3px solid var(--loop-color); border-top: 0; border-radius: 0 0 var(--osd-radius) var(--osd-radius); }
.eval-page .feedback-loop-return::before { content: ''; position: absolute; top: 7px; left: -9px; width: 12px; height: 12px; border: solid var(--loop-color); border-width: 3px 0 0 3px; transform: rotate(45deg); }
.eval-page .feedback-loop-caption { margin: 16px 0 0; font-size: 36px; text-align: center; }
.eval-page .task-source-table { font-size: 36px; line-height: 1.25; }
.eval-page .task-source-table :is(th, td) { padding-right: 40px; }
.eval-page .task-source-table :is(thead th:last-child, th[scope="rowgroup"]) { padding-right: 0; }
.eval-page .task-source-table thead th:first-child { width: 350px; }
.eval-page .task-source-table thead th:last-child { width: 310px; }
.eval-page .task-source-table .source-benefit { width: 465px; }
.eval-page .task-source-table th[scope="row"] { color: inherit; font-weight: 400; }
.eval-page .snapshot-dependency { display: grid; grid-template-columns: 196px 1fr; align-items: center; gap: 40px; }
.eval-page .snapshot-level { padding: 4px 12px; margin-block: -4px; border-radius: calc(var(--osd-radius) / 2); font-weight: 700; text-align: center; }
.eval-page .snapshot-level[data-level="high"] { background: #fae4e1; color: #962e25; }
.eval-page .snapshot-level[data-level="conditional"] { background: #fff0c2; color: #735000; }
.eval-page .snapshot-level[data-level="low"] { background: #e0f2e7; color: #216238; }
.eval-page .runner-table { font-size: 42px; line-height: 1.28; }
.eval-page .runner-table th:first-child { width: 390px; }
.eval-page .runner-table :is(th, td):nth-child(2) { width: 230px; padding-inline: 0; text-align: center; font-variant-numeric: tabular-nums; }
.eval-page .runner-table a { color: inherit; text-decoration: none; }
.eval-page .runner-table a:hover { text-decoration: underline; }
.eval-page .runner-stars-date { color: var(--muted); font-size: 32px; margin: 24px 0 0; }
.eval-page .eval-pyramid { display: grid; grid-template-columns: 920px 1fr; gap: 20px var(--column-gap); align-items: center; }
.eval-page .eval-pyramid > strong { display: grid; place-items: center; min-height: 128px; box-sizing: border-box; margin: 0 auto; padding: 28px var(--card-padding); border: 2px solid var(--osd-accent); border-radius: var(--osd-radius); background: color-mix(in srgb, var(--osd-accent) 9%, var(--osd-bg)); color: var(--highlight); font-size: 44px; line-height: 1.25; text-align: center; }
.eval-page .eval-pyramid > p { margin: 0; font-size: 42px; line-height: 1.3; }
.eval-page .eval-authoring-note { color: var(--muted); font-size: 36px; margin: 0; }
.eval-page[data-source-id="sdd-eval-metrics"] h2 { margin-bottom: 32px; }
.eval-page .sdd-metrics-table { font-size: 34px; line-height: 1.16; }
.eval-page .sdd-metrics-table :is(th, td) { padding-block: 11px; vertical-align: middle; }
.eval-page .sdd-metrics-table th:first-child { width: 840px; }
.eval-page .sdd-metrics-table :is(th, td):not(:first-child) { padding-inline: 0; text-align: center; }
.eval-page .sdd-metrics-table th[scope="row"] { color: inherit; font-weight: 400; }
.eval-page .sdd-metrics-table td { color: var(--highlight); font-weight: 700; }
.eval-page .sdd-metrics-note { font-size: 32px; line-height: 1.25; margin: 24px 0 0; }
.eval-page .sdd-metrics-note strong { color: var(--highlight); }
.eval-page .online-metrics-table { font-size: 40px; line-height: 1.2; }
.eval-page .online-metrics-table th:first-child { width: 610px; }
.eval-page .online-metrics-table th[scope="row"] { color: inherit; }
.eval-page .eval-history-context { font-size: 38px; line-height: 1.25; margin: 0 0 24px; }
.eval-page .eval-history-table { font-size: 36px; line-height: 1.23; }
.eval-page .eval-history-table th:first-child { width: 350px; }
.eval-page .eval-history-table thead th:nth-child(2) { width: 650px; }
.eval-page .eval-history-table :is(th, td) { vertical-align: middle; }
.eval-page .eval-history-table th[scope="row"] { color: inherit; }
.eval-page .eval-history-table .harbor-plugin { color: var(--highlight); font-weight: 700; }
.eval-page .eval-history-next { color: var(--highlight); font-size: 38px; font-weight: 700; margin: 28px 0 0; }
.eval-page .online-eval-cycle {
  --node-height: 144px;
  --node-gap: 52px;
  width: 980px;
  margin: 0 auto;
}
.eval-page .online-eval-cycle ol { display: grid; gap: var(--node-gap); list-style: none; padding: 0; }
.eval-page .online-eval-cycle li {
  position: relative; display: grid; place-content: center; gap: 6px;
  height: var(--node-height); box-sizing: border-box; margin: 0; padding: 16px var(--card-padding);
  border: 2px solid var(--line); border-radius: var(--osd-radius); text-align: center;
  background: color-mix(in srgb, var(--osd-text) 2%, var(--osd-bg));
}
.eval-page .online-eval-cycle li.is-online {
  border-color: var(--osd-accent);
  background: color-mix(in srgb, var(--osd-accent) 9%, var(--osd-bg));
}
.eval-page .online-eval-cycle h3 { margin: 0; font-size: 44px; font-weight: 700; line-height: 1.1; }
.eval-page .online-eval-cycle p { margin: 0; font-size: 36px; line-height: 1.2; color: var(--muted); }
.eval-page .online-eval-cycle li:not(:last-child)::before {
  content: ''; position: absolute; top: calc(100% + 10px); left: calc(50% - 1.5px);
  height: calc(var(--node-gap) - 20px); border-left: 3px solid var(--muted);
}
.eval-page .online-eval-cycle li:not(:last-child)::after {
  content: ''; position: absolute; top: calc(100% + var(--node-gap) - 24px); left: calc(50% - 8px);
  width: 13px; height: 13px; border: solid var(--muted); border-width: 0 3px 3px 0; transform: rotate(45deg);
}
.eval-page .online-eval-return {
  position: absolute; left: -132px; width: 120px;
  top: calc(var(--node-height) / 2); bottom: calc(var(--node-height) / 2);
  border: 3px dashed var(--highlight); border-right: 0;
  border-radius: var(--osd-radius) 0 0 var(--osd-radius);
}
.eval-page .online-eval-return::after {
  content: ''; position: absolute; top: -9.5px; right: 2px; width: 13px; height: 13px;
  border: solid var(--highlight); border-width: 3px 3px 0 0; transform: rotate(45deg);
}
.eval-page .benchmark-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px var(--column-gap); margin-top: 48px; padding-left: 32px; font-size: 42px; line-height: 1.35; }
.eval-page .benchmark-list > li { margin: 0; }
.eval-page .benchmark-list a { color: inherit; text-decoration: none; }
.eval-page .benchmark-list a:hover { text-decoration: underline; }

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
      <li>Помогаю в качестве организатора некоторым ростовским ИТ-сообществам</li>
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
        <p>ИИ-шлюз в контуре компании: защита персональных данных и контроль расходов на модели</p>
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
    <h2 style={{ top: 12 }}>Вопросы к залу</h2>
    <Steps>
      <Step>
        <div className="audience-question">
          <span className="question-number">01</span>
          <p>У кого есть в компании eval для харнеса кодинговых агентов?</p>
        </div>
      </Step>
      <Step>
        <div className="audience-question">
          <span className="question-number">02</span>
          <p>Кто писал eval для скиллов?</p>
        </div>
      </Step>
    </Steps>
  </Slide>
);

const Agenda: Page = () => (
  <Slide sourceId="agenda">
    <h2 style={{ top: 12 }}>О чём поговорим</h2>
    <ul>
      <li>Зачем команде корпоративный eval</li>
      <li>Как построить свой eval</li>
    </ul>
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
    <div className="harness-nesting" role="group" aria-label="Вложенные уровни harness">
      <div className="harness-layer layer-corporate">
        <h3>Corporate harness</h3>
        <p>Soft harness и инженерная среда компании</p>
        <p className="harness-examples">
          <span>Контракты API в OpenAPI</span>
          <span>Стенды с тестовыми данными</span>
          <span>Тесты и линтер в CI</span>
        </p>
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
          <path d="M750 64H850V218" /><path d="M850 384V556H770" /><path d="M250 556H150V406" /><path d="M150 240V64H230" />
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


const EvalUseCases: Page = () => (
  <Slide sourceId="eval-use-cases">
    <h2>Где помогает корпоративный eval</h2>
    <dl className="compact eval-use-cases">
      <div><dt>Настроить харнес</dt><dd>Меняем промпт, инструменты или скиллы и замеряем качество, стоимость и скорость.</dd></div>
      <div><dt>Сменить модель</dt><dd>Проверяем, можно ли решать задачи дешевле и быстрее при приемлемом качестве.</dd></div>
      <div><dt>Убедить команду</dt><dd>Показываем, на каких задачах команды новая модель справляется лучше.</dd></div>
      <div><dt>Проверить эффект</dt><dd>Сравниваем замеры до и после правки, чтобы понять, стало ли лучше.</dd></div>
      <div><dt>Поймать регрессии</dt><dd>Регулярно проверяем работу агента, в том числе после изменений в архитектуре проекта.</dd></div>
    </dl>
  </Slide>
);

const HarnessTests: Page = () => (
  <Slide sourceId="harness-tests">
    <h2>Eval — автотесты для харнеса</h2>
    <div className="harness-test-flow">
      <p>Меняем харнес</p>
      <span aria-hidden="true">→</span>
      <p>Запускаем eval<br />на наших задачах</p>
      <span aria-hidden="true">→</span>
      <p>Сверяем качество<br />с базовой версией</p>
    </div>
    <p className="takeaway">Развиваем ключевой актив компании<br />и ловим регрессии до внедрения</p>
  </Slide>
);

const EvalForAutonomy: Page = () => (
  <Slide sourceId="eval-for-autonomy">
    <h2 style={{ top: 12 }}>Автономность</h2>
    <ul className="autonomy-points" role="list">
      <li className="lead">
        <Steps>
          <Step>Кто уже идёт в автономность или думает об этом? <span aria-hidden="true">🙋</span></Step>
        </Steps>
      </li>
      <li>
        <Steps>
          <Step>
            <p className="takeaway">Идти в автономность без eval невозможно.<br />Человек перестаёт быть контуром контроля.</p>
          </Step>
        </Steps>
      </li>
    </ul>
  </Slide>
);

function EvalComparisonRow({ goal, benchmark, own }: { goal: string; benchmark: boolean; own: boolean }) {
  return (
    <tr>
      <th scope="row">{goal}</th>
      <td>{benchmark ? <strong>Да</strong> : 'Нет'}</td>
      <td>{own ? <strong>Да</strong> : 'Нет'}</td>
    </tr>
  );
}

const OwnEval: Page = () => (
  <Slide sourceId="own-eval">
    <h2 style={{ top: 12 }}>Почему нужен свой eval</h2>
    <table className="eval-comparison">
      <thead>
        <tr>
          <th scope="col" style={{ width: '50%' }}>Цель</th>
          <th scope="col" style={{ width: '31%' }}>Публичный бенчмарк</th>
          <th scope="col">Свой eval</th>
        </tr>
      </thead>
      <tbody>
        <EvalComparisonRow goal="Сравнить модели на одних задачах" benchmark own />
        <EvalComparisonRow goal="Свериться с публичным рейтингом" benchmark own={false} />
        <EvalComparisonRow goal="Выбрать модель под задачи команды" benchmark={false} own />
        <EvalComparisonRow goal="Проверить скилл на своих задачах" benchmark={false} own />
        <EvalComparisonRow goal="Убедить команду на её задачах" benchmark={false} own />
        <EvalComparisonRow goal="Ловить регрессии в своём проекте" benchmark={false} own />
      </tbody>
    </table>
  </Slide>
);

const EvalInvestment: Page = () => (
  <Slide sourceId="eval-investment">
    <h2>Нужно ли инвестировать в eval?</h2>
    <Steps>
      <Step>
        <h3 className="investment-question">А нужно ли инвестировать в харнес?</h3>
      </Step>
      <Step>
        <ul className="spaced" style={{ marginTop: 56 }}>
          <li><strong>Eval ведёт команда харнеса.</strong> Это её главные автотесты, которые помогают быстрее внедрять изменения.</li>
          <li><strong>В зрелой команде</strong> каждый может добавлять задачи и проверки.</li>
        </ul>
      </Step>
    </Steps>
  </Slide>
);

const WhyTakeaways: Page = () => (
  <Slide sourceId="why-takeaways">
    <h2 style={{ top: 12 }}>Зачем нужны eval</h2>
    <ul className="spaced">
      <li>Корпоративный харнес — инженерный актив компании</li>
      <li>Без eval развитие корпоративного харнеса превращается в&nbsp;программирование на ощущениях.</li>
      <li>Eval показывает, как правки влияют на качество, стоимость и скорость</li>
      <li>Регулярные прогоны ловят регрессии при автономной работе</li>
      <li><strong>Без эвалов не замыкается цикл улучшения</strong></li>
    </ul>
    <p className="takeaway">Если развиваем харнес, вкладываемся в свой eval</p>
  </Slide>
);

const HowSection: Page = () => (
  <Slide sourceId="how-section" variant="divider">
    <h2>Как построить<br />корпоративный eval<br />для кодинговых агентов</h2>
  </Slide>
);

const EvalAcrossStacks: Page = () => (
  <Slide sourceId="eval-across-stacks">
    <h2 style={{ top: 12 }}>Два проекта, два набора eval</h2>
    <p className="lead">Мы начали с двух проектов с разными стеками<br />и&nbsp;подходами к разработке.</p>
    <dl className="compact eval-use-cases">
      <div><dt>Для каждого проекта</dt><dd>Свои задачи, стенд и правила приёмки.</dd></div>
      <div><dt>Можно унифицировать</dt><dd>Формат запуска и отчёта по метрикам.</dd></div>
    </dl>
  </Slide>
);

function EvalPart({ title, question, example }: { title: string; question: string; example: string }) {
  return (
    <section className="eval-part">
      <h3>{title}</h3>
      <p className="eval-part-question">{question}</p>
      <p>{example}</p>
    </section>
  );
}

const EvalAnatomy: Page = () => (
  <Slide sourceId="eval-anatomy">
    <h2 style={{ top: 12 }}>Из чего состоит eval</h2>
    <p className="lead">Eval — воспроизводимая проверка агента на наборе задач.</p>
    <div className="eval-parts">
      <EvalPart
        title="Задачи"
        question="Что поручаем агенту?"
        example="Починить отмену печати. Сейчас отменённое задание остаётся в очереди."
      />
      <EvalPart
        title="Среда"
        question="Где агент работает?"
        example="Версия приложения с ошибкой. В тестовой очереди два задания."
      />
      <EvalPart
        title="Верификаторы"
        question="Как проверяем результат?"
        example="Автотест отменяет первое задание и проверяет, что в очереди осталось только второе."
      />
    </div>
  </Slide>
);

const Practices: Page = () => (
  <Slide sourceId="practices">
    <h2 style={{ top: 12 }}>Публичные бенчмарки<br />как инженерные практики</h2>
    <p className="lead">Изучаем их методику и берём практики для своего eval.</p>
    <ul className="benchmark-list">
      <li><a href="https://developer.android.com/bench" target="_blank" rel="noreferrer">Android Bench 2.0</a></li>
      <li><a href="https://deepswe.datacurve.ai/blog/deepswe-v1-1" target="_blank" rel="noreferrer">DeepSWE v1.1</a></li>
      <li><a href="https://github.com/LiberCoders/FeatureBench" target="_blank" rel="noreferrer">FeatureBench v1.1</a></li>
      <li><a href="https://cognition.com/blog/frontier-code-2.0" target="_blank" rel="noreferrer">FrontierCode 2.0</a></li>
      <li><a href="https://www.frontierswe.com/blog/v2" target="_blank" rel="noreferrer">FrontierSWE V2</a></li>
      <li><a href="https://github.com/SprocketLab/slop-code-bench" target="_blank" rel="noreferrer">SlopCodeBench</a></li>
      <li><a href="https://github.com/microsoft/SWE-bench-Live" target="_blank" rel="noreferrer">SWE-bench-Live</a></li>
      <li><a href="https://labs.scale.com/leaderboard/swe_bench_pro_public_v2" target="_blank" rel="noreferrer">SWE-Bench Pro V2</a></li>
      <li><a href="https://arxiv.org/abs/2603.03823" target="_blank" rel="noreferrer">SWE-CI</a></li>
      <li><a href="https://www.swemarathon.org/" target="_blank" rel="noreferrer">SWE-Marathon</a></li>
      <li><a href="https://swe-rebench.com/about" target="_blank" rel="noreferrer">SWE-rebench</a></li>
      <li><a href="https://www.tbench.ai/news/terminal-bench-4-1" target="_blank" rel="noreferrer">Terminal-Bench 4.1</a></li>
    </ul>
  </Slide>
);

const EvalTasksSection: Page = () => (
  <Slide sourceId="eval-tasks-section" variant="divider">
    <h2>Как выбрать<br />задачи для eval</h2>
  </Slide>
);

const EvalTaskSelection: Page = () => (
  <Slide sourceId="eval-task-selection">
    <h2 style={{ top: 12 }}>Сначала решаем, что измеряем</h2>
    <dl className="compact eval-use-cases">
      <div><dt>Типовая работа</dt><dd>Берём частые задачи команды, например правки API или интерфейса.</dd></div>
      <div><dt>Дорогие ошибки</dt><dd>Добавляем сбои, которые важно заметить до внедрения.</dd></div>
      <div><dt>Изменения харнеса</dt><dd>Подбираем сценарии, где агенту нужен скилл или инструмент, который мы меняем.</dd></div>
    </dl>
    <p className="takeaway">У каждой задачи есть проверяемый результат.</p>
  </Slide>
);

const snapshotLevelLabels = { high: 'Высокая', conditional: 'Условная', low: 'Низкая' };

function TaskSourceRow({ group, rowSpan, method, benefit, limitation, environment, snapshotLevel, compareEnvironment }: {
  group?: string;
  rowSpan?: number;
  method: string;
  benefit: string;
  limitation: string;
  environment: string;
  snapshotLevel: keyof typeof snapshotLevelLabels;
  compareEnvironment: boolean;
}) {
  return (
    <tr>
      <th scope="row">{method}</th>
      {compareEnvironment ? (
        <td>
          <div className="snapshot-dependency">
            <span className="snapshot-level" data-level={snapshotLevel}>{snapshotLevelLabels[snapshotLevel]}</span>
            <span>{environment}</span>
          </div>
        </td>
      ) : <><td>{benefit}</td><td>{limitation}</td></>}
      {group && <th scope="rowgroup" rowSpan={rowSpan}>{group}</th>}
    </tr>
  );
}

function TaskSourceTable({ compareEnvironment = false }: { compareEnvironment?: boolean }) {
  return (
    <table className="strategy-table task-source-table">
      <thead>
        <tr>
          <th scope="col">Способ</th>
          {compareEnvironment ? (
            <th scope="col">Зависимость от старого снимка</th>
          ) : (
            <><th className="source-benefit" scope="col">Плюс</th><th scope="col">Ограничение</th></>
          )}
          <th scope="col">Группа</th>
        </tr>
      </thead>
      <tbody>
        <TaskSourceRow compareEnvironment={compareEnvironment} group="Работа команды" rowSpan={2} method="Закрытые задачи" benefit="Есть принятое решение" limitation="Нужно восстановить среду" snapshotLevel="high" environment="Нужен коммит до исправления" />
        <TaskSourceRow compareEnvironment={compareEnvironment} method="Из бэклога" benefit="Актуальный контекст" limitation="Эталон появится позже" snapshotLevel="high" environment="Фиксируем код до реализации" />
      </tbody>
      <tbody>
        <TaskSourceRow compareEnvironment={compareEnvironment} group="Ошибки агента" method="Из сбоев" benefit="Ловим повторы ошибок" limitation="Перекос к известным сбоям" snapshotLevel="conditional" environment="Если сбой есть только на старой версии" />
      </tbody>
      <tbody>
        <TaskSourceRow compareEnvironment={compareEnvironment} group="Проектирование" method="От экспертов" benefit="Выбираем навык" limitation="Много ручной подготовки" snapshotLevel="low" environment="Строим под текущую архитектуру" />
      </tbody>
      <tbody>
        <TaskSourceRow compareEnvironment={compareEnvironment} group="Генерация" rowSpan={3} method="Синтетика" benefit="Быстро набрать задачи" limitation="Риск ошибочных условий" snapshotLevel="conditional" environment="Зависит от версии кода на входе" />
        <TaskSourceRow compareEnvironment={compareEnvironment} method="Мутации" benefit="Дефект уже известен" limitation="Риск нетипичного дефекта" snapshotLevel="low" environment="Вносим дефект в текущий код" />
        <TaskSourceRow compareEnvironment={compareEnvironment} method="Шаблоны" benefit="Много вариантов задачи" limitation="Один тип сценария" snapshotLevel="low" environment="Обновляем среду вместе с шаблоном" />
      </tbody>
      <tbody>
        <TaskSourceRow compareEnvironment={compareEnvironment} group="Бенчмарки" method="Адаптация" benefit="Готовая идея" limitation="Переделываем среду и тесты" snapshotLevel="low" environment="Переносим сценарий на текущий код" />
      </tbody>
    </table>
  );
}

const TaskSources: Page = () => (
  <Slide sourceId="task-sources">
    <h2 style={{ top: 12 }}>Откуда брать задачи для eval</h2>
    <TaskSourceTable />
  </Slide>
);

const TasksFromDelivery: Page = () => (
  <Slide sourceId="tasks-from-delivery">
    <h2 style={{ top: 12 }}>Из работы команды</h2>
    <div className="eval-parts two-columns">
      <EvalPart
        title="Закрытая задача"
        question="Восстанавливаем контекст"
        example="Берём тикет и принятый PR. Восстанавливаем код и окружение до правки."
      />
      <EvalPart
        title="Задача из бэклога"
        question="Фиксируем контекст заранее"
        example="Сохраняем код, требования и инструменты до начала работы. После мержа проверяем тесты на принятом решении."
      />
    </div>
  </Slide>
);

const TasksFromFailures: Page = () => (
  <Slide sourceId="tasks-from-failures">
    <h2 style={{ top: 12 }}>Из ошибок агента</h2>
    <div className="harness-test-flow">
      <p>Агент очистил<br />всю очередь</p>
      <span aria-hidden="true">→</span>
      <p>Воспроизводим<br />ошибку агента</p>
      <span aria-hidden="true">→</span>
      <p>Добавляем тест<br />на отмену задания</p>
    </div>
    <p className="takeaway">После правки харнеса прогоняем тот же сценарий</p>
  </Slide>
);

const TasksFromExperts: Page = () => (
  <Slide sourceId="tasks-from-experts">
    <h2 style={{ top: 12 }}>Задачи от экспертов</h2>
    <dl className="compact eval-use-cases">
      <div><dt>Навык</dt><dd>Соблюдать границы модулей.</dd></div>
      <div><dt>Задание</dt><dd>Изменить логику статусов заданий печати.</dd></div>
      <div><dt>Проверка</dt><dd>Правка внутри модуля, API сохраняет совместимость.</dd></div>
    </dl>
  </Slide>
);

const GeneratedTasks: Page = () => (
  <Slide sourceId="generated-tasks">
    <h2 style={{ top: 12 }}>Генерируем задачи и варианты</h2>
    <div className="eval-parts">
      <EvalPart
        title="Синтетика"
        question="Модель пишет условие"
        example="Например, обработать отмену уже завершённой печати. Инженер проверяет постановку."
      />
      <EvalPart
        title="Мутации"
        question="Вносим дефект в код"
        example="Ломаем порядок заданий в очереди. Агенту поручаем найти и исправить дефект."
      />
      <EvalPart
        title="Шаблоны"
        question="Меняем входные данные"
        example="Варьируем размер очереди и позицию отменяемого задания. Правило проверки одно."
      />
    </div>
  </Slide>
);

const AdaptedTasks: Page = () => (
  <Slide sourceId="adapted-tasks">
    <h2 style={{ top: 12 }}>Адаптируем публичный сценарий</h2>
    <div className="eval-parts two-columns">
      <EvalPart
        title="Что берём"
        question="Из Android Bench 2.0"
        example="Сценарий миграции интерфейса и идею проверять поведение в эмуляторе."
      />
      <EvalPart
        title="Что меняем"
        question="Под свой проект"
        example="Переносим экран очереди печати на новый UI-стек. Проверяем отмену, порядок и статусы заданий."
      />
    </div>
  </Slide>
);

function EnvironmentTimelineEvent({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li>
      <h3>{title}</h3>
      <p>{children}</p>
    </li>
  );
}

const TaskEnvironmentDrift: Page = () => (
  <Slide sourceId="task-environment-drift">
    <h2 style={{ top: 12 }}>Когда среда eval устаревает</h2>
    <div className="environment-timeline">
      <ol aria-label="Что происходит с задачей и её средой">
        <EnvironmentTimelineEvent title="Зафиксировали задачу">
          Сохранили коммит с ошибкой в очереди печати.
        </EnvironmentTimelineEvent>
        <EnvironmentTimelineEvent title="Обновили проект">
          Перенесли очередь в новый модуль. Обновили скилл.
        </EnvironmentTimelineEvent>
        <EnvironmentTimelineEvent title="Запустили eval">
          Проверяем работу агента на сохранённой задаче.
        </EnvironmentTimelineEvent>
      </ol>
      <div className="environment-replay"><p>Раннер поднимает среду из старого коммита</p></div>
    </div>
    <p className="takeaway">Экспертные задачи ставим на текущем коде.</p>
    <p>Так eval покажет эффект изменений архитектуры и скиллов.</p>
  </Slide>
);

const TaskEnvironmentComparison: Page = () => (
  <Slide sourceId="task-environment-comparison">
    <h2 style={{ top: 12 }}>Какие задачи привязаны к снимку</h2>
    <TaskSourceTable compareEnvironment />
  </Slide>
);

const EvalTaskDrift: Page = () => (
  <Slide sourceId="eval-task-drift">
    <h2 style={{ top: 12 }}>Eval-задачи тоже устаревают</h2>
    <dl className="compact eval-use-cases">
      <div><dt>Задача уже решена</dt><dd>Нужное поведение появилось в текущем коде.</dd></div>
      <div><dt>Задача упростилась</dt><dd>Новый общий компонент выполняет часть работы.</dd></div>
      <div><dt>Проект изменился</dt><dd>Сценарий потерял актуальность, требования изменились или верификатор остался на старой архитектуре.</dd></div>
    </dl>
    <p className="takeaway" style={{ marginBottom: 16 }}>После обновления кода перепроверяем задачи и проверки.</p>
    <p>No-op выявляет задачи, которые проходят проверку без правок.</p>
  </Slide>
);

const ModelAssistedEval: Page = () => (
  <Slide sourceId="model-assisted-eval">
    <h2 style={{ top: 12 }}>Как модель помогает собирать eval</h2>
    <dl className="compact eval-use-cases">
      <div><dt>Задачи</dt><dd>Собирает черновик условия из тикета и PR, предлагает варианты и граничные случаи.</dd></div>
      <div><dt>Проверки</dt><dd>Готовит черновики тестов и предлагает сценарии.</dd></div>
      <div><dt>Приёмка</dt><dd>Инженер проверяет каждое условие и тест. Прогоняет проверки до и после исправления.</dd></div>
    </dl>
    <p className="takeaway">По нашему опыту, качество eval от агента пока нестабильно.</p>
    <p className="eval-authoring-note">Возможно, нам пока не хватает подходящих скиллов.</p>
  </Slide>
);

const OurEvalTasks: Page = () => (
  <Slide sourceId="our-eval-tasks">
    <h2 style={{ top: 12 }}>Наш выбор задач</h2>
    <dl className="compact eval-use-cases">
      <div><dt>Что придумали</dt><dd>Объёмную фичу, которую оставили только для eval.</dd></div>
      <div><dt>На чём построили</dt><dd>На сущностях проекта и связях между ними.</dd></div>
      <div><dt>Размер набора</dt><dd>Пока четыре задачи, связанные одной фичей.</dd></div>
      <div><dt>Покрытие</dt><dd>Вместе они охватывают разные части проекта и проверяют разные аспекты реализации фичи.</dd></div>
    </dl>
  </Slide>
);

const EvalEnvironmentsSection: Page = () => (
  <Slide sourceId="eval-environments-section" variant="divider">
    <h2>Как подготовить<br />среду для eval</h2>
  </Slide>
);

const EvalEnvironmentAnatomy: Page = () => (
  <Slide sourceId="eval-environment-anatomy">
    <h2 style={{ top: 12 }}>Что входит в среду eval</h2>
    <p>Среда задаёт условия, в которых агент решает задачу.</p>
    <dl className="compact eval-use-cases">
      <div><dt>Код и runtime</dt><dd>Репозиторий, версия языка, библиотеки.</dd></div>
      <div><dt>Сервисы и данные</dt><dd>База, очереди, внешние API или моки, тестовые данные.</dd></div>
      <div><dt>Инструменты</dt><dd>Документация, CLI, MCP, браузер, логи и отладчик.</dd></div>
      <div><dt>Доступ и ресурсы</dt><dd>Права, сеть, лимиты времени, памяти и токенов.</dd></div>
    </dl>
  </Slide>
);

const EvalEnvironmentRecommendation: Page = () => (
  <Slide sourceId="eval-environment-recommendation">
    <h2 style={{ top: 12 }}>Начинаем с dev-стенда</h2>
    <dl className="compact eval-use-cases">
      <div><dt>Локальный прогон</dt><dd>Берём за основу dev-стенд проекта, где агент может сразу запустить тесты.</dd></div>
      <div><dt>Моки</dt><dd>Мокаем максимум зависимостей. Поднимаем только те сервисы, которые проверяем.</dd></div>
    </dl>
    <p className="takeaway">Быстрая обратная связь даёт больше итераций за то же время.</p>
  </Slide>
);

const EvalEnvironmentSetup: Page = () => (
  <Slide sourceId="eval-environment-setup">
    <h2 style={{ top: 12 }}>Что фиксируем перед прогоном</h2>
    <dl className="compact eval-use-cases">
      <div><dt>Версии</dt><dd>Коммит, зависимости, версии скиллов и верификаторов.</dd></div>
      <div><dt>Стартовое состояние</dt><dd>Восстанавливаем тестовые данные и файлы.</dd></div>
      <div><dt>Конфигурация</dt><dd>Сохраняем настройки харнеса, права, сеть и лимиты.</dd></div>
      <div><dt>Изоляция</dt><dd>Разделяем состояние параллельных прогонов.</dd></div>
    </dl>
    <p className="takeaway">Сбои стенда учитываем отдельно от ошибок агента.</p>
  </Slide>
);

const EvalEnvironmentMeasurement: Page = () => (
  <Slide sourceId="eval-environment-measurement">
    <h2 style={{ top: 12 }}>Строгий подход к eval</h2>
    <p>Для корректного сравнения заранее фиксируем условия.</p>
    <div className="eval-parts two-columns">
      <EvalPart
        title="Фиксируем среду"
        question="Сравниваем версии харнеса"
        example="Гоняем старый и новый скилл на том же коде, с теми же данными и проверками."
      />
      <EvalPart
        title="Меняем среду"
        question="Измеряем эффект инфраструктуры"
        example="Ускоряем запуск тестов и смотрим, как изменились качество и время решения при той же модели и скиллах."
      />
    </div>
    <p className="takeaway">Меняем один фактор за раз.</p>
  </Slide>
);

const EvalAdaptiveApproach: Page = () => (
  <Slide sourceId="eval-adaptive-approach">
    <h2 style={{ top: 12 }}>Адаптивный подход к eval</h2>
    <dl className="compact eval-use-cases">
      <div><dt>Быстрый сигнал</dt><dd>Запускаем новый скилл на актуальном коде. Сверяемся с порогами качества и смотрим результаты по группам задач.</dd></div>
      <div><dt>Если есть просадка</dt><dd>Сравниваем старый и новый скилл на одном коммите с одинаковыми задачами и проверками.</dd></div>
      <div><dt>Если причина неясна</dt><dd>Проверяем скилл отдельно. По очереди меняем инструкции или инструменты.</dd></div>
    </dl>
  </Slide>
);

const EvalRegressionBaseline: Page = () => (
  <Slide sourceId="eval-regression-baseline">
    <h2 style={{ top: 12 }}>Регрессионный eval</h2>
    <div className="eval-parts two-columns">
      <EvalPart
        title="Фиксированные задачи"
        question="Один контрольный набор"
        example="Сохраняем постановки, критерии приёмки и версии верификаторов."
      />
      <EvalPart
        title="Фиксированная среда"
        question="Один снимок проекта"
        example="Фиксируем коммит, зависимости, тестовые данные и лимиты."
      />
    </div>
    <p className="takeaway">Повторяем контрольный прогон после изменений харнеса.</p>
  </Slide>
);

const EvalAdaptiveControls: Page = () => (
  <Slide sourceId="eval-adaptive-controls">
    <h2 style={{ top: 12 }}>Что скрывает общий балл</h2>
    <p>Условный пример. Доля зачтённых задач после обновления кода и скилла.</p>
    <div className="eval-parts two-columns">
      <EvalPart
        title="По истории прогонов"
        question="65% → 70% (+5 п. п.)"
        example="Код и скилл обновились между прогонами."
      />
      <EvalPart
        title="A/B на одном коммите"
        question="80% → 70% (−10 п. п.)"
        example="Старый и новый скилл сравнили на текущем коде."
      />
    </div>
    <p className="takeaway">Критичные скиллы проверяем A/B регулярно.</p>
  </Slide>
);

function EvalFeedbackLoop({ slow = false, title, caption, children }: {
  slow?: boolean;
  title: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <section className={slow ? 'feedback-loop is-slow' : 'feedback-loop'}>
      <h3>{title}</h3>
      <ol aria-label={title}>{children}</ol>
      <div className="feedback-loop-return" aria-hidden="true" />
      <p className="feedback-loop-caption">{caption}</p>
    </section>
  );
}

const EvalFeedbackLoops: Page = () => (
  <Slide sourceId="eval-feedback-loops">
    <h2 style={{ top: 12 }}>Скорость обратной связи</h2>
    <EvalFeedbackLoop title="Быстрая обратная связь" caption="Короткий цикл итерации">
      <li>Код</li><li>Локальный тест</li><li>Исправление</li>
    </EvalFeedbackLoop>
    <EvalFeedbackLoop slow title="Медленная обратная связь" caption="Длинный цикл итерации">
      <li>Код</li><li>Push</li><li>CI/CD</li><li>Стенд</li><li>Тест</li>
    </EvalFeedbackLoop>
  </Slide>
);

const OurEvalEnvironments: Page = () => (
  <Slide sourceId="our-eval-environments">
    <h2 style={{ top: 12 }}>Наш выбор среды</h2>
    <dl className="compact eval-use-cases">
      <div><dt>Основа</dt><dd>Dev-стенд своего проекта для каждого набора eval.</dd></div>
      <div><dt>Зависимости</dt><dd>Мокаем максимум зависимостей. Реальными оставляем те, чью работу проверяем.</dd></div>
      <div><dt>Раннер</dt><dd>Сначала пробовали DeepEval, затем выбрали Harbor.</dd></div>
      <div><dt>Подход</dt><dd>Адаптивный. Первый прогон на актуальном коде.</dd></div>
      <div><dt>Зачем</dt><dd>Быстро прогоняем eval и проверяем именно то поведение, ради которого собрали задачу.</dd></div>
    </dl>
    <p className="takeaway" style={{ marginBottom: 16 }}>Код обновляем между экспериментами.</p>
    <p>Для сравнения фиксируем коммит и условия прогона.</p>
  </Slide>
);

const EvalVerifiersSection: Page = () => (
  <Slide sourceId="eval-verifiers-section" variant="divider">
    <h2>Как сделать<br />верификаторы</h2>
  </Slide>
);

const EvalVerifierOptions: Page = () => (
  <Slide sourceId="eval-verifier-options">
    <h2 style={{ top: 12 }}>Чем проверять результат</h2>
    <table className="strategy-table verifier-options-table">
      <thead><tr><th scope="col">Проверка</th><th scope="col">Что проверяет</th></tr></thead>
      <tbody>
        <tr><th scope="rowgroup" colSpan={2}>Детерминированные</th></tr>
        <tr><th scope="row">Юнит-тесты</th><td>Ошибки в локальной логике.</td></tr>
        <tr><th scope="row">Интеграция и E2E</th><td>Сбои на стыках и в сквозных сценариях.</td></tr>
        <tr><th scope="row">Контрактные тесты</th><td>Нарушения соглашений между системами.</td></tr>
        <tr><th scope="row">Статический анализ</th><td>Нарушения формализованных правил в коде.</td></tr>
      </tbody>
      <tbody>
        <tr><th scope="rowgroup" colSpan={2}>Недетерминированные</th></tr>
        <tr><th scope="row">Нагрузочные тесты</th><td>Просадку производительности. Замер зависит от среды.</td></tr>
        <tr><th scope="row">Оценка моделью</th><td>Признаки качества, которые трудно выразить тестом.</td></tr>
        <tr><th scope="row">Ревью инженера</th><td>Спорные решения, где нужен контекст проекта.</td></tr>
      </tbody>
    </table>
  </Slide>
);

const EvalVerifierCriteria: Page = () => (
  <Slide sourceId="eval-verifier-criteria">
    <h2 style={{ top: 12 }}>Что считать правильной правкой</h2>
    <dl className="compact eval-use-cases">
      <div><dt>Новое поведение</dt><dd>Отменённое задание исчезает из очереди.</dd></div>
      <div><dt>Регрессии</dt><dd>Остальные задания сохраняются в прежнем порядке.</dd></div>
      <div><dt>Ограничения</dt><dd>API сохраняет контракт, а правка остаётся в модуле очереди.</dd></div>
    </dl>
    <p className="takeaway">Все критерии приёмки известны агенту заранее.</p>
  </Slide>
);

const EvalVerifierValidation: Page = () => (
  <Slide sourceId="eval-verifier-validation">
    <h2 style={{ top: 12 }}>Проверяем сам верификатор</h2>
    <div className="eval-parts">
      <EvalPart
        title="Верные решения"
        question="Ожидаем зачёт"
        example="Эталон и другая корректная реализация проходят проверку."
      />
      <EvalPart
        title="Код без правки"
        question="Ожидаем отказ"
        example="Проверка ловит исходную ошибку."
      />
      <EvalPart
        title="Правка с ошибкой"
        question="Ожидаем отказ"
        example="Первое задание отменилось, но второе тоже исчезло."
      />
    </div>
  </Slide>
);

const EvalVerifierIsolation: Page = () => (
  <Slide sourceId="eval-verifier-isolation">
    <h2 style={{ top: 12 }}>Независимая итоговая проверка</h2>
    <div className="harness-test-flow" style={{ margin: '72px 0 56px' }}>
      <p>Агент решает<br />задачу</p>
      <span aria-hidden="true">→</span>
      <p>Патч или<br />артефакт</p>
      <span aria-hidden="true">→</span>
      <p>Раннер запускает<br />верификатор</p>
    </div>
    <p>Итоговые тесты и запись оценки защищены от изменений со стороны агента.</p>
    <p>У агента есть требования и инструменты для самопроверки.</p>
  </Slide>
);

const OurEvalVerifiers: Page = () => (
  <Slide sourceId="our-eval-verifiers">
    <h2 style={{ top: 12 }}>Как мы определяем успех</h2>
    <dl className="compact eval-use-cases">
      <div><dt>Что сделали</dt><dd>У каждого проекта свои правила приёмки результата.</dd></div>
      <div><dt>Что вынесли</dt><dd>Поведение и контракты прежде всего проверяем автотестами. Инженер проверяет сам верификатор.</dd></div>
    </dl>
  </Slide>
);

const EvalMetricsAndReports: Page = () => (
  <Slide sourceId="eval-metrics-and-reports">
    <h2 style={{ top: 12 }}>Свои метрики и отчёты</h2>
    <p>Большую часть метрик определяем сами.<br />Команда решает, что считать успехом и как это проверить.</p>
    <div className="eval-report-example">
      <h3>Как мы сравнивали вёрстку</h3>
      <div className="harness-test-flow">
        <p>Одна задача<br />для всех моделей</p>
        <span aria-hidden="true">→</span>
        <p>Три модели</p>
        <span aria-hidden="true">→</span>
        <p>Три скриншота<br />рядом в отчёте</p>
      </div>
    </div>
    <p className="takeaway">Подстраиваем отчёт под то, что сравниваем.</p>
  </Slide>
);

const EvalEconomics: Page = () => (
  <Slide sourceId="eval-economics">
    <h2 style={{ top: 12 }}>Экономика эвалов</h2>
    <p>В стоимость прогона входят работа агента, среда и проверка.</p>
    <table className="strategy-table eval-economics-table">
      <thead><tr><th scope="col">Метрика</th><th scope="col">Что измеряем</th></tr></thead>
      <tbody>
        <tr><th scope="row">Verification latency</th><td>Время проверки</td></tr>
        <tr><th scope="row">Verification cost</th><td>Стоимость одной проверки</td></tr>
        <tr><th scope="row">Token consumption</th><td>Токены, которые расходует LLM-судья</td></tr>
        <tr><th scope="row">Human review rate</th><td>Доля результатов, где нужен эксперт</td></tr>
        <tr><th scope="row">Abstention rate</th><td>Доля результатов без вердикта верификатора</td></tr>
      </tbody>
    </table>
    <p className="takeaway">Бюджет зависит от цены прогона и частоты запусков.</p>
  </Slide>
);

function EvalRunnerRow({ name, href, stars, focus, detail }: { name: string; href: string; stars: string; focus: string; detail: string }) {
  return (
    <tr>
      <th scope="row"><a href={href} target="_blank" rel="noreferrer">{name}</a></th>
      <td>{stars}</td>
      <td><strong>{focus}.</strong> {detail}</td>
    </tr>
  );
}

const EvalRunners: Page = () => (
  <Slide sourceId="eval-runners">
    <h2 style={{ top: 12 }}>Eval-раннеры</h2>
    <table className="strategy-table runner-table">
      <thead><tr><th scope="col">Инструмент</th><th scope="col">Звёзды</th><th scope="col">На чём фокус</th></tr></thead>
      <tbody>
        <EvalRunnerRow name="Harbor" href="https://github.com/harbor-framework/harbor" stars="7 664" focus="Агенты в терминале" detail="Контейнерные прогоны Codex, Claude Code и других CLI-агентов." />
        <EvalRunnerRow name="Microsoft Scope" href="https://github.com/microsoft/scope" stars="95" focus="Кодинговые агенты" detail="Молодой перспективный проект для прогонов Copilot и Claude Code." />
        <EvalRunnerRow name="Inspect AI" href="https://github.com/UKGovernmentBEIS/inspect_ai" stars="3 403" focus="Универсальный фреймворк" detail="Кодинговые агенты через адаптер Inspect SWE." />
        <EvalRunnerRow name="DeepEval" href="https://github.com/confident-ai/deepeval" stars="19 856" focus="Оценка LLM-приложений" detail="Метрики результатов и траекторий агентов." />
      </tbody>
    </table>
    <p className="runner-stars-date">Звёзды GitHub на 3 декабря 2026</p>
  </Slide>
);

function EvalPyramidTier({ label, usage, width }: { label: string; usage: string; width: number }) {
  return (
    <>
      <strong style={{ width }}>{label}</strong>
      <p>{usage}</p>
    </>
  );
}

const EvalPyramid: Page = () => (
  <Slide sourceId="eval-pyramid">
    <h2 style={{ top: 12 }}>Пирамида eval</h2>
    <div className="eval-pyramid">
      <EvalPyramidTier label="Полный eval харнеса" usage="Перед внедрением изменений" width={560} />
      <EvalPyramidTier label="Eval отдельного скилла" usage="Быстрый прогон при тюнинге скилла" width={920} />
    </div>
    <p className="takeaway">Один раннер для всех уровней. Выбираем нужный набор задач.</p>
    <p>Eval общего скилла можно переиспользовать в разных проектах.</p>
  </Slide>
);

const SpecDrivenEval: Page = () => (
  <Slide sourceId="spec-driven-eval">
    <h2 style={{ top: 12 }}>SDD + eval</h2>
    <p>Мы начали использовать Spec-Driven Development.</p>
    <div className="eval-parts two-columns">
      <EvalPart
        title="Пишем спецификацию"
        question="Из запроса и контекста проекта"
        example="Проверяем полноту требований, граничные случаи и критерии приёмки."
      />
      <EvalPart
        title="Реализуем код"
        question="По согласованной спецификации"
        example="Проверяем поведение кода по критериям приёмки и запускаем регрессионные тесты."
      />
    </div>
    <p className="takeaway">Уточняем требования до написания кода<br />и видим, на каком этапе возникла ошибка.</p>
  </Slide>
);

function SddMetricRow({ label, spec = false, implementation = false }: { label: string; spec?: boolean; implementation?: boolean }) {
  return (
    <tr>
      <th scope="row">{label}</th>
      <td aria-label={spec ? 'Проверяем' : 'Вне этапа'}>{spec ? '✓' : ''}</td>
      <td aria-label={implementation ? 'Проверяем' : 'Вне этапа'}>{implementation ? '✓' : ''}</td>
    </tr>
  );
}

const SddEvalMetrics: Page = () => (
  <Slide sourceId="sdd-eval-metrics">
    <h2 style={{ top: 12 }}>Метрики SDD-эвалов</h2>
    <table className="strategy-table sdd-metrics-table">
      <thead><tr><th scope="col">Метрика</th><th scope="col">Spec eval</th><th scope="col">Implementation eval</th></tr></thead>
      <tbody>
        <SddMetricRow label="Полнота требований" spec implementation />
        <SddMetricRow label="Корректность требований" spec />
        <SddMetricRow label="Выявление скрытых требований" spec />
        <SddMetricRow label="Отсутствие выдуманных требований" spec />
        <SddMetricRow label="Соблюдение архитектуры" spec implementation />
        <SddMetricRow label="Согласованность требований" spec />
        <SddMetricRow label="Тестируемость требований" spec />
        <SddMetricRow label="Соответствие реализации спецификации" implementation />
        <SddMetricRow label="Функциональная корректность" implementation />
        <SddMetricRow label="Отсутствие регрессий" implementation />
        <SddMetricRow label="Соблюдение требований безопасности" spec implementation />
      </tbody>
    </table>
    <p className="sdd-metrics-note"><strong>Hidden Requirements Recall</strong> — доля заданных скрытых требований, выявленных в диалоге.</p>
  </Slide>
);

const OnlineEvalSection: Page = () => (
  <Slide sourceId="online-eval-section" variant="divider">
    <h2>Онлайн-эвалы</h2>
  </Slide>
);

const OnlineEvalMetrics: Page = () => (
  <Slide sourceId="online-eval-metrics">
    <h2 style={{ top: 12 }}>Метрики онлайн-эвалов</h2>
    <table className="strategy-table online-metrics-table">
      <thead><tr><th scope="col">Метрика</th><th scope="col">Что измеряем</th></tr></thead>
      <tbody>
        <tr><th scope="row">Task Success Rate</th><td>Доля задач, выполненных по критериям приёмки</td></tr>
        <tr><th scope="row">Human Intervention Rate</th><td>Как часто разработчик вмешивается в работу агента</td></tr>
        <tr><th scope="row">MR Acceptance Rate</th><td>Доля принятых MR</td></tr>
        <tr><th scope="row">Rework Rate</th><td>Как часто результат приходится дорабатывать</td></tr>
        <tr><th scope="row">Time to Completion</th><td>Сколько времени занимает задача</td></tr>
        <tr><th scope="row">Cost per Task</th><td>Во сколько обходится выполнение задачи</td></tr>
        <tr><th scope="row">Regression Rate</th><td>Как часто после изменений возникают регрессии</td></tr>
        <tr><th scope="row">Convention Compliance</th><td>Соответствие результата стандартам компании</td></tr>
      </tbody>
    </table>
  </Slide>
);

const OnlineEvalLoop: Page = () => (
  <Slide sourceId="online-eval-loop">
    <h2 style={{ top: 12 }}>Как замыкается цикл eval</h2>
    <div className="online-eval-cycle" role="group" aria-label="Цикл оценки с возвратом в офлайн-набор">
      <ol>
        <li><h3>Офлайн-эвал</h3><p>Прогоняем корпоративный бенчмарк</p></li>
        <li><h3>Внедряем изменения</h3><p>Обновляем модели, агентов, скиллы и MCP</p></li>
        <li className="is-online"><h3>Онлайн-эвал</h3><p>Оцениваем работу агента на реальных задачах</p></li>
        <li><h3>Разбираем сбои</h3><p>Добавляем регрессионные задачи в набор</p></li>
      </ol>
      <div className="online-eval-return" aria-hidden="true" />
    </div>
  </Slide>
);

const EvalRunHistory: Page = () => (
  <Slide sourceId="eval-run-history">
    <h2 style={{ top: 12 }}>История eval-прогонов</h2>
    <p className="eval-history-context">Harbor пишет результаты в папки. Хотим сравнивать метрики по версиям харнеса.</p>
    <table className="strategy-table eval-history-table">
      <thead><tr><th scope="col">Инструмент</th><th scope="col">Офлайн-прогоны</th><th scope="col">Онлайн-эвалы и история</th></tr></thead>
      <tbody>
        <tr><th scope="row">Harbor</th><td>Раннер, результаты и траектории</td><td>История отдельных офлайн-прогонов</td></tr>
        <tr><th scope="row">Langfuse</th><td>Датасеты и сравнение прогонов</td><td>Автооценка трейсов и её динамика</td></tr>
        <tr><th scope="row">Arize Phoenix</th><td>Импорт через <a className="harbor-plugin" href="https://github.com/Arize-ai/phoenix/blob/main/.agents/skills/phoenix-harbor/SKILL.md" target="_blank" rel="noreferrer">плагин Harbor</a></td><td>Оценки трейсов и сессий через SDK</td></tr>
        <tr><th scope="row">W&amp;B Weave</th><td>Эксперименты и трейсы</td><td>Автооценка и мониторинг трейсов</td></tr>
        <tr><th scope="row">MLflow</th><td>Параметры, метрики и артефакты</td><td>Оценка трейсов и мониторинг метрик</td></tr>
        <tr><th scope="row">Grafana + своё хранилище</th><td>Свой импорт результатов</td><td>История метрик, трейсы через Tempo</td></tr>
      </tbody>
    </table>
    <p className="eval-history-next">Скоро попробуем собирать историю в одном сервисе.</p>
  </Slide>
);

const ConclusionsSection: Page = () => (
  <Slide sourceId="conclusions-section" variant="divider">
    <h2>Выводы</h2>
  </Slide>
);

const Conclusions: Page = () => (
  <Slide sourceId="conclusions">
    <h2 style={{ top: 12 }}>Выводы</h2>
    <ul className="spaced conclusions-list">
      <li>
        <Steps><Step><strong>Эвалы — автотесты корпоративного харнеса</strong> и стратегический актив компании.</Step></Steps>
      </li>
      <li>
        <Steps><Step>Эвалы — <strong>обязательное условие перехода на более высокие уровни автономности.</strong></Step></Steps>
      </li>
      <li>
        <Steps><Step><strong>SDD помогает разделить эвалы по этапам.</strong> Отдельно проверяем, как агент формирует спецификацию и как реализует её.</Step></Steps>
      </li>
      <li>
        <Steps><Step>Большинству команд, которые развивают свой харнес, рано или поздно понадобятся <strong>собственные эвалы.</strong></Step></Steps>
      </li>
      <li>
        <Steps><Step>Умение строить эвалы будет повышать <strong>ценность харнес-инженера на рынке труда.</strong></Step></Steps>
      </li>
    </ul>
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
  "Открыть первый вопрос и дать аудитории время ответить. Затем открыть второй вопрос и снова дать время поднять руки.",
  "Сначала поговорим о том, зачем команде корпоративный eval, потом — как его построить. Тема большая, и за один доклад успеем разобрать основу. Покажу, как мы сами начинали и что увидели на практике.",
  "Перейти к разделу «Зачем нужен корпоративный eval / benchmark».",
  "Рабочая классификация для этого доклада. LLM находится внутри агентного движка — hard harness. Soft harness — skills, инструкции, workflows и MCP. Корпоративный harness дополняет их инженерной средой и практиками компании. Допустим, агент меняет эндпоинт. Скилл подсказывает, как внести изменение в этом проекте. Контракт OpenAPI задаёт формат ответа. На стенде с тестовыми данными агент может отправить запрос и проверить ответ, а CI прогоняет тесты и линтер для пул-реквеста. Контракт, стенд и автоматические проверки входят в инженерную среду команды. Вложенность — наглядная схема уровней, а не утверждение об обязательной архитектуре любого продукта.",
  "Четыре фактора из канвы автора: независимость от моделей, накопление знаний, масштабируемость и конкурентное преимущество. Возможность менять LLM сохраняет накопленные инженерные компетенции. Практики формализуются в инструкциях, skills, инструментах и проверках. Улучшение harness действует сразу на многих разработчиков и агентов. Одинаковые модели не гарантируют одинакового результата у разных компаний.",
  "Продолжение таблицы автора: управляемость, преемственность и непрерывное улучшение. Контролируем качество, безопасность и стоимость. Компетенции остаются при смене людей и вендоров. Через eval системно оптимизируем разработку.",
  "Содержание скриншота автора: https://w6p.ru/MWMzN2E.png. LLM — внешний ресурс, hard harness — заменяемая технология. Soft harness, инженерная среда и corporate eval — стратегические активы. В этой классификации предполагается, что компания использует готовые модели и агентные движки, а не разрабатывает собственные.",
  "Содержание скриншота автора: https://w6p.ru/ZmI4N2Y.png. Раньше значительная часть инженерной экспертизы существовала в головах сотрудников. Затем компании начали переносить её в регламенты, документацию и автоматизированные проверки. Харнес позволяет сделать следующий шаг — превратить эту экспертизу в непосредственно исполняемые или применяемые агентами механизмы. При этом формируется цикл накопления инженерного капитала: инженерная экспертиза, улучшение харнеса, корпоративный eval, выявление слабых мест, новая инженерная экспертиза. В центре цикла — рост эффективности.",
  "Изменение модели, промпта, инструментов, скиллов, hard harness и даже архитектуры приложения может изменить качество работы харнеса над задачами, стоимость и скорость выполнения работы. Направление изменений заранее не предполагаем: важно измерять каждый из трёх результатов.",
  `Начнём с тюнинга. Берём ту же модель, меняем один элемент харнеса, например скилл, и смотрим, как изменились качество, стоимость и скорость.

Более дешёвую модель прогоняем на том же наборе задач. Если качество остаётся приемлемым, а задачи в сумме обходятся дешевле и выполняются быстрее, есть основания перейти.

Чтобы убедить команду, показываем результаты на знакомых ей задачах. На конкретных примерах видно, где новая модель справляется лучше.

Внесли правку, запустили eval на тех же задачах и сравнили результат с прошлым прогоном. Так видно, улучшилась ли целевая метрика.

Регрессионные прогоны нужны регулярно, даже если модель и харнес не меняли. После изменения архитектуры проекта скиллы могут устареть. Агент хуже ориентируется в коде, делает дополнительные запросы и чаще вызывает инструменты. Это может ухудшить качество, увеличить время и стоимость. По результатам прогона видно, где агенту нужно объяснить новую архитектуру.`,
  "Мы можем менять харнес так же, как меняем код приложения, и после каждой правки запускать автопроверки. Eval прогоняет агента на наших задачах. Сравнение с базовой версией показывает, где ухудшилось качество, пока изменение ещё можно доработать перед внедрением.",
  "Открыть вопрос, попросить зал поднять руки и дать время ответить. Затем открыть вывод. Когда агент работает сам, человек перестаёт проверять каждый шаг. Eval позволяет автоматически проверять результат и замечать, где падает качество.",
  "И публичный бенчмарк, и свой eval позволяют сравнить модели на одном наборе задач. Публичный набор даёт ориентир по результатам других команд. Как только вопрос касается наших задач, кода или скиллов, запускаем свой eval. Например, после изменения архитектуры повторяем прогон и проверяем, решает ли агент те же задачи с прежним качеством.",
  `Спросить зал, нужно ли инвестировать в eval. Сделать паузу и открыть второй вопрос.

Если мы решили развивать харнес, следом стоит вложиться в свой eval. Он показывает, что дают изменения в харнесе и где ухудшается качество.

На коротком проекте иногда достаточно разовых проверок. Если мы собираемся развивать проект месяцами, набор задач окупается за счёт повторных прогонов. Мы используем его при смене моделей, обновлении скиллов и изменениях архитектуры, чтобы замечать регрессии до внедрения.

Открыть тезисы о команде. Владельцем eval остаётся та же команда, которая развивает харнес. Быстрая обратная связь от автотестов помогает ей быстрее внедрять правки. В зрелой инженерной команде и другие участники могут добавлять задачи и проверки через ревью.`,
  "Харнес меняется вместе с проектом. На своих задачах мы видим, какой эффект дают правки и где падает качество. По мере роста автономности эти проверки становятся частью разработки харнеса. После каждой правки запускаем eval и по результатам решаем, что улучшать дальше. Если вкладываемся в развитие харнеса, закладываем и свой eval.",
  "Покажу, как мы подошли к eval на двух проектах. Разберём три решения, которые приходится принимать на практике: какие задачи дать агенту, где он будет работать и по каким правилам мы примем результат. В конце каждого блока вернусь к нашему опыту.",
  "Мы начали с двух проектов, которые сильно различаются по стеку и по тому, как устроена разработка. Пока сделали два отдельных набора eval. В каждом остаются свои типовые задачи, способ поднять среду и правила приёмки. Если понадобится сводка, можно договориться об общем формате результата. Динамику качества, стоимости и скорости лучше читать относительно базового прогона каждого проекта.",
  "Покажем три части eval на одной задаче. Перед прогоном запускаем версию приложения с ошибкой и кладём в тестовую очередь два задания. Запрашиваем отмену первого, но оно остаётся в списке. Агент исправляет код, а автотест повторяет отмену на тех же данных и проверяет, что осталось только второе задание. Так сравниваем разные модели и версии харнеса в одинаковых условиях.",
  `Дальше я буду ссылаться на разные бенчмарки. У их авторов уже есть опыт, который можно использовать при сборке своего eval. Они находили ошибки в условиях задач, среде и верификаторах, исправляли их и описывали, что сработало.

Например, в SWE-Bench Pro V2 проверяют каждую задачу с эталонной правкой и без неё. В DeepSWE v1.1 оценивают правку в чистой среде. Авторы Terminal-Bench 4.1 пересчитали оценки по сохранённым результатам после обновления верификаторов. В FrontierCode 2.0 можно посмотреть, как мейнтейнеры формулируют критерии приёмки кода. По названиям на слайде можно открыть первоисточники.`,
  "Начнём с задач. Сначала решаем, что хотим измерять. Затем выбираем источники задач и проверяем, подходит ли их среда для такого замера.",
  "Если нас интересует повседневная польза агента, в наборе нужны задачи, которые команда действительно решает. Для регрессионной проверки полезно добавить дорогие сбои. При тюнинге скилла берём задачи, в которых этот скилл реально нужен. До добавления задачи сформулируйте наблюдаемый результат и критерии приёмки.",
  "Плюсы и ограничения подсказывают, какие способы сочетать. У закрытой задачи уже есть проверенный результат, а среду приходится восстанавливать. Задачи из бэклога дают актуальный контекст, а принятое решение появится позже. Кейсы по сбоям полезны для регрессий, а репрезентативность набора дают и типовые задачи команды. Дальше разберём примеры каждой группы. Основа раскладки — обсуждение https://chatgpt.com/share/6b1098ec-e520-83ed-8f0c-8068b4b75439",
  "С закрытой задачей у нас уже есть принятый PR. Восстанавливаем версию до правки и контекст, которым действительно мог пользоваться агент. Проверяем, что на этом снимке работают нужные инструменты и скиллы. Для задачи из бэклога фиксируем стартовое состояние, пока оно доступно. Когда появляется принятое решение, на нём можно подтвердить, что проверка работает. В обоих случаях готовый патч остаётся у проверяющего.",
  "Допустим, после правки агента отмена одного задания очищает всю очередь. Сохраняем исходную задачу и очередь из двух заданий. Проверяем, что исчезает только отменённое. Этот сценарий можно повторить после обновления скилла или инструкции. Такие задачи хорошо защищают от известных сбоев, а типовую работу измеряем отдельными примерами.",
  "Экспертная задача начинается с навыка, который хотим проверить. Например, тимлид предлагает изменить логику статусов в очереди печати. Задача покажет, сумеет ли агент ограничить правку нужным модулем и сохранить совместимость со старыми клиентами API.",
  "Синтетика отвечает за новые постановки, мутации создают известный дефект в рабочем коде, шаблоны дают варианты одной постановки. Для очереди можно менять размер и позицию записи, сохраняя правило отмены. Прогоняем проверки на исходном и исправленном вариантах. Так видим, что задача решаема и проверка замечает именно внесённый дефект.",
  "Переигрываем закрытую задачу на коммите до её решения. С тех пор очередь печати перенесли в другой модуль и обновили скилл навигации. Если конфигурация харнеса и скиллы лежат в том же репозитории, откат может вернуть и их прежние версии. Даже с отдельно подключённым новым харнесом мы меряем его работу на старой архитектуре. Фиксированный снимок полезен для воспроизведения случая и сравнения конфигураций в одинаковых условиях. Для оценки работы на текущем проекте нужен и свой актуальный набор. Эксперт выбирает сценарий под нынешнюю архитектуру и задаёт критерии. Задачи можно написать руками или с помощью генерации под ревью эксперта. При обновлении среды сверяем, что условие и проверки по-прежнему проверяют то же поведение.",
  "Цвет показывает привязку к старому коммиту. Красный — обычно нужен исторический снимок, жёлтый — зависит от условий, зелёный — сценарий можно поставить на текущем коде. Закрытые задачи и зафиксированный бэклог обычно стартуют с исторического снимка. Сбой переносим, если он ещё воспроизводится на текущей версии. Для синтетики важна версия кода на входе. Экспертные сценарии, мутации, шаблоны и заимствованные идеи можно заново собирать в актуальной среде.",
  "На актуальном коде стареет и сам набор задач. Это dataset drift. Задачу могли решить, упростить новым компонентом или снять с повестки. Новая архитектура и бизнес-требования могут изменить смысл проверки. После обновления кода прогоняем No-op без изменений от агента. Если проверка уже даёт зачёт, выясняем, выполнено ли требование в исходном коде и достаточно ли строг верификатор. По результату обновляем постановку, проверку или состав набора. Обсуждение https://chatgpt.com/share/6b10ac62-73e8-83eb-99ef-ce13e636bc84",
  "По нашему опыту, агент полезен на черновой стадии. По тикету и PR он собирает условие, набрасывает тесты и ищет граничные случаи. Качество пока нестабильно, поэтому инженер тщательно проверяет каждую задачу и каждый верификатор. Прогоняем тесты на исходном коде, эталонной правке и альтернативном корректном решении. Возможно, мы ещё не нашли достаточно хорошие скиллы для этой работы.",
  "Мы начали использовать SDD. Этот подход позволяет оценивать отдельно два результата. Сначала даём агенту исходный запрос и смотрим, получилась ли полная и проверяемая спецификация. Для отмены печати в ней нужно описать, какие задания можно отменять и что после отмены происходит с очередью. Затем даём агентам одну согласованную спецификацию и сравниваем реализации по одинаковым проверкам. Так проще найти источник ошибки и менять инструменты на двух этапах независимо. Дальше покажу, какую задачу мы выбрали для своего eval.",
  "Для одного проекта придумали объёмную фичу специально для eval и оставили её за рамками продуктовых планов. Она опирается на существующие сущности и реальные связи в коде. Пока из этой идеи сделали четыре задачи. Вместе они затрагивают разные части проекта, а каждая проверяет свой аспект реализации. На этой серии проверяем и настраиваем харнес. Дальше разберём, что нужно поднять для таких прогонов.",
  "Переходим к среде. Разберём, из чего она состоит, что фиксировать для сравнения и когда переходить от быстрого прогона к диагностике. Обсуждения https://chatgpt.com/share/6b10a3a9-bbb4-83ea-9668-2af3f136a965 и https://chatgpt.com/share/6b10ac62-73e8-83eb-99ef-ce13e636bc84",
  "Среда определяет, что агент видит, чем может пользоваться и сколько ресурсов у него есть. В примере с очередью фиксируем версию кода и зависимости, а перед каждым прогоном загружаем одни и те же тестовые задания. Агент может запустить приложение и посмотреть логи. Права и лимиты тоже влияют на результат. Для каждой задачи выбираем существенные компоненты.",
  "Рекомендую начинать с dev-стенда проекта и мокать зависимости по ходу настройки. Для проверки логики отмены достаточно заранее заполнить очередь тестовыми заданиями и запустить локальный тест. Если задача зависит от работы конкретного сервиса, поднимаем этот сервис на стенде. Быстрая обратная связь позволяет агенту сделать больше итераций за то же время.",
  "Если результат правки виден после локального теста, агент сразу может проверить следующую гипотезу. Если для обратной связи каждый раз нужно отправить код, дождаться CI/CD и прогона на стенде, за то же время агент успеет сделать меньше итераций. Теперь разберём, что сохранить, чтобы быстрые прогоны можно было сравнивать.",
  "Сохраняем точный SHA коммита, версии скиллов, верификаторов, сервисов и библиотек, настройки харнеса и лимиты. Это нужно и на актуальном коде, чтобы потом восстановить условия прогона. Для параллельных запусков изолируем рабочие копии и состояние сервисов. Перед прогоном проверяем, что стенд поднялся. Если не стартовала база или браузер, отмечаем сбой инфраструктуры отдельно от результата агента.",
  "Если хотим измерить вклад конкретного изменения, с самого начала планируем контролируемое сравнение. Для моделей или версий скилла оставляем стенд одинаковым. Для эксперимента с быстрым тестом или доступом к логам меняем этот элемент и сохраняем остальную конфигурацию. Записываем версии задачи, среды и верификатора. Для повседневного тюнинга можно начать с быстрого прогона и перейти к строгому сравнению по сигналу.",
  "Цель этого подхода — быстро улучшать харнес на реальных задачах. При обычном изменении начинаем с актуального кода. Смотрим пороги качества и отдельные группы задач. Если они в норме, для обычной правки этого сигнала может хватить. При просадке запускаем старый и новый скилл на одном коммите с одинаковыми задачами, моделью, проверками и лимитами. Если причина всё ещё неясна, отдельно проверяем скилл и зависимые инструменты. Для критичных изменений заранее планируем парный прогон.",
  "Для регулярных регрессионных проверок лучше выделить небольшой стабильный набор. Сохраняем задачи, проверки и снимок среды между прогонами. После изменения запускаем этот набор снова и сравниваем с базовым результатом. Так можем увидеть просадку по отдельным задачам и отслеживать качество во времени. Когда обновляем сам контрольный набор или среду, сохраняем новую версию и заново снимаем базовый результат.",
  "Раннер поднимает среду, запускает агента и проверки, сохраняет результат. Для своих прогонов мы использовали Harbor. Microsoft Scope — молодой инструмент в статусе research preview. Он выглядит перспективным для экспериментов со своим eval, потому что можно сохранять профили агентов, сравнивать варианты и проверять результат по своим критериям. В документации указаны GitHub Copilot и Claude Code. Inspect AI подходит, когда уже есть разные типы оценок и кодинговые агенты подключаются через Inspect SWE. DeepEval — фреймворк для оценки LLM-приложений. В нём есть метрики выполнения задачи и использования инструментов по траектории агента. Мы пробовали DeepEval на старте. Документация Scope https://microsoft.github.io/scope/ и Inspect SWE https://inspect.aisi.org.uk/agents.html. Репозиторий DeepEval https://github.com/confident-ai/deepeval",
  "На старте экспериментировали с DeepEval, для прогонов выбрали Harbor. Для каждого набора берём dev-стенд своего проекта и мокаем максимум зависимостей. Например, если проверяем реакцию кода на ответ внешнего API, задаём этот ответ моком. Если проверяем саму интеграцию, поднимаем нужный сервис. Так прогоны достаточно быстрые, чтобы повторять их при тюнинге харнеса. Мы выбрали адаптивный подход. Начинаем с актуального кода, а при просадке сравниваем варианты на одном коммите с одинаковыми условиями.",
  "Переходим к верификаторам. Они задают то, что eval засчитает как успешную работу. Разберём виды проверок, проверку самого верификатора и независимую итоговую оценку. Основа блока — обсуждение https://chatgpt.com/share/6b10a3a9-bbb4-83ea-9668-2af3f136a965",
  "Начинаем с детерминированных проверок, которые в одинаковых условиях дают один и тот же результат. Юнит-тест проверяет локальную логику, интеграционный тест — взаимодействие компонентов, контрактный — обещания API, статический анализ — явно заданные правила в коде. На нагрузочном тесте порог может быть фиксированным, а время и пропускная способность колеблются между прогонами. Оценка моделью и инженерное ревью тоже могут различаться между проверками. Для оценки моделью заранее задаём критерии и сверяем её с примерами инженерных оценок.",
  "Вернёмся к отмене задания. Проверяем, что отменённое задание исчезло, оставшиеся идут в том же порядке и клиенты API продолжают работать. Если правило требует ограничить правку модулем очереди, это заранее известно агенту. Проверка должна принимать любую реализацию, которая даёт нужное поведение и соблюдает заявленные ограничения.",
  "В SDD критерии зависят от этапа. Для реализации у агента уже есть согласованная спецификация. На этапе работы над спецификацией проверяем в том числе, какие требования агент сумел выяснить у заказчика. Для Hidden Requirements Recall заранее закладываем такие требования в сценарий. Например, в исходном запросе про отмену печати не сказано, можно ли отменить уже запущенное задание. Смотрим, сколько таких требований агент выявил уточняющими вопросами, и делим на общее число заложенных скрытых требований.",
  "Для бинарной задачи берём рабочее эталонное решение, исходный код без изменений и заведомо неправильную или частичную правку. В нашем примере ошибка может проявляться так, что отменённое задание исчезает вместе с остальными. Если есть два разумных способа починки, прогоняем оба, чтобы заметить привязку теста к одной реализации.",
  "У каждого проекта свои правила приёмки. То, что можно сформулировать как наблюдаемое поведение или контракт, стоит выразить автотестом, а саму проверку валидировать на корректном и ошибочном результате. Из таких правил складывается знание команды о качестве. Часть проверок пригодится и в CI, и в eval.",
  "Большую часть метрик мы формулируем сами. Команда решает, что в её задаче считается хорошим результатом и как это проверить. Когда оценивали корректность вёрстки, прогнали одну и ту же задачу на трёх моделях и вывели три скриншота рядом в отчёте. Так мы сразу видели, как каждая модель сверстала экран, и могли сравнить результаты. Формат отчёта стоит подбирать под то, как команда будет принимать решение.",
  "Когда оцениваем стоимость eval, складываем расходы на работу агента, среду и проверку. У LLM-судьи есть свой расход токенов, а у ручного ревью — время инженера. Долю ручных проверок и долю результатов без вердикта считаем отдельно: эксперт может перепроверять и те результаты, по которым уже есть оценка. В общем бюджете учитываем также подготовку и поддержку набора. Дальше посмотрим, какие задачи запускать при тюнинге и перед внедрением.",
  "Допустим, меняем скилл работы с OpenAPI. В ходе тюнинга гоняем только задачи этого скилла. Перед внедрением запускаем полный eval харнеса. Даже если тест помог написать Codex или Claude Code, оформляем задачу и верификатор в формате общего раннера. Так одну задачу можно запускать отдельно и включать в полный прогон. Если скилл и его проверки подходят нескольким проектам, переиспользуем этот набор, а каждый проект дополняет его своими сценариями.",
  "Переходим к задачам, которые команда отдаёт агенту в повседневной работе. Их результат можно оценить и после ревью, когда уже известно, приняли ли правку и сколько пришлось доделать.",
  "На уровне задачи смотрим, достиг ли агент цели и понадобилось ли вмешательство разработчика. На ревью видим, приняли ли MR, вернули ли его на доработку и соблюдены ли стандарты. Отдельно следим за регрессиями, временем и стоимостью выполнения. Исходное обсуждение https://chatgpt.com/share/6b109c42-c644-83ed-89ce-18f73d6ae104",
  "Например, перед внедрением скилл прошёл офлайн-проверку отмены печати. Позже на ревью реального PR заметили, что после отмены меняется порядок оставшихся заданий. Восстанавливаем исходное состояние, добавляем проверку порядка и включаем этот случай в офлайн-набор. В следующих прогонах он покажет, вернулась ли ошибка.",
  "У нас Harbor пишет результаты в папки отдельных прогонов. Хотим собирать историю в одном месте, чтобы видеть, как меняются качество, время и стоимость при обновлениях харнеса, и возвращаться к деталям прошлых сбоев. Эти варианты хранения пока не пробовали. У Arize Phoenix есть плагин arize-phoenix: он сохраняет результаты и переводит траектории Harbor в трейсы. Для онлайн-оценок нужно отдельно собрать телеметрию агента и связать её с результатами из GitLab и трекера задач. Harbor Hub тоже умеет принимать результаты прогонов. Сравнение https://chatgpt.com/share/6b10b451-8374-83eb-b794-f1f67e076cf7. Документация плагина https://github.com/Arize-ai/phoenix/blob/main/.agents/skills/phoenix-harbor/SKILL.md. Harbor Hub https://www.harborframework.com/news/job-result-sharing",
  undefined,
  undefined,
  "Поблагодарить аудиторию. Слева QR-код Telegram-канала techlead_stream, справа QR-код голосования TeamLead Conf: https://t.me/tlconf_bot?start=vote11230516. Предложить оставить отзыв и задать вопросы.",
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
  EvalUseCases,
  HarnessTests,
  EvalForAutonomy,
  OwnEval,
  EvalInvestment,
  WhyTakeaways,
  HowSection,
  EvalAcrossStacks,
  EvalAnatomy,
  Practices,
  EvalTasksSection,
  EvalTaskSelection,
  TaskSources,
  TasksFromDelivery,
  TasksFromFailures,
  TasksFromExperts,
  GeneratedTasks,
  TaskEnvironmentDrift,
  TaskEnvironmentComparison,
  EvalTaskDrift,
  ModelAssistedEval,
  SpecDrivenEval,
  OurEvalTasks,
  EvalEnvironmentsSection,
  EvalEnvironmentAnatomy,
  EvalEnvironmentRecommendation,
  EvalFeedbackLoops,
  EvalEnvironmentSetup,
  EvalEnvironmentMeasurement,
  EvalAdaptiveApproach,
  EvalRegressionBaseline,
  EvalRunners,
  OurEvalEnvironments,
  EvalVerifiersSection,
  EvalVerifierOptions,
  EvalVerifierCriteria,
  SddEvalMetrics,
  EvalVerifierValidation,
  OurEvalVerifiers,
  EvalMetricsAndReports,
  EvalEconomics,
  EvalPyramid,
  OnlineEvalSection,
  OnlineEvalMetrics,
  OnlineEvalLoop,
  EvalRunHistory,
  ConclusionsSection,
  Conclusions,
  Closing,
] satisfies Page[];
