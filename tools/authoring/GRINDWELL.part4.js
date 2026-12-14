// Grindwell Norton report, part 4: Q1FY27, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./GRINDWELL.ctx');
const { C, D, F, A, AS, n0, n1, n2, b, SQ, QL, Q1, F26, ST, epsCagr, trailEps, trailPe, yr } = X;
const RP = C.relatedParty, MG = C.management, CT = C.contingent, OW = D.ownership, [MN, PL] = ST;
const pct = (a, c) => { const v = Math.round((a / c - 1) * 100); return `${v >= 0 ? '+' : '−'}${Math.abs(v)}%`; };
const LQ = SQ.at(-1), PQ = SQ.find(q => q.q === 'Q1FY26');

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: sales +14%, profit +22%, and Ceramics & Plastics did the work',
  blocks: [
    { p: `Revenue was ₹${n0(Q1.revenue)} cr (+${Q1.revenueYoY}%) and EBITDA ₹${Q1.ebitda} cr, for a margin of ${n1(Q1.ebitda / Q1.revenue * 100)}% against ${Q1.opmPrior}% a year before. EPS rose from ₹${Q1.epsPrior} to ₹${Q1.eps}. It was the second strong quarter running: Q4FY26 sales grew 18.7% and EPS 28%.` },
    { exhibit: { type: 'table', title: 'Q1FY27 by segment (₹ crore)', head: ['Business', 'Revenue', 'Growth', 'Segment result', 'Margin', 'Margin a year ago'], rows: [['Abrasives', 'ab'], ['Ceramics & Plastics', 'cp'], ['Digital Services', 'dg'], ['Others', 'ot']].map(([t, k]) => [t, n0(LQ[k + 'Rev']), pct(LQ[k + 'Rev'], PQ[k + 'Rev']), n1(LQ[k + 'Pbit']), n1(LQ[k + 'Margin']) + '%', n1(PQ[k + 'Margin']) + '%']), source: 'NSE filing, 24-Jul-2026; PL, 25-Jul-2026' } },
    { p: `Ceramics & Plastics profit rose by ₹${n0(LQ.cpPbit - PQ.cpPbit)} cr; every other business together added ₹${n0(LQ.segPbit - PQ.segPbit - (LQ.cpPbit - PQ.cpPbit))} cr. PL points to a richer product mix and better use of new plants.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: above ₹750 cr for four quarters', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in; results filings' },
      { type: 'line', title: 'EBITDA margin: back to the old level', unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 14, max: 22, source: 'Screener.in' },
    ] },
    { callout: `**What to expect:** GNO gives no numeric guidance and holds no quarterly call, only a yearly analyst meet. The annual report says the abrasives outlook "remains favourable"; management told MNCL that current margins should "broadly be maintainable". Our FY27E (EPS ₹${n1(F.eps[0])}) needs the next three quarters to average ₹${n1((F.eps[0] - Q1.eps) / 3)}, against ₹${n1((A.eps[b] - Q1.epsPrior) / 3)} in the same quarters of FY26.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash backs the profit; two disputes to keep an eye on',
  blocks: [
    { p: `Over FY22-26 the company reported ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr of profit and collected ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr of cash from operations. The auditor, Kalyaniwalla & Mistry LLP, gave a clean opinion on FY26 and reported no fraud. It named two key audit matters: discounts and the timing of revenue, and the value put on the unlisted Saint-Gobain India stake.` },
    { exhibit: { type: 'table', title: 'What we checked', head: ['Matter', 'Amount (₹ crore)', 'What the filings say'], wide: [2], rows: [
      ['Electricity bill, Andhra Pradesh', n1(CT.spdclDemand), `The state power company's invoice shows this demand for "disputed matters which is not acknowledged as debt". On legal advice the company discloses only ₹${n1(CT.spdclDisclosed)} cr as contingent. Before the High Court and Supreme Court`],
      ['Income tax, FY2022-23', 'Not stated', 'Draft order under section 144C(1) "enhancing the assessed income". The company contests it, says the amount "cannot be quantified at present", and will appeal. Such orders usually concern prices charged within a group; that is our inference'],
      ['GST claims', n1(CT.gst), `Disputed; ₹${n1(CT.gstFY25)} cr a year earlier. A separate order of April 2026 asks for ₹0.05 cr over alleged excess tax credits (Whalesbook, 3-Apr-2026)`],
      ['Saint-Gobain India stake', n1(C.sgipl.fairValue), `Marked up by ₹${n1(C.sgipl.fairValue - C.sgipl.fairValueFY25)} cr in FY26 using a model (cost of capital ${C.sgipl.wacc}%). The gain goes to reserves, not to profit`],
      ['Bhutan subsidiary', '–', 'The Board\'s Report calls it "wholly-owned"; the accounts show 70%, with a 30% minority. We use 70%'],
    ], source: 'AR FY26, PDF pages 26, 264 and 273; auditor\'s report' } },
    { p: `If the whole electricity bill had to be paid it would cost about ₹${n0(CT.spdclDemand / X.shares)} a share before tax, ${n1(CT.spdclDemand / X.mcap * 100)}% of market value. None of this would change our view.` },
    { callout: '**Accounting flag: GREEN.** No adjustments to reported profit, strong cash flow, no debt. The open tax order is the one item whose size we cannot judge.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 Saint-Gobain held ${n1(OW.categoriesPct.saintGobain)}% and the founding Mahajan and Narang families ${n1(OW.categoriesPct.indianPromoters)}%, together ${OW.categoriesPct.promoter}%. Domestic institutions held ${OW.categoriesPct.dii}%, foreign ones ${OW.categoriesPct.fii}% and the public ${OW.categoriesPct.pub}%, across ${n0(OW.shareholders)} shareholders. The foreign share has come down from 8.4% in Dec-2023, while the domestic share has gone up from 15.5%. No promoter shares are pledged (PL, 25-Jul-2026).` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Largest named holders (30-Jun-2026)', head: ['Holder', '% of shares'], rows: OW.named.map(([h, v]) => [h, n2(v)]), source: `Exchange shareholding pattern via Trendlyne. Mutual funds together held ${OW.mutualFunds}%` } },
    { callout: '**So what:** SBI Mutual Fund\'s Midcap scheme alone owns more than a fifth of the free float. That is a vote of confidence, and also a risk for the price if the fund ever needs to leave.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: orderly and parent-led, with gaps in disclosure',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Saint-Gobain in control since 1996, now 51.6%; founding families 6.4%', 'Positive: technology and patience'],
      ['Management', `MD ${MG.md.split(';')[0]}; CFO Prakash Sabarad, after Hari Singudasu stepped down as CFO in May-2025`, 'New team; the MD came from a sister company'],
      ['Board', `${MG.indep} directors independent, with an independent chairman (${MG.chair.replace(' (independent)', '')}). Three are Saint-Gobain nominees`, 'Meets the minimum; no more'],
      ['Related parties', `₹${n0(RP.purchases.FY26)} cr of purchases, ₹${n0(RP.royaltyPaid.FY26)} cr of royalty and ₹${n0(RP.expensesCharged.FY26)} cr of charges with the group; Audit Committee approval, no shareholder vote`, 'Watch: charges nearly doubled without explanation'],
      ['Conflicts', 'The Saint-Gobain nominee Sreedhar Natarajan also runs the group\'s Asia-Pacific region and Saint-Gobain India, which has a ceramics business of its own', 'Watch'],
      ['Capital allocation', 'Half of profit paid out; sensible capex; growing cash pile', 'Good, a little over-cautious'],
      ['Disclosure', 'Segment data each quarter; one analyst meet a year; no call, no guidance, no split of Ceramics & Plastics', 'Below average'],
      ['Pay', `MD ₹${n1(3.96)} cr and Executive Director ₹${n1(4.03)} cr in FY26`, 'Modest (about 1% of profit each)'],
      ['Audit and compliance', `${MG.auditor.split(',')[0].replace(' (since Jul-2022; term to the 2027 AGM)', '')}, auditor since 2022; clean opinion; no stock-exchange or SEBI penalty in three years`, 'Good'],
    ], source: 'AR FY26 (corporate governance report, related-party note); MNCL, 30-Sep-2026' } },
    { exhibit: { type: 'table', title: 'GAM flags', head: ['Flag', 'Colour', 'Why'], wide: [2], rows: [
      ['Governance', '**AMBER**', 'Unexplained group charges, possible overlap with a sister company, thin disclosure; no sign of abuse'],
      ['Accounting', '**GREEN**', 'Clean audit, cash matches profit, no one-offs'],
      ['Predictability', '**GREEN**', 'EBITDA margin between 18% and 20% for six years; no loss-making year'],
      ['Earnings momentum', '**GREEN**', 'EPS +28% and +22% in the last two quarters'],
      ['Competitive position', '**GREEN**', 'Market leader with Saint-Gobain\'s technology; weaker in commodity thin wheels'],
      ['Valuation', '**AMBER**', `${n1(trailPe)}x trailing earnings; our target needs the market to pay its old average multiple again`],
    ], source: 'GAM Research' } },
  ],
};

const eng = (k, i) => `{{F.${k}.${i}|${k === 'eps' ? 'n2' : /Growth|Margin/.test(k) ? 'pct' : 'num'}}}`;
const row = (t, k, last) => [t, last, eng(k, 0), eng(k, 1), eng(k, 2)];
const vs = (t, f, g) => [t, g(f(F, 0)), g(PL[t === 'EPS (₹)' ? 'eps' : t.startsWith('EBITDA') ? 'margin' : 'revenue'].FY27E), g(MN[t === 'EPS (₹)' ? 'eps' : t.startsWith('EBITDA') ? 'margin' : 'revenue'].FY27E), g(f(F, 1)), g(PL[t === 'EPS (₹)' ? 'eps' : t.startsWith('EBITDA') ? 'margin' : 'revenue'].FY28E), g(MN[t === 'EPS (₹)' ? 'eps' : t.startsWith('EBITDA') ? 'margin' : 'revenue'].FY28E)];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our profit forecasts sit between the two brokers; we differ on the multiple',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      row('Revenue', 'sales', n0(A.sales[b])), row('growth', 'salesGrowth', `${n1(A.salesGrowth[b])}%`), row('EBITDA', 'ebitda', n0(A.ebitda[b])), row('EBITDA margin', 'ebitdaMargin', `${n1(A.ebitdaMargin[b])}%`),
      row('Other income', 'otherIncome', n0(A.otherIncome[b])), row('Net profit', 'pat', n0(A.pat[b])),
      { hl: true, cells: ['**EPS (₹)**', `**${n2(A.eps[b])}**`, ...[0, 1, 2].map(i => `**${eng('eps', i)}**`)] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street', head: ['', 'GAM FY27E', 'PL', 'MNCL', 'GAM FY28E', 'PL', 'MNCL'], rows: [
      vs('Revenue (₹ cr)', (f, i) => f.sales[i], n0), vs('EBITDA margin', (f, i) => f.ebitdaMargin[i], v => `${n1(v)}%`), vs('EPS (₹)', (f, i) => f.eps[i], n1),
      { hl: true, cells: ['**GAM EPS vs broker**', '', `**${pct(F.eps[0], PL.eps.FY27E)}**`, `**${pct(F.eps[0], MN.eps.FY27E)}**`, '', `**${pct(F.eps[1], PL.eps.FY28E)}**`, `**${pct(F.eps[1], MN.eps.FY28E)}**`] },
    ], source: 'Prabhudas Lilladher (25-Jul-2026); Monarch Networth Capital (30-Sep-2026); GAM estimates' } },
    { p: `**How we get there.** (1) Revenue {{F.salesGrowth.0|pct}} in FY27E, below Q1's 14% because the comparison gets harder from Q2, then about 10.5%. (2) EBITDA margin {{F.ebitdaMargin.0|pct}} rising to {{F.ebitdaMargin.2|pct}} as Ceramics & Plastics grows faster than the rest. (3) Other income of ₹${n0(F.otherIncome[0])} cr in FY27E: about ₹${n0(F.otherIncome[0] - AS.otherIncome[0])} cr earned on cash, ₹12 cr of dividend and the rest sundry; Q1 brought ₹${n0(Q1.otherIncome)} cr. (4) Tax at ${AS.taxRate[0]}%. EPS grows ~${Math.round(epsCagr)}% a year from FY26 to FY29E. The last four quarters add up to ₹${n2(trailEps)}.` },
  ],
};
module.exports = { q1, quality, ownership, governance, forecasts };
