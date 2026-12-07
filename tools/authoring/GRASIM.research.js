// Grasim report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in GRASIM.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./GRASIM.ctx');
const { F, V, SA, QS, n0, n1, price, rating, medTp, ST, LISTED, listedMv, MULT, ebSep, impliedDisc, SP, shares, mcap, Q1, D, opsEv, nbVal, ndSep27, VAL } = X;
const P2 = require('./GRASIM.part2'), P3 = require('./GRASIM.part3'), P4 = require('./GRASIM.part4'), P5 = require('./GRASIM.part5'), P6 = require('./GRASIM.part6');
const ut = LISTED[0], ab = LISTED[1], HD = X.HD, DH = VAL.DH, DNOW = VAL.DNOW;

const cover = {
  headline: `Most of Grasim is UltraTech at a discount; the rest is a fibre cycle and a paints bet: ${rating}`,
  lead: `Grasim owns 56.11% of UltraTech and ~52% of Aditya Birla Capital (₹${n0(ut.mv + ab.mv)} cr at the ${X.ASOF_TXT} close, against Grasim's own market value of ₹${n0(mcap)} cr), plus fibre, chemicals, Birla Opus paints and Birla Pivot B2B. The street values it on a sum of the parts; so do we, as a holding company (PLAYBOOK §4): listed stakes at market, fibre, chemicals and textiles at ${MULT.base}x Sep-28E EBITDA (a chlor-alkali and fibre set, de-rated ${Math.abs(VAL.MOVE).toFixed(1)}%), paints at ${VAL.OPUS_X.base}x and B2B at ${VAL.PIVOT_X.base}x Sep-28E sales (broker-anchored) less the PV of losses to break-even, less standalone net debt, gives a look-through value of ₹${n0(X.LTV)} cr. From that we take Grasim's own holding-company discount: ${HD.base}%, the median since Mar-2024 (${n1(VAL.DMED)}% since Jun-2021; ${n1(DNOW.disc)}% on ${X.ASOF_TXT}). **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}) is more positive; most brokers apply 25-40% to the stakes but value paints and the rest at full value. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'UltraTech is over half the value', p: `16.53 cr UltraTech shares are worth ₹${n0(ut.mv)} cr (₹${n0(ut.mv / X.SH)} per Grasim share) before any discount. UltraTech paid Grasim ₹3,968 cr of dividend in Aug-2026 (₹240 a share), a cash flow that also pays for Grasim's own capex. On our look-through conventions the price sits ${n1(DNOW.disc)}% below the parts, close to Grasim's own history (${n1(VAL.DMED)}% median since Jun-2021).` },
    { h: 'Fibre and chemicals: a cycle near a good point', p: `VSF EBITDA ₹1,031-1,751 cr a year in FY23-26 and ₹632 cr in Q1FY27 alone (14% margin, specialty share 27%); chemicals 12.8-21.8% margins, 18.6% in Q1FY27 with CPVC and ECH starting. We assume ${AS_m('vsf')} and ${AS_m('chem')} margins, below Q1. At ${MULT.base}x Sep-28E EBITDA these businesses are worth ~₹${n0(opsEv / X.SH)} a share.` },
    { h: 'Paints: share bought, profit not yet', p: `Birla Opus sold ₹1,661 cr in Q1FY27 (+64%) and is the #3 decorative brand with ~24% of industry capacity, but it still loses money; together with Pivot the new businesses lost ~₹1,500 cr in FY26 and ~₹225 cr in Q1FY27. We assume break-even in FY29E. At 3x Sep-28E sales less the PV of losses, paints and B2B add ~₹${n0(nbVal / X.SH)} a share before the holding-company discount; at the capital put in (1x) it would be ~₹${n0((nbVal - (VAL.OPUS_X.base - 1) * VAL.sepPaints) / X.SH)}.` },
    { h: 'The discount is persistent, so we keep it', p: `Measured on our own conventions at ${DH.length} quarter-ends since Jun-2021, Grasim traded ${n1(Math.min(...DH.map(r => r.disc)))}-${n1(Math.max(...DH.map(r => r.disc)))}% below its look-through value (median ${n1(VAL.DMED)}%); since Mar-2024 the band has narrowed to ${n1(Math.min(...VAL.DRECENT.map(r => r.disc)))}-${n1(Math.max(...VAL.DRECENT.map(r => r.disc)))}% (median ${n1(VAL.DMED_R)}%). We apply ${HD.base}%. Cash still flows from Grasim to the group (₹2,880 cr into ABCL in Jun-2026; a new 0.25% royalty to the promoter), so we see no reason for the discount to close. With the house per-stake 20% instead the value would be ~₹${n0(X.atDisc(0.2))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹, standalone)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (residual new-business losses, dividend-driven profit)', v: 'AMBER' },
    { k: 'Governance (group capital allocation, promoter royalty)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position (fibre strong; paints unproven)', v: 'AMBER' },
    { k: 'Valuation (holding-company discount)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): paints growth after the price increases, the size of the new-business loss, VSF prices.',
    'Birla Pivot EBITDA break-even by the exit of FY27 (guided).',
    'Birla Opus: path to ₹10,000 cr revenue and profit (guided within three years of Oct-2025).',
    'Lyocell phase 1 (55K TPA), CPVC and ECH ramp-ups in FY27.',
    'UltraTech dividend for FY27 (paid ~Aug-2027) and any change in Grasim\'s own payout.',
    'Aditya Birla Renewables: Solenergi closing and any capital call on Grasim.',
  ],
};
function AS_m(k) { const s = X.AS.segments.find(x => x.key === k); return `${s.marginPct.join(' / ')}% ${k === 'vsf' ? 'fibre' : 'chemicals'}`; }

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['UltraTech (market)', 'ABCL (market)', 'Other listed (market)', 'Fibre, chemicals, textiles', 'Paints + B2B (net of losses)', 'Standalone net debt, Sep-27E', `Holding-company discount (${HD.base}%)`], series: [{ name: '₹/share', values: [ut.mv / shares, ab.mv / shares, LISTED.slice(2).reduce((t, s) => t + s.mv, 0) / shares, opsEv / shares, nbVal / shares, -ndSep27 / shares, X.discPart.value / shares].map(Math.round), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research; NSE closes 30-Sep-2026' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and listings as cited in the street table; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Discount to look-through value: ${n1(VAL.DMED)}% median since Jun-2021, ${n1(VAL.DMED_R)}% since Mar-2024, ${n1(DNOW.disc)}% now`, unit: 'Discount to look-through value (%), quarter-ends', x: [...DH.map(r => r.d), X.ASOF], series: [{ name: 'Discount', values: [...DH.map(r => Math.round(r.disc * 10) / 10), Math.round(DNOW.disc * 10) / 10], fmt: 'pct' }], labels: 'last', min: 0, max: 50, lines: [{ v: Math.round(VAL.DMED * 10) / 10, text: `Median since Jun-21: ${n1(VAL.DMED)}%` }, { v: Math.round(VAL.DMED_R * 10) / 10, text: `Since Mar-24: ${n1(VAL.DMED_R)}%`, color: '#cf8f1f' }], source: 'Screener.in prices; AR FY22-FY26; GAM (method in Valuation)' },
      { type: 'column', title: 'VSF and chemicals EBITDA: cyclical, Q1FY27 near the top', unit: 'EBITDA (₹ crore)', x: [...SA.map(a => a.fy), ...F.years], series: [{ name: 'Cellulosic fibres', values: [...SA.map(a => a.vsfEbitda), ...X.segE('vsf')].map(Math.round), fmt: 'num' }, { name: 'Chemicals', values: [...SA.map(a => a.chemEbitda), ...X.segE('chem')].map(Math.round), fmt: 'num' }], labels: 'none', source: 'AR FY22, FY24, FY26 segment notes; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'New businesses: revenue ₹12,800 cr (FY26) → ₹30,250 cr (FY29E)', unit: 'Revenue (₹ crore)', x: ['FY26', ...F.years], series: [{ name: 'Paints', values: [SA[SA.length - 1].paintsRev, ...X.NB.paints], fmt: 'num' }, { name: 'B2B', values: [SA[SA.length - 1].b2bRev, ...X.NB.b2b], fmt: 'num' }], labels: 'none', source: 'GAM split of FY26 (company reported paints/B2B only from Q1FY27); GAM estimates' },
      { type: 'column', title: 'New-business EBITDA: −₹1,512 cr (FY26) to break-even in FY29E', unit: 'EBITDA incl. corporate costs (₹ crore)', x: ['FY26', 'Q1FY26', 'Q4FY26', 'Q1FY27', ...F.years], series: [{ name: 'EBITDA', values: [SA[SA.length - 1].nbEbitda, QS[0].nbEbitda, QS[3].nbEbitda, Q1.nbEbitda, ...X.segE('nb')].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Residual of standalone operating profit (Screener) less segment EBITDA; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly standalone operating profit: Q1FY27 best since FY23', unit: '₹ crore (Screener basis)', x: QS.map(q => q.q), series: [{ name: 'Operating profit', values: QS.map(q => q.saEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone)' },
      { type: 'hbar', title: 'Value per share at different discounts to look-through value', unit: '₹ per share', x: ['0%', '20%', `${Math.round(DNOW.disc)}% (30-Sep-2026 level)`, `${HD.base}% (our base)`, `${Math.round(VAL.DMED)}% (median since 2021)`, '40%'], series: [{ name: '₹/share', values: [X.atHold(0), X.atHold(0.2), X.atHold(DNOW.disc / 100), V.tp, X.atHold(VAL.DMED / 100), X.atHold(0.4)], fmt: 'inr' }], labels: 'all', highlight: `${HD.base}% (our base)`, lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.fibre, P3.newbiz, P3.holdings, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
