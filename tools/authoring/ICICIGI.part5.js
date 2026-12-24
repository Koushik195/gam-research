// ICICI Lombard report, part 5: street view and valuation (P/E on Sep-28E EPS, derivation, sensitivities; cross-checks and risks in part5b).
const X = require('./ICICIGI.ctx');
const { D, V, n0, n1, n2, pc, pc1, ASOF_TXT, price, H, HPE, FM, BYFY, peNow, peSep, trailingPe, BASE, drPe, MEDPE, sectorPe, sens, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, above, shortDate, VAR, VAR2, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove, CHECK, oneOffEps } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `We found ${ST.length} broker views standing on ${ASOF_TXT}, all written after the Q1FY27 results: one Buy (HSIE ₹2,100), one Outperform (Macquarie ₹2,430), one Add (Emkay ₹1,900), Neutral or Equal-weight (MOSL ₹1,700, Morgan Stanley ₹1,920), Reduce (Nuvama ₹1,660) and Sell (Citi ₹1,755). The median is ₹${n0(medAll)}. Most cut their targets by 5-30% after Q1. The brokers that show a method use **P/E**: MOSL 25x FY28E EPS (cut from 28x on 29-Sep), Nuvama 25x FY27E; Emkay's residual-earnings value implies 29.3x FY28E. ${SN.consensusNote} **Our {{dcf.tp|inr}} is ${above ? `below ${above} of the ${ST.length}` : 'above all of them'}** and above the median: our multiple is between MOSL's and Emkay's, our EPS close to Emkay's.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, n0(s.tp), shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name + (v.flag ? ' (flagged)' : ''), v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = BASE.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) && !/^(GIC|SBI|MOSL|Emkay|ICICI|Star)/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const strict = VAR[0], two = VAR[1], mkt = VAR2[0];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}, a ${rating}; on the strictest peer reading it is a HOLD`,
  blocks: [
    { h: 'How the street values ICICI Lombard' },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026 (latest dated note per broker)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E EPS**', 'House rule: own forward P/E since Apr-2021 x the insurer set\'s move over the same window'] },
    ], source: 'Emkay and MOSL (15-Jul) full notes; MOSL 29-Sep via dsij.in; HSIE via HDFC Sky; Nuvama via Business Today; Citi, Morgan Stanley and Macquarie via Trade Brains (all 16-Jul-2026). * = secondary source, low confidence. n.d. = method not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${price} (NSE close, ${ASOF_TXT}). The rating rule gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)} on this target; ${X.ruleText}). On ${ASOF_TXT} the stock traded at ${n1(peSep)}x Sep-28E EPS, ${n1(peNow)}x FY28E and ${n1(trailingPe)}x trailing earnings (FY26 + Q1FY27 − Q1FY26 = ₹${n0(X.ttmPat)} cr), and ${n1(X.pb26)}x Mar-2026 book.` },
    { h: 'How we derive the multiple' },
    { p: `**Window and basis.** Since 1-Apr-2021, the house five-year window (listed 2017). ICICI Lombard still reports on Indian GAAP, so Screener's EPS history and our forecasts are one basis and the rule as written applies directly: price ÷ next full year's EPS at the house points (every fifth weekly close, ${HPE.n} points), no restatement (Star Health, which moved to Ind AS, had to rebuild its history). **No trough years:** FY22 EPS (₹25.89, COVID claims) was 80% of FY21's. **One-offs:** FY27E carries Q1's fire losses and TP reserve (₹${n2(oneOffEps)} a share); they touch only the points dated Apr-2025 to Mar-2026, and removing them changes the median by less than 0.1x (sensitivity row). **Sector move:** the non-life set note (top of STARHEALTH.ctx.js) has one name that passes its test strictly over our window, GIC Re. We use the note's own three-insurer core with ICICI Lombard replaced by Star Health: Star Health (its P/E series starts on 3-Feb-2023, so it is measured over the part of our window it covers), GIC Re and SBI Life (one weekly print of 102.3x in Jan-2022, on steady EPS, against the 100x test). Both judgements are flagged and each narrower or wider reading is a row below.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Median since 1-Apr-2021 ${n1(HPE.med)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. By forward year: ${BYFY.map(y => `${y.fy} ${n1(y.med)}x`).join(', ')}. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(HPE.med)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's median over our window: ${moveTxt}; median ${pc1(sectorPe)}. ICICI Lombard itself ${pc1(drPe.ICICIGI)}`, `${n1(HPE.med)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', 'EPS ₹55.74 (FY26) to ₹{{F.eps.2|n2}} (FY29E): ~11% a year, after a dip in FY27E', 'No uplift or discount (house rule)'],
      ['4. Peers', `Star Health ${n1(X.PR.STARHEALTH.pe)}x trailing, Go Digit ${n1(X.PR.GODIGIT.pe)}x, Niva Bupa ${n1(X.PR.NIVABUPA.pe)}x, GIC Re ${n1(X.PR.GICRE.pe)}x (30-Sep-2026)`, 'Context only'],
      ['5. Returns', 'ROE 17-19% FY24-26, ~15-17% in our forecasts; cost of equity {{dcf.ke|pct}}', 'Supports a premium to book, not to its own history'],
      ['6. Street and market', `MOSL 25x, Nuvama 25x FY27E, Emkay ~29.3x FY28E. The price pays ${n1(peSep)}x Sep-28E`, `Our ${pem.base}x is inside the street's range`],
      ['Bull and bear', `Own 75th percentile (${n1(HPE.p75)}x) and 25th percentile (${n1(HPE.p25)}x), each with the same sector move`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; NSE close; broker notes; GAM Research` } },
    { callout: `**Flag: the peer set decides the rating.** On the strict reading of the set note's test (GIC Re alone, ${pc1(sens.strict)}) the multiple is ${strict.mult}x and the target ₹${n0(strict.tp)} (${strict.rating}); with GIC Re and SBI Life but not Star Health, ${two.mult}x and ₹${n0(two.tp)} (${two.rating}). We publish on the three-insurer set because the thin-peer rule asks for three names and Star Health is the set note's closest listed non-life insurer. **What we would underwrite:** the market has paid ${n1(peSep)}x since Q1 and MOSL has cut to 25x (₹${n0(VAR2[1].tp)}); a re-rating to ${pem.base}x needs evidence that Q1 was a one-quarter event (Q2-Q3FY27 combined ratio back near 103%) or a TP tariff hike. Our confidence in the full multiple is moderate; the BUY rests on ${n1(multForBuy)}x or more in a year.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of peers, window and EPS?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: own median since Apr-2021; Star Health, GIC Re, SBI Life over the same window**', `${n1(HPE.med)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: VAR2.map(vr), source: 'GAM Research; MOSL and Emkay from their notes, put on our Sep-28E basis' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)}, ${v.rating})`).join('; ')}. The BUY needs ICICI Lombard to trade at ${n1(multForBuy)}x Sep-28E EPS or more in a year (${n1(peSep)}x today); below ${n1(multForSell)}x it would be a SELL. Each turn of multiple is worth ~₹${n0(epsSep28)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Apr-2021, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x), house points', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Insurer P/E moves over our window', unit: `Trailing P/E on ${ASOF_TXT} vs median since 1-Apr-2021 (%)`, x: ['ICICIGI', ...BASE, 'NIACL', 'HDFCLIFE', 'ICICILIFE', 'LICI'].map(shortName), series: [{ name: 'Move', values: ['ICICIGI', ...BASE, 'NIACL', 'HDFCLIFE', 'ICICILIFE', 'LICI'].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'ICICI Lombard', source: 'Screener.in; GAM Research (base = Star Health, GIC Re, SBI Life; the rest excluded as distorted or short, shown for context; Star Health and LIC from Feb-2023)' },
    ] },
    ...require('./ICICIGI.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./ICICIGI.part5b').risks, CHECK };
