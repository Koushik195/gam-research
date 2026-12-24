// Star Health report, part 5: street view and valuation (P/E on Sep-28E Ind AS EPS, derivation, sensitivities; cross-checks and risks in part5b).
const X = require('./STARHEALTH.ctx');
const { D, V, n0, n1, n2, pc, pc1, ASOF_TXT, price, H, HPE, FM, BYFY, peNow, peSep, trailingPe, BASE, drPe, MEDPE, sectorPe, sens, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, medPost, post, above, shortDate, VAR, VAR2, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove, CHECK } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `We found ${ST.length} broker views standing on ${ASOF_TXT}: all Buy or Accumulate. Three were written after the Q1FY27 results (MOSL ₹770, Emkay ₹700, Nomura ₹700; median ₹${n0(medPost)}); four are older (JM ₹650 Apr-2026, ICICI Securities ₹644 May-2026, Jefferies ₹650 Oct-2025, Geojit ₹510 Jan-2026). The median of all ${ST.length} is ₹${n0(medAll)}. The brokers that disclose a method use **P/E on FY28E Ind AS earnings** (MOSL 25x; JM 29x IGAAP, which it equates to 22x Ind AS) or residual income (Emkay, which implies 22.4x FY28E). ${SN.consensusNote} **Our {{dcf.tp|inr}} is ${above ? `below ${above} of the ${ST.length}` : 'above all of them'}**, though only ₹{{dcf.tp|num}} vs MOSL's ₹770: our multiple is close to MOSL's and our EPS the same.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, n0(s.tp), shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name + (v.flag ? ' (flagged)' : ''), v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = BASE.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const p24 = VAR[2], l12 = VAR[3], rep = VAR[0], asw = VAR[1], mkt = VAR2[0];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}, a BUY; but the stock has traded at 16-19x for 18 months`,
  blocks: [
    { h: 'How the street values Star Health' },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026 (latest dated note per broker)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E (Ind AS)**', 'House rule: own forward P/E on normalised Ind AS EPS since Jul-2022 x the insurer set\'s move over the same window'] },
    ], source: 'MOSL (Trendlyne summary), Emkay (full note), JM and Geojit (full notes via Business Standard); Nomura, ICICI Securities and Jefferies from summaries. * = secondary source or older note, low confidence. n.d. = method not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method on Ind AS earnings. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${price} (NSE close, ${ASOF_TXT}). The rating rule gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)} on this target; ${X.ruleText}). On ${ASOF_TXT} the stock traded at ${n1(peSep)}x Sep-28E EPS, ${n1(peNow)}x FY28E and ${n1(trailingPe)}x trailing Ind AS earnings (FY26 + Q1FY27 − Q1FY26 = ₹${n0(X.ttmPat)} cr; Screener's trailing figure mixes bases and is not used).` },
    { h: 'How we derive the multiple' },
    { p: `**Window.** Star Health listed on 10-Dec-2021; under the recently-listed rule its window starts on 1-Jul-2022, the first quarter-start six months after listing (${HPE.n} weekly closes). **Basis.** Screener's EPS history is IGAAP; our forecasts are Ind AS. We rebuild the history on the company's Ind AS figures and, because Ind AS profit now swings with the equity market, on its **normalised** profit at an 8% yield (FY24 ₹1,034 cr, FY25 ₹840 cr, FY26 ₹1,222 cr), the same footing as our FY28E-FY29E forecasts (PLAYBOOK one-off rule; KANSAINER precedent). Reported Ind AS (${n1(H.rep.med)}x) and the rule as written on Screener's IGAAP EPS (${n1(FM.median)}x) are sensitivity rows. **No trough years** (forward EPS positive throughout; FY25 is above half of FY24). **Sector move:** the non-life set note (top of STARHEALTH.ctx.js) has two usable names over our window, so it is widened under the thin-peer rule to the listed life insurers with the same test; SBI Life qualifies (HDFC Life and ICICI Pru Life had P/Es above 100x in the window; LIC's series starts in Feb-2023; New India Assurance had P/Es of 100-158x in 2022-23; Go Digit and Niva Bupa listed in 2024).` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Median since 1-Jul-2022 ${n1(HPE.med)}x (normalised Ind AS); middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. By forward year: ${BYFY.map(y => `${y.fy} ${n1(y.med)}x`).join(', ')}. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(HPE.med)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's median since 1-Jul-2022: ${moveTxt}; median ${pc1(sectorPe)}. Star Health itself ${pc1(drPe.STARHEALTH)}`, `${n1(HPE.med)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `EPS ₹15.49 (FY26, Ind AS) to ₹{{F.eps.2|n2}} (FY29E): ~32% a year, flattered by FY26's mark-to-market loss; normalised ~20%`, 'No uplift or discount (house rule)'],
      ['4. Peers', `ICICI Lombard ${n1(X.PR.ICICIGI.pe)}x trailing, Niva Bupa ${n1(X.PR.NIVABUPA.pe)}x, Go Digit ${n1(X.PR.GODIGIT.pe)}x (30-Sep-2026)`, 'Context only'],
      ['5. Returns', 'Ind AS ROE 10% FY26 (13% normalised), ~15% in our forecasts; cost of equity {{dcf.ke|pct}}', 'A premium to book is earned only if ROE stays above ~12%'],
      ['6. Street and market', `MOSL 25x, Emkay ~22.4x, JM ~22x Ind AS FY28E. The price pays ${n1(peSep)}x Sep-28E`, `Our ${pem.base}x sits inside the street's range`],
      ['Bull and bear', `Own 75th percentile (${n1(HPE.p75)}x) and 25th percentile (${n1(HPE.p25)}x), each with the same sector move`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; company Ind AS profit; NSE close; broker notes; GAM Research` } },
    { callout: `**Flag: regime break (1-Dec rule).** The forward P/E was ${n1(BYFY[0].med)}-${n1(BYFY[1].med)}x while the forward year was FY24-FY25, then fell to ${n1(BYFY[3].med)}-${n1(BYFY[4].med)}x from Apr-2025: profits recovered (normalised +45% in FY26) and the price did not follow. The median since listing is set mainly by the earlier years. We publish on the rule as written (${pem.base}x, ₹{{dcf.tp|num}}, ${rating}). On the post-break windows the answer is different: since Apr-2024 ${p24.mult}x gives ₹${n0(p24.tp)} (${p24.rating}); the last 12 months ${l12.mult}x give ₹${n0(l12.tp)} (${l12.rating}); today's market multiple (${mkt.mult}x) gives ₹${n0(mkt.tp)}. **What we would underwrite:** a re-rating to ~21-23x, where the post-Q1 brokers sit (Emkay 22.4x ≈ ₹${n0(Math.round(22.4 * epsSep28 / 5) * 5)}), needs the claims gains to hold through FY27; until they do, our confidence in the full ${pem.base}x is low and the BUY rests on ${n1(multForBuy)}x or more.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window, basis and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: normalised Ind AS EPS since 1-Jul-2022; ICICI Lombard, GIC Re, SBI Life over the same window**', `${n1(HPE.med)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. Flagged rows are the post-break windows under the 1-Dec rule' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: VAR2.map(vr), source: 'GAM Research; MOSL and Emkay from their Jul-2026 notes, put on our Sep-28E basis' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)}, ${v.rating})`).join('; ')}. The BUY needs Star Health to trade at ${n1(multForBuy)}x Sep-28E EPS or more in a year (${n1(peSep)}x today); below ${n1(multForSell)}x it would be a SELL. Each turn of multiple is worth ~₹${n0(epsSep28)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E (normalised Ind AS): median ${n1(HPE.med)}x since Jul-2022, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; company Ind AS normalised profit FY24-FY26; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Insurer P/E moves since 1-Jul-2022', unit: `Trailing P/E on ${ASOF_TXT} vs median since 1-Jul-2022 (%)`, x: ['STARHEALTH', ...BASE, 'NIACL', 'HDFCLIFE', 'ICICILIFE', 'LICI'].map(shortName), series: [{ name: 'Move', values: ['STARHEALTH', ...BASE, 'NIACL', 'HDFCLIFE', 'ICICILIFE', 'LICI'].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Star Health', source: 'Screener.in; GAM Research (base = ICICI Lombard, GIC Re, SBI Life; the rest excluded as distorted or short, shown for context)' },
    ] },
    ...require('./STARHEALTH.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./STARHEALTH.part5b').risks, CHECK };
