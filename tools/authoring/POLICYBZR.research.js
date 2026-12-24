// PB Fintech report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in POLICYBZR.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026 (Q1FY27 basis).
const X = require('./POLICYBZR.ctx');
const { F, V, SA, SQ, n0, n1, price, mv, PES, secPe, peMULT, ALT, epsSep, rating, medTp, medPost, medPostAlt, Q1, FY26, BS, sa, sq, tpPe, mo, hs, be, mq, hd, je } = X;
const P2 = require('./POLICYBZR.part2'), P3 = require('./POLICYBZR.part3'), P4 = require('./POLICYBZR.part4'), P5 = require('./POLICYBZR.part5'), P6 = require('./POLICYBZR.part6');
const g = (a, c) => Math.round((a / c - 1) * 100);

const cover = {
  headline: 'Policybazaar after the IRDAI draft: the business is intact, the commission pool is not. The house rule says BUY, but only just',
  lead: `PB Fintech runs Policybazaar, India's largest online insurance marketplace, and Paisabazaar, a credit marketplace. It listed in Nov-2021 at ₹${X.ipo}, made its first full-year profit in FY24 and earned ₹${n0(FY26.pat)} cr on revenue of ₹${n0(FY26.revenue)} cr (+${g(sa('FY26').revenue, sa('FY25').revenue)}%) in FY26. Q1FY27 was strong: revenue +${g(Q1.revenue, Q1.revenueQ1FY26)}%, profit +${g(Q1.pat, Q1.patQ1FY26)}%. Then on 23-Sep-2026 IRDAI proposed product-level caps on what insurers pay distributors (individual health: ${X.RG.caps.healthFirstIDE}% first year, ${X.RG.caps.healthRenewalIDE}% on renewals). Management estimates its general-insurance value per policy would fall to a third to 40% of today, and the stock fell ${Math.abs(Math.round(X.fromPre))}% from ₹${n0(X.prePx)} (18-Sep) to ₹${n0(price)}. We assume the caps arrive from FY28 broadly as drafted, partly offset by volume and cost cuts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E, with FY28E EPS {{F.epsGrowth.1|chg}}. The house rule (own forward P/E median since Apr-2024, ${n1(PES.med)}x, moved ${Math.abs(secPe).toFixed(1)}% lower with the platform and capital-market peers) gives **${peMULT.base}x Sep-28E EPS of ₹${n1(epsSep)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, against a post-draft street median of ₹${n0(medPost)}. Two flags: the market now pays ${n1(X.peSepNow)}x (a value of ~₹${n0(tpPe(ALT.postDraft))}, no upside), and our DCF gives only ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The leading marketplace in an under-insured country', p: `Total premium of ₹${n0(FY26.premium)} cr in FY26 (+42%) and ₹${n0(Q1.premium)} cr in Q1FY27 (+${Q1.premiumGrowth}%). More than 70% of core online insurance revenue is health and term cover, and Policybazaar sold about a quarter of India's new term insurance (AR FY26). Its renewal book earned ₹${n0(Q1.renewalLtm)} cr in the last 12 months to Jun-26 (+${Q1.renewalLtmGrowth}%).` },
    { h: 'The draft hits the most profitable part', p: `Health renewals, the high-margin annuity that drove FY26 profit, would be capped at ${X.RG.caps.healthRenewalIDE}% for distribution entities (10% for insurers' own agents). PB Partners, the point-of-sale agent arm (31% of FY26 revenue), would have to pay its agents out of its own capped commission. Management sees no FY27 impact and a "year of challenges and discovery" in FY28.` },
    { h: 'A large cash cushion', p: `₹${n0(BS.treasuryTotal)} cr of cash, deposits and investments at Mar-26 (about ₹${n0(BS.treasuryTotal / X.SHARES)} a share) and no bank debt. Interest on it was ₹${n0(FY26.otherIncomeAR)} cr in FY26, ${Math.round(FY26.otherIncomeAR / X.A.pbt[X.b] * 100)}% of pre-tax profit. ₹1,098 cr of tax losses keep the tax rate low in FY27.` },
    { h: 'Valuation: the rule gives 70x; the market already pays 59x', p: `At ₹${n0(price)} the stock trades at ${n1(X.peSepNow)}x our Sep-28E EPS against a ${n1(PES.med)}x median since Apr-2024. (${n1(X.peNow)}x FY28E alone; the target is ${n1(V.tp / F.eps[1])}x FY28E). The peers trade ${Math.abs(secPe).toFixed(0)}% below their own medians over the same window. Our DCF (₹${n0(mv('dcf').value)}) says the price needs a long-run EBITDA margin of ~${Math.round(X.impliedMargin)}%, against 7.5% in FY26.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation (house rule)', v: 'GREEN' },
  ],
  catalysts: [
    'Comments on IRDAI\'s consultation paper close on 25-Oct-2026; the final regulations, and whether the caps or the single distribution licence change, are the main event.',
    'Q2FY27 results (due by mid-November 2026): premium growth after the draft and any change in insurer behaviour.',
    'Management\'s response: cost cuts (10-15% of revenue discussed), slower hiring, and new revenue lines (MGA, service fees, reinsurance broking).',
    'Whether PB Partners (point-of-sale agents) can operate under the proposed rules, or is restructured.',
    'PB Healthcare (hospitals): break-even targeted by Mar-27; any further capital it needs.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const r1 = v => Math.round(v * 10) / 10;
const fwd = X.fwdPe;
const st = n => X.ST.find(s => s.broker.startsWith(n)).tp;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ${n1(X.CAGR.POLICYBZR)}% a year FY23-26; down in FY28E on the proposed caps`, unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => sa(y).revenue), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: `Net profit: from −₹833 cr (FY22) to ₹${n0(FY26.pat)} cr (FY26)`, unit: 'Net profit (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Net profit', values: [...FYS.map(y => sa(y).pat), ...F.pat.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `EBITDA margin by quarter: ${n1(sq('Q4FY26').marginPct)}% in Q4FY26, ${n1(sq('Q1FY27').marginPct)}% in Q1FY27 (Q1 is the weakest quarter)`, unit: 'EBITDA margin (%, after ESOP charge)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.marginPct), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated quarterly results)' },
      { type: 'column', title: `Other income vs net profit by quarter`, unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Other income', values: SQ.map(q => q.otherIncome), fmt: 'num' }, { name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarterly results)' },
    ] },
    { pair: [
      { type: 'column', title: 'Renewal revenue: the high-margin annuity the draft targets', unit: 'Core online renewal revenue (₹ crore)', x: ['FY25', 'FY26', 'LTM Jun-26'], series: [{ name: 'Renewal revenue', values: [sa('FY25').renewalRev, sa('FY26').renewalRev, Q1.renewalLtm], fmt: 'num' }], labels: 'all', source: 'AR FY26; Q1FY27 call' },
      { type: 'column', title: 'EPS: our FY28E falls on the proposed caps', unit: 'EPS (₹)', x: [...FYS, ...F.years], series: [{ name: 'EPS', values: [...FYS.map(y => sa(y).eps), ...F.eps.map(r1)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(X.peNow)}x FY28E now vs ${n1(PES.med)}x median since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: peMULT.base, text: `Our multiple: ${peMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; reported EPS FY26, GAM estimates FY27-28E (post-draft)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (after the draft) and the DCF', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['Bernstein (30-Sep)', 'MOSL (24-Sep)', 'HSBC (25-Sep)', 'Kotak (28-Sep)', 'BofA (25-Sep)', 'Investec (28-Sep)', 'Jefferies (25-Sep)', 'Macquarie (28-Sep)', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [be.tp, mo.tp, hs.tp, st('Kotak'), st('BofA'), st('Investec'), je.tp, mq.tp, Math.round(mv('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker targets as reported (Dolat ₹1,150 not shown); post-draft median ₹${n0(medPost)} (₹${n0(medPostAlt)} if Macquarie's reported 30-Sep cut to ₹1,150 is right); GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.economics, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
