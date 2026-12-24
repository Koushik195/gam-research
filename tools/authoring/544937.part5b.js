// NSE (544937) report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./544937.ctx');
const { C, F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, evm, medEv, FWD, PM, PR, CM, peNow, peSep, shortName, rating, VAR3, buyBelow, sellAbove, ruleText,
  Q1, impliedWacc, perTurn, epsSep28, ebitdaSep28, netSep28, epsCagr, optRev, F: FF, trailingPe, AS } = X;
const ev = mv('ev'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const optCase = VAR3.find(v => /Options/.test(v.name)), yldCase = VAR3.find(v => /Treasury/.test(v.name)), emk = VAR3.find(v => /Emkay/.test(v.name));
const optShare = Math.round(optRev[1] / F.sales[1] * 100);
const nseRow = { symbol: 'NSE', mcapCr: X.mcap, revenue: A.sales[b], ebitdaMargin: Math.round(A.ebitdaMargin[b] * 10) / 10, evEbitda: null, pe: trailingPe, roe: Math.round(A.roe[b] * 10) / 10 };
const peerRows = [nseRow, ...CM.map(s => PR[s])];

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + own net cash ₹${n0(netSep28)} cr`, `${evm.base}x (bull ${evm.bull}x, bear ${evm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** EV/EBITDA: the same four peers' median forward EV/EBITDA (FY28E) is ${n1(medEv)}x (${FWD.map(s => `${shortName(s)} ${n1(PM[s].ev)}x`).join(', ')}) → ${evm.base}x on Sep-28E EBITDA plus NSE's own net cash (members' margins, the Core SGF and other money held for others excluded) gives ₹${n0(ev.value)}, ${pctv(ev.vsTarget)} against the target. The DCF gives only ₹${n0(V.intrinsicTp)}: today's price needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%, so the market pays for growth well beyond our explicit years, as it does for every listed exchange. Both cross-checks are below the target; neither supports a higher multiple.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `${pem.base}x to the street's 38x (Emkay) is worth ~₹${n0((38 - pem.base) * perTurn)}`],
    ['Options premium turnover 10% lower in FY28-29E', `${pctv((optCase.tp / V.tp - 1) * 100)} (₹${n0(optCase.tp)})`, `Options are ~${optShare}% of FY28E revenue; a further loss of share to BSE drops almost straight to profit`],
    ['Treasury yield 7.0% instead of 7.5%', `${pctv((yldCase.tp / V.tp - 1) * 100)} (₹${n0(yldCase.tp)})`, 'Other income on ~₹27,000 cr of own cash; the FY26 yield was lower than Q1FY27\'s run-rate'],
    ['Emkay\'s earnings instead of ours', `${pctv((emk.tp / V.tp - 1) * 100)} (₹${n0(emk.tp)})`, `Emkay's implied Sep-28E EPS ₹53.95; ours ₹${n2(epsSep28)}`],
    ['A new settlement of ₹1,000 cr', `~−${n0(1000 / X.sh)}`, 'Paid from own cash, valued at par; one-off, not a change in earnings power'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pem.bull}x is MCX's forward P/E today.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pem.bear}x is CAMS's forward P/E today.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Own net cash at Mar-27E (members\' money, Core SGF and other third-party money excluded)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. No debt, so the ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 1.0, 6% premium) is the discount rate; the EBITDA margin fades to 72% by the final year. Free cash flow excludes other income, which enters only through net cash` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Capital-market infrastructure peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'Forward P/E, FY28E (x)', 'ROE'], rows: peerRows.map(p => [p.symbol === 'NSE' ? '**NSE**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', p.evEbitda == null ? '–' : n1(p.evEbitda), n1(p.pe), p.symbol === 'NSE' ? n1(peNow) : PM[p.symbol] ? n1(PM[p.symbol].pe) : 'no GAM model', p.roe + '%']), source: `Screener.in. Peers at the NSE close on ${ASOF_TXT}; NSE and NSDL at their BSE closes. NSE's trailing P/E is on FY26 + Q1FY27 − Q1FY26 EPS and its FY26 margin includes the settlement charge; its ROE is the model's. Forward P/E on GAM's published FY28E EPS` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: India\'s best market franchise, priced in line with its peers, with options share the swing factor',
  blocks: [
    { callout: `**What you are buying:** the exchange that does ~93% of India's cash-equity turnover and nearly all equity futures, owner of the Nifty brand, with a normalised EBITDA margin of ~77%, no debt, ~₹27,000 cr of its own cash and an ~80% payout. EPS should grow ~${Math.round(epsCagr)}% a year from a normalised FY26 to FY29E.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, close to the ${n1(X.medPe)}x median of the listed market-infrastructure names on the same basis. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}, close to the SELL line. **Where we could be wrong:** we have no own history to lean on; the four post-listing notes pay 35-40x; if NSE stops losing options share, MCX's 46x is the comparison the market will reach for.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Options share stabilises or recovers', 'Medium', `NSE's share of options premium (${Q1.share && Q1.share.premium ? Q1.share.premium : 68.5}% in Q1FY27, from 74.7% in FY26)`],
      ['Cash and futures volumes keep growing after the STT rise', 'Medium', 'Cash ADTV and futures turnover each month'],
      ['Data, colocation and clearing scale faster', 'Medium', 'Non-transaction revenue (data feed +41%, racks +30% in Q1FY27)'],
      ['A higher payout or a buyback from surplus cash', 'Low-medium', `FY26 dividend ₹${C.fy26.dps} a share (84% of reported EPS)`],
    ], source: 'RHP; Q1FY27 financials; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['SEBI curbs weekly index options further', 'Medium', `A 10% lower options premium turnover gives ₹${n0(optCase.tp)}, a SELL; bear case {{scen.bear.tp|inr}}`],
      ['BSE takes more index-options share', 'Medium-high', `Options are ~${optShare}% of FY28E revenue on our numbers`],
      ['New regulatory penalties or settlements', 'Medium', 'Four settlements since FY24 cost ~₹2,200 cr; the RHP lists 17 criminal and 6 regulatory proceedings against the company (alleged, pending)'],
      ['A trading outage or cyber incident', 'Low-medium', 'The 24-Feb-2021 glitch cost ₹73 cr in settlements; the RHP lists further glitches in FY24-26 and a denial-of-service attack in 2025; SEBI\'s glitch rules carry financial disincentives'],
      ['Sales by large holders after the lock-in', 'Medium', 'The IPO was entirely an offer for sale; the remaining holders (LIC 10.7% before the offer, banks, insurers and funds) may sell more once SEBI\'s post-IPO lock-in on pre-issue shares ends'],
    ], source: 'RHP; SEBI orders; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**Biggest swing factors:** the multiple (~₹${n0(perTurn)} a share a turn) and the options share. The stock is a SELL above ~₹${n0(sellAbove)} on our numbers; we would turn positive below ~₹${n0(buyBelow)}, or on proof that the options share has stopped falling.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Cash-equity share', v: '~93%', d: 'futures ~99.7% (FY26)' },
      { k: 'Options premium share', v: '68.5%', d: 'Q1FY27; 96.9% in FY24' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `peer median ${n1(X.medPe)}x (FY28E)` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year, from normalised FY26' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'RHP; GAM Research' } },
  ],
};

module.exports = { blocks, risks };
