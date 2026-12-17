// Prime Focus report, part 5: street view and valuation (EV/EBITDA primary; derivation; sensitivities). Cross-checks and risks in part5b.
const X = require('./PFOCUS.ctx');
const { C, D, F, V, n0, n1, pc, pc1, ASOF_TXT, price, sh, mcap, mv, P, VP, hm, E28, nd28, SETTLE, MINPCT, HEV, HEVall, HEV12, HEV26, byFy, evNow, PR, MED, drEv, SET, MEDIA, IT, sectorDrEv, mvMedia, mvIt, mv12, mv26, evAfter, shortName, SENS, S, rating, base, impliedX, impliedEv, holdX, perTurn, BRAHMA, cagr, A } = X;
const w12 = S('w12'), w26 = S('w26'), own = S('own'), br = S('brahma');
const rs = s => String(s).replace(/\bRs(?=\d)/g, '₹');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker covers the stock, so there is no consensus to lean on or to argue with',
  blocks: [
    { p: `${D.street.note} What we searched is listed below. The nearest things to an outside view of value are three transactions, none of them a broker's opinion: United Al Saqer Group's investment in DNEG in July 2024 at an enterprise value above $2 billion; the share swap of September 2025 at ₹120 a Prime Focus share; and the Brahma AI round signed on 23-Sep-2026 at $2 billion. We show what each implies in the Valuation chapter. With no street method to follow, the choice of method is ours and we explain it there.` },
    { exhibit: { type: 'table', title: 'What we searched', head: ['Search and result'], rows: D.street.searched.map(r => [rs(r)]), source: 'GAM Research, searches run for this report' } },
    { exhibit: { type: 'table', title: 'Critiques of our own view that we take seriously', head: ['Argument'], rows: D.critiques.map(r => [rs(r)]), source: 'GAM Research' } },
  ],
};

const partRows = P.map((p, i) => [`**${p.name}**`, VP[i].adj ? '–' : `{{dcf.sotp.parts.${i}.metric|num}}`, VP[i].multiple ? `${n1(p.mult)}x` : '–', `{{dcf.sotp.parts.${i}.value|num}}`, `{{dcf.sotp.parts.${i}.perShare|num}}`, rs(VP[i].metricLabel)]);
const WF = P.map(p => Math.round(p.perShare)); WF.push(WF.reduce((t, v) => t + v, 0));
const drTxt = s => `${shortName(s)} ${pc1(drEv[s])}`;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${hm.base}x Sep-28E EBITDA less debt gives {{dcf.tp|inr}}; every window we tested gives a SELL, but how far below the price depends on the window`,
  blocks: [
    { h: 'The method, and why' },
    { p: `No broker covers Prime Focus, so there is no street method to match; this choice is ours. We use **EV/EBITDA** (enterprise value, which is market value plus net debt, divided by operating profit before depreciation). Two facts rule out the simpler P/E: the company has lost money in most years, so it has no usable P/E history, and net debt of about ₹${n0(nd28)} cr and outside holders of DNEG stand between the business and the shareholder, so value has to be built from the enterprise down. We value Sep-28E EBITDA (½ FY28E + ½ FY29E), the year the market will look at in September 2027, and take off net debt including leases, the insolvency settlement paid in FY27, and the ${n1(MINPCT * 100)}% of DNEG that Prime Focus does not own.` },
    { exhibit: { type: 'table', title: 'From enterprise value to target (base case)', head: ['Part', 'Sep-28E metric (₹ cr)', 'Multiple', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [5], rows: [...partRows,
      { hl: true, cells: ['**Equity value / target (rounded to ₹5)**', '', '', '**{{dcf.sotp.equity|num}}**', '**{{dcf.tp|num}}**', `vs price ₹{{P.last|num}}: {{dcf.upside|chg}}. Before rounding: ₹${n1(base.ps)} (${pc1(base.upRaw)})`] }], source: 'GAM Research' } },
    { pair: [
      { type: 'waterfall', title: 'Debt takes nearly half of the enterprise value', unit: '₹ per share (base case)', x: ['Enterprise value', 'Settlement', 'Net debt', 'Outside holders', 'Value'], series: [{ name: '₹/share', values: WF }], fmt: 'num', totalFmt: 'num', source: 'GAM Research' },
      { type: 'hbar', title: 'Our value, the cross-checks, three transactions and the price', unit: '₹ per share', x: ['EV/EBITDA (target)', 'P/E cross-check', 'DCF cross-check', 'Share swap, Sep-2025', 'UASG entry value, Jul-2024', 'Brahma at round price + rest at 6x', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), 120, S('uasg').tp, br.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research; AR FY26; DNEG release (2-Jul-2024); filings of 23-Sep-2026' },
    ] },
    { h: 'How we derive the multiple' },
    { bullets: [
      `**Step 1, the company's own history.** For each weekly close since 1-Apr-2021 we take market value (with the shares then in issue), gross it up for the part of DNEG that outside holders owned at the time (12.85% until FY23, about 41% in FY24-FY25, 7.8% after the swap), add net debt including leases from the last published balance sheet, and divide by the EBITDA of the next full fiscal year (actual to FY26, ours after).`,
      `**Step 2, trough years.** Our rule drops any forward year whose EBITDA is below half the best of the previous three. FY24 (₹253 cr against ₹975 cr) is such a year: the readings that look forward to it have a median of ${n1(byFy(2024).med)}x and mean nothing. Without them the median is **${n1(HEV.med)}x** (middle half of readings ${n1(HEV.p25)}-${n1(HEV.p75)}x); with them it would be ${n1(HEVall.med)}x.`,
      `**Step 3, the sector.** There is no listed Indian VFX company with a five-year record, so we widen the peer set to two groups Prime Focus resembles: the media companies of our Sun TV report and the IT-services companies of our house set (people-based work done largely in India for clients abroad). Trailing EV/EBITDA on ${ASOF_TXT} against each company's own five-year median: ${SET.map(drTxt).join(', ')}. Median of all ${SET.length}: **${pc1(sectorDrEv)}** (media alone ${pc1(mvMedia)}, IT alone ${pc1(mvIt)}).`,
      `**Step 4, the result.** ${n1(HEV.med)}x × ${(1 + sectorDrEv / 100).toFixed(3)} = ${n1(evAfter)}x, rounded to the nearest half: **${hm.base}x**. Bull and bear use the 75th and 25th percentiles in the same way (${hm.bull}x and ${hm.bear}x).`] },
    { callout: `**The choice that sets the size of the gap.** On ${ASOF_TXT} the stock traded at ${n1(evNow.x)}x FY28E EBITDA on the same measure, more than twice its median. The re-rating began with the September 2025 share swap: since 1-Oct-2025 the median is ${n1(HEV12.med)}x, and the peers moved ${pc1(mv12)} over the same months, which gives ${w12.h}x and **₹${n0(w12.tp)} (${pc1(w12.up)}, ${w12.rating})**; since 1-Apr-2026 it gives ${w26.h}x and ₹${n0(w26.tp)} (${pc1(w26.up)}, ${w26.rating}). Our rules keep the full history unless a company has come out of losses through a structural break. We do not think that test is met: EBITDA was never near zero outside the strike year, FY26 EPS (₹${n1(A.eps[X.b])}) is below the ₹${n1(A.eps[8])} of FY23 because the share count has risen two and a half times, and Q1FY27 was a loss. So we publish on the rule, and tell the reader plainly that **the rating is SELL on every window, while the target is anywhere from ₹${n0(V.tp)} to ₹${n0(w26.tp)} depending on how much of the last year's re-rating one accepts.**` },
    { exhibit: { type: 'table', title: 'Testing the multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['Own history by forward year', [2023, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}: ${n1(byFy(y).med)}x`).join('; '), 'The market paid 6-10x until the swap; 12-18x since'],
      ['Growth', `EBITDA grew ${Math.round(cagr(A.ebitda[8], A.ebitda[11], 3))}% a year in FY23-FY26; we forecast ${Math.round(cagr(A.ebitda[11], F.ebitda[2], 3))}% for FY26-FY29E`, 'Slower ahead than behind: no case for a premium to history'],
      ['Peers (trailing)', `Media: ${MEDIA.map(s => `${shortName(s)} ${n1(PR[s].evEbitda)}x`).join(', ')}. IT: ${IT.map(s => `${shortName(s)} ${n1(PR[s].evEbitda)}x`).join(', ')}`, `Median ${n1(X.median(SET.map(s => PR[s].evEbitda)))}x, range 4-29x; mostly steadier businesses with net cash. See the note under the peer table`],
      ['Transactions', `UASG, Jul-2024: enterprise value above $2 billion (about ₹${n0(X.UASG_EV)} cr), or ${n1(X.UASG_EV / A.ebitda[11])}x FY26 EBITDA. Share swap, Sep-2025: ₹120 a share`, `Both far below ₹${n0(price)}; both above our target`],
      ['Market', `At ₹${n0(price)} the market pays ${n1(impliedX)}x Sep-28E EBITDA, an enterprise value of ₹${n0(impliedEv)} cr`, `The rating would turn HOLD only above ${n1(holdX)}x`],
    ], source: `Screener.in prices, balance sheets and multiples to ${ASOF_TXT}; AR FY22, FY24, FY26 (DNEG stake); DNEG release; GAM Research` } },
    { exhibit: { type: 'table', title: 'What changes the target, and does it change the rating?', head: ['Variant', 'Multiple', 'Value before rounding (₹)', 'Target (₹)', 'vs price', 'Rating'], rows: [
      { hl: true, cells: [`**Base: since 1-Apr-2021, strike year out, ${SET.length} peers**`, `**${hm.base}x**`, `**${n1(base.ps)}**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', `**${rating}**`] },
      ...SENS.map(s => [rs(s.name), s.h ? `${s.h}x` : '–', n1(s.ps), n0(s.tp), pc1(s.up), s.rating === rating ? s.rating : `**${s.rating}**`])],
      source: `GAM Research. Each row is recomputed in full: multiple × Sep-28E EBITDA of ₹${n0(E28)} cr, less net debt ₹${n0(nd28)} cr and the ₹${n0(SETTLE)} cr settlement, less ${n1(MINPCT * 100)}% for outside holders. The Brahma row takes technology revenue out of EBITDA at the group margin and adds 65.67% of $2 billion; the UASG row uses its enterprise value as it stood in 2024` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: median ${n1(HEV.med)}x, ${n1(evNow.x)}x on ${ASOF_TXT}`, unit: 'EV (incl. outside holders of DNEG) ÷ next full-year EBITDA (x)', x: X.fwdEvChart.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: X.fwdEvChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ex strike year: ${n1(HEV.med)}x` }, { v: hm.base, text: `Target: ${hm.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates for FY27-28E. Readings from Apr-2022 to Mar-2023 look forward to the strike year and are not used' },
      { type: 'hbar', title: 'Peers: where each trades against its own five-year median', unit: `Trailing EV/EBITDA on ${ASOF_TXT} vs five-year median (%)`, x: SET.map(shortName), series: [{ name: 'Move', values: SET.map(s => Math.round(drEv[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in' },
    ] },
    ...require('./PFOCUS.part5b').blocks,
  ],
};
module.exports = { street, valuation, risks: require('./PFOCUS.part5b').risks };
