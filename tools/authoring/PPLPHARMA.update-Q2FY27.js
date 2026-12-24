// Piramal Pharma Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results).
// Writes data/raw/PPLPHARMA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/PPLPHARMA.json; old estimates are the initiation's (history.json). The 28-Oct close is added to
// the price series by PPLPHARMA.patch.js. Usage: node src/model.js PPLPHARMA && node tools/authoring/PPLPHARMA.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PPLPHARMA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PPLPHARMA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`PPLPHARMA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 28-Oct-2026). The call was held on 28-Oct-2026 at 10:00 IST; no transcript or
// results-day news could be reached for this note, so commentary is from the press release and presentation.
const SRC = {
  pr: { t: 'Piramal Pharma Q2FY27 press release and investor presentation, filed with BSE/NSE 27-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/7a320fcd-724c-4a4e-8f42-f4f9c627ed63.pdf' },
  call: { t: 'Piramal Pharma Q2FY27 earnings call, 28-Oct-2026 10:00 IST (audio on the company site; transcript not yet filed)', url: 'https://ppl-da-website-new-afd-endpoint-bgd4d0c9egf9g2eq.a01.azurefd.net/media/documents/10047854.mp3' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA before other income) and daily closes (27-Oct ₹198.72; 28-Oct ₹232.80)', url: 'https://www.screener.in/company/PPLPHARMA/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E less Q1 actual, spread over Q2-Q4 in FY26's quarterly proportions:
// revenue (10,228 - 2,270) x 2,044 / (2,044 + 2,140 + 2,752); EBITDA (1,330 - 195) x 159 / (159 + 196 + 461);
// other income (271 - 109) / 3, interest (380 - 88) / 3, depreciation (922 - 224) / 3; tax at Q1's Rs62 cr.
const est = { rev: (10228 - 2269.92) * 2043.72 / (2043.72 + 2139.87 + 2751.77), ebitda: (1330 - 195.2) * 158.69 / (158.69 + 195.73 + 460.51) };
est.pbt = est.ebitda + (271 - 108.97) / 3 - (380 - 88.08) / 3 - (922 - 223.55) / 3; est.pat = est.pbt - 62; est.eps = est.pat / sh;
// Segment estimate = Q2FY26 x the initiation's FY27E segment growth (CDMO +15%, CHG +16%, PCH +15%).
const act = { rev: 2617.06, cdmo: 1424, chg: 849, pch: 359, ebitda: 348.74, ebitdaCo: 385, pbt: 81.63, pat: 5.03, eps: 0.04 };
const q1 = { rev: 2269.92, cdmo: 2611 - 1424, chg: 1592 - 849, pch: 706 - 359, ebitda: 195.2, ebitdaCo: 285, pbt: -7.46, pat: -69.39, eps: -0.52 };
const ly = { rev: 2043.72, cdmo: 1044, chg: 644, pch: 319, ebitda: 158.69, ebitdaCo: 224, pbt: -46.18, pat: -99.22, eps: -0.75 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: '  CDMO (₹ cr)', a: act.cdmo, e: ly.cdmo * 1.15, c: null, y: ly.cdmo, q: q1.cdmo, f: 'n0' },
    { k: '  Complex Hospital Generics (₹ cr)', a: act.chg, e: ly.chg * 1.16, c: null, y: ly.chg, q: q1.chg, f: 'n0' },
    { k: '  Consumer Healthcare (₹ cr)', a: act.pch, e: ly.pch * 1.15, c: null, y: ly.pch, q: q1.pch, f: 'n0' },
    { k: 'EBITDA before other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA, company basis (₹ cr)', a: act.ebitdaCo, e: null, c: null, y: ly.ebitdaCo, q: q1.ebitdaCo, f: 'n0', note: 'Includes other income' },
    { k: 'PBT incl. associates (₹ cr)*', a: act.pbt, e: null, c: null, y: null, q: null, f: 'n0' },
    { k: 'PAT (₹ cr)*', a: act.pat, e: null, c: null, y: null, q: null, f: 'n0' },
    { k: 'EPS (₹)*', a: act.eps, e: null, c: null, y: null, q: null, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1 actual, spread over Q2-Q4 in FY26's quarterly proportions (revenue ₹${n0(est.rev)} cr, EBITDA ₹${n0(est.ebitda)} cr, ${r1(mg(est))}%); segment estimates = Q2FY26 × the initiation's FY27E segment growth. EBITDA is before other income (our model basis); the company's EBITDA (₹385 cr, 14.7%) includes other income of ₹36 cr. No pre-results consensus could be collected. *Loss to profit, so % variances are not meaningful: PBT / PAT / EPS were GAM est. ₹(${n0(-est.pbt)}) cr / ₹(${n0(-est.pat)}) cr / ₹(${(-est.eps).toFixed(2)}), Q2FY26 ₹(46) cr / ₹(99) cr / ₹(0.75), Q1FY27 ₹(7) cr / ₹(69) cr / ₹(0.52): a beat on all three.`,
  src: [SRC.pr, SRC.scr],
};

const ops = {
  verticals: [
    ['Revenue', (act.rev / q1.rev - 1) * 100, (act.rev / ly.rev - 1) * 100],
    ['CDMO', (act.cdmo / q1.cdmo - 1) * 100, (act.cdmo / ly.cdmo - 1) * 100],
    ['Complex Hospital Generics', (act.chg / q1.chg - 1) * 100, (act.chg / ly.chg - 1) * 100],
    ['Consumer Healthcare', (act.pch / q1.pch - 1) * 100, (act.pch / ly.pch - 1) * 100],
    ['EBITDA before other income', (act.ebitda / q1.ebitda - 1) * 100, (act.ebitda / ly.ebitda - 1) * 100],
  ],
  geos: [
    ['CDMO, H1FY27', null, 28],
    ['CDMO innovation-related revenue, H1', null, 24],
    ['CDMO on-patent commercial revenue, H1', null, 39],
    ['ADC services revenue, H1', null, 51],
    ['PCH power brands, H1', null, 21],
    ['PCH e-commerce, H1', null, 32],
    ['Biotech funding (MAT Sep-26)', null, 60],
  ],
  kpis: [
    ['Tables above: growth in %', 'QoQ | YoY', '', 'Reported rupee growth (the column headers say CC); left = business lines, right = H1FY27 YoY drivers (presentation)'],
    ['FY27 revenue growth guidance', '19-20%', 'early-to-mid teens', 'Raised, "with meaningfully higher profitability"'],
    ['EBITDA margin, company basis (%)', '14.7', '12.6', 'Q2FY26 11.0%; +372 bp YoY'],
    ['New CDMO customers (H1FY27)', '22', '–', '110 customer audits, 12 regulatory inspections, no OAI'],
    ['Phase III molecules in development', '28', '25 (Mar-26)', ''],
    ['Innovation-related share of CDMO revenue (%)', '~49', '~46 (H1FY26)', 'H1 basis, +278 bp'],
    ['Net debt (₹ cr)', '4,859', '4,164 (Mar-26)', 'Kenalog, Yapan Bio stake, capex'],
    ['US sevoflurane value share (%)', '48', '–', '#1 in the US (IQVIA)'],
    ['Bayer distribution revenue (FY26, ₹ cr)', '475', '–', 'Agreement expires Dec-2026; <2% of FY27 revenue; ex-Bayer margin +50 bp'],
  ],
  src: [SRC.pr],
};

const quotes = [
  ['Nandini Piramal, Chairperson', 'We delivered a strong H1FY27, with revenue growth of 23% and EBITDA margin expansion of over 350 basis points, driven by healthy demand across our businesses, disciplined execution, and improved operating leverage.', 'pr'],
  ['Nandini Piramal, Chairperson', 'With H2 typically stronger than H1, we are well positioned to deliver a strong full-year performance, supported by a healthy order book, encouraging customer engagement, and continued operating discipline.', 'pr'],
  ['Company (press release)', 'Based on the strong first-half performance and continued business momentum, we upgrade our FY27 outlook and now expect revenue growth of 19% to 20%, accompanied by meaningfully higher profitability.', 'pr'],
  ['Company (presentation, CDMO)', 'Strong increase in RFP activity and order inflows across the network, resulting in the addition of 22 new customers in H1FY27 ... we expect growth momentum to continue through FY27.', 'pr'],
  ['Company (press release, PCH)', 'The distribution agreement [with Bayer] will naturally expire in December 2026. The transition is being jointly managed to ensure business continuity, with no material impact expected on FY27 guidance.', 'pr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['CDMO revenue growth (%)', [15, 13, 12], [22.1, 13, 12]],
    ['CHG revenue growth (%)', [16, 9, 7], [21.0, 9, 7]],
    ['PCH revenue growth (%)', [15, 14, 13], [3.5, -16, 16]],
    ['CDMO EBITDA margin (%, GAM est.)', [11, 15, 17.5], [13, 16.5, 18.5]],
    ['Effective tax rate (%)', [80, 48, 35], [65, 42, 33]],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const px = M.price.last, upside = r1(V.upside);
const out = {
  symbol: 'PPLPHARMA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Operating leverage arrives a year early: guidance raised to 19-20%; target to ₹310, BUY retained',
  verdict: `A clear beat: revenue 12% and EBITDA ~60% above our path, and a return to profit after five loss-making quarters. We raise FY27E EBITDA by ${Math.round((F.ebitda[0] / old.ebitda[0] - 1) * 100)}% and FY28E by ${Math.round((F.ebitda[1] / old.ebitda[1] - 1) * 100)}%, and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}); at ₹${px.toFixed(2)} the stock offers ${Math.round(upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+28% YoY, +15% QoQ) vs our ₹${n0(est.rev)} cr: CDMO +36% (India and North America sites led; on-patent commercial +39% and ADC +51% in H1), CHG +32% with the first Kenalog sales, PCH +13%. Part of the growth is the weaker rupee (management put Q1's currency benefit at 9-10 points).`,
    `EBITDA before other income ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (+${Math.round((mg(act) - mg(ly)) * 100)} bp YoY; company basis 14.7%) vs our ${r1(mg(est))}%: utilisation at the overseas CDMO sites is lifting margins faster than we modelled. PAT ₹5 cr (Q2FY26: loss of ₹99 cr) despite a ₹77 cr tax charge.`,
    'FY27 guidance raised to 19-20% revenue growth (from early-to-mid teens) with "meaningfully higher profitability"; 22 new CDMO customers and 28 Phase III molecules (25 in March) support H2.',
    'New: the Bayer distribution agreement (₹475 cr of FY26 revenue, low margin) ends in Dec-2026. We take it out of PCH from Q4FY27, so FY28E revenue is unchanged despite the higher FY27 base; the exit lifts margins by ~50 bp.',
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis that the CDMO network is filling: CDMO revenue grew 36% and the consolidated margin rose 370 bp YoY with costs growing well below revenue (employee costs +17%, other expenses +13%). The question was whether the margin recovery would wait for FY28; it is happening in FY27.',
    'We now build FY27E revenue of ₹10,566 cr (+19.1%, the low end of the new guidance: H1 actual plus H2 +18% in CDMO and CHG) and an EBITDA margin of 14.5% (was 13.0%), with CDMO at ~13% (was 11%). FY28-29E margins rise to 17.1% / 18.4% (was 15.5% / 17.1%), still below management\'s ~25% FY30 goal.',
    'Two things temper the upgrade. The Bayer distribution exit removes ~₹475 cr of revenue from FY28 (PCH -16% in FY28E), and net debt rose to ₹4,859 cr (Kenalog, the Yapan Bio stake, capex). Tax stays high while overseas sites are loss-making: Q2 tax was ₹77 cr on ₹82 cr of PBT; we lower the FY27E rate to 65% (was 80%).',
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', `${ev.mult}x implied EV/EBITDA on Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (sum of the parts: operating businesses on a derived EV/EBITDA, the AbbVie JV on 10x its share of profit, less net debt, carried as ${ev.mult}x Sep-28E EBITDA) and roll nothing forward: four weeks on, only the earnings change. A richer CDMO mix would argue for a slightly higher implied multiple; we do not take it. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 28-Oct-2026 close of ₹${px.toFixed(2)}. The stock rose 17.1% on 28-Oct (from ₹198.72 on 27-Oct) and is 13% above the ₹${prev.price} at initiation. The P/E and DCF cross-checks remain far below the price, as at initiation: earnings are still depressed by depreciation, interest and tax on loss-making sites. We found no broker target published after the results.`,
    scen: [['Bear', SC.bear.tp, 'Order momentum fades, overseas sites stay under-used, margin stalls ~15%'], ['Base', V.tp, `${ev.mult}x Sep-28E EBITDA (SOTP)`], ['Bull', SC.bull.tp, 'Orders convert, on-patent product returns, margin climbs toward 25% by FY30']],
  },
  risks: [
    'CDMO order conversion: biotech funding (up ~60% YoY) can turn; H2 relies on orders and RFPs converting.',
    'Rupee: part of FY27 growth is currency (~77% of revenue is exported); a stronger rupee cuts revenue and margin.',
    'Bayer transition: the field-force handover may disrupt PCH sales beyond the ₹475 cr distribution revenue.',
    'Quality: a US FDA observation at a CDMO or CHG site would hit both revenue and the multiple.',
    'Balance sheet: net debt ₹4,859 cr and further acquisitions (Yapan Bio, Kenalog contingent payments up to US$65 mn).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results, press release and investor presentation (BSE/NSE), and the 28-Oct closing price (Screener.in daily series). The 28-Oct earnings call was held before the close, but no transcript or call coverage could be reached for this note; no pre-results consensus or post-results broker targets were collected.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PPLPHARMA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.ebitda} / ${act.pat}`);
