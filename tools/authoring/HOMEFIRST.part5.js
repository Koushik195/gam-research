// Home First Finance report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street,
// street view and critiques.
const X = require('./HOMEFIRST.ctx');
const { C, D, F, n0, n1, n2, pc, price, ST, CONS, SE, tpHi, tpLo, bvSep28 } = X;
const OW = D.ownership, GV = C.governance;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 foreign investors held ${OW.fii}% and domestic institutions ${OW.dii}% (BSE pattern); the promoter group (True North Fund V LLP and Aether (Mauritius), a GIC affiliate) held ${OW.promoter}%, down from 12.35% in Dec-2025; we have no filing on how the stake was reduced. Retail and other public holders owned ${OW.public}% through ${n0(OW.shareholders)} shareholders. The company's own list of large holders (17-Jul-2026, including advisory mandates) is led by Fidelity, HDFC Mutual Fund, Capital Group and Norway's sovereign fund; IFC, the World Bank's private-sector arm, holds 3.4% after anchoring the QIP.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Largest named shareholders (company list, 17-Jul-2026)', head: ['Holder', '% of shares'], rows: OW.holders.map(([h, v]) => [h, `${v.toFixed(1)}%`]), source: 'Q1FY27 presentation p7 (holdings through various schemes and advisory mandates)' } },
    { callout: '**So what:** HomeFirst is effectively an institutionally owned, professionally managed company. The remaining promoter-group stake (7%) is a small overhang compared with the free float; there is no controlling shareholder to support the company in a crisis, but also none whose interests differ from minorities.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a strong independent board and a founder-CEO; the CFO change and no anchor shareholder are the watch points',
  blocks: [
    { p: `HomeFirst is run by its founder, MD & CEO Manoj Viswanathan (previously Asian Paints, Citibank and CitiFinancial Consumer Finance India). The board is chaired by Deepak Satwalekar (former MD of HDFC Ltd and MD & CEO of HDFC Life); five of its seven directors are independent after the True North nominee left on 24-Jun-2026. The statutory auditor is B S R & Co. LLP, with a joint auditor proposed as assets crossed ₹15,000 cr. In FY26 the company reported 12 loan accounts of ₹2.71 cr as fraud to the NHB (directors' report, as worded). Disclosure is good: stage-wise provisions, a 10-year table, an ROE tree, a liquidity plan and state-wise mix every quarter.` },
    { verdicts: [
      ['Ownership and control', 'Moderate', 'No controlling promoter; private-equity promoter group down to 7%', 'No parent to inject capital in stress; no conflicted parent either'],
      ['Management execution', 'Strong', 'AUM 4x and ROA from 2.5% to 3.9% since FY21; credit cost within guidance', 'Delivery is not the risk'],
      ['Key-person change', 'Moderate', 'CFO of eight years stepped down 31-Aug-2026; successor not named by 30-Sep', 'Watch continuity of funding and reporting'],
      ['Board independence', 'Strong', 'Independent chairman (ex-HDFC) and five of seven directors independent', 'Above the norm for Indian lenders'],
      ['Related parties', 'Strong', 'No material related-party transactions with promoters (FY26)', 'Clean'],
      ['Capital allocation', 'Moderate', 'QIP at ~3.5x book (good price) but raised well ahead of need; dividend ~10% of profit', 'Excess capital dilutes ROE for several years'],
      ['ESOPs', 'Moderate', 'Options in force 3.6% of capital (Jun-26), up from 3.0% (Mar-26)', 'Dilution of ~1.5% in FY26 (13.9 lakh shares allotted on exercise)'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Q1FY27 presentation p7-8; Annual Report FY26; Q1 call; CareEdge' },
    { callout: '**Governance flag: AMBER.** The board and disclosure are strong; we stop short of GREEN because of the CFO change during a growth push, the lack of an anchor shareholder, and a capital raise that came ahead of need.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS +19-24% a year, ROE back to ~15.6% by FY29E; close to the street',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts', x: 'fin.labels', from: 'FY25', to: 'FY29E', rowsRef: [
      { name: 'AUM (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Net total income ÷ avg AUM (%)', ref: 'fin.ntiPct', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg AUM)', ref: 'fin.creditCost', fmt: 'n2' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. Dividend payout 10%.' } },
    { p: `FY27E profit of ₹{{F.pat.0|num}} cr (+{{F.patGrowth.0|pct}}) needs ~₹${n0((F.pat[0] - 160) / 3)} cr a quarter for the rest of the year against ₹160 cr in Q1, ${pc(((F.pat[0] - 160) / 3 / 160 - 1) * 100)} above Q1, as AUM keeps growing ~5-6% a quarter. From FY28E profit grows a little slower than AUM because leverage rises (more interest cost per rupee of loans) while yields drift down.` },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Street', 'Source of street figure'], wide: [3], rows: [
      cmpRow('FY27E EPS (₹)', '{{F.eps.0|n2}}', `${SE.arihant.eps.FY27E}-${SE.pl.eps.FY27E}`, 'Arihant ₹63, Emkay ₹65.1, Prabhudas Lilladher ₹65.8'),
      cmpRow('FY28E EPS (₹)', '{{F.eps.1|n2}}', `${SE.emkay.eps.FY28E}-${SE.arihant.eps.FY28E}`, 'Emkay ₹75.7, Prabhudas Lilladher ₹77.3, Arihant ₹87'),
      cmpRow('FY29E EPS (₹)', '{{F.eps.2|n2}}', `${SE.emkay.eps.FY29E}-${SE.arihant.eps.FY29E}`, 'Emkay ₹92.3, Arihant ₹100'),
      cmpRow('FY28E BVPS (₹)', '{{F.bvps.1|n1}}', `${SE.emkay.bvps.FY28E}-${SE.pl.bvps.FY28E}`, 'Emkay ₹546, Prabhudas Lilladher ₹557.5'),
      cmpRow('FY28E ROE (%)', '{{F.roe.1|pct}}', '14.8-16.5%', 'Emkay 14.8%, Prabhudas Lilladher 14.9%, Arihant 16.5%'),
      cmpRow('FY27E PAT (₹ cr)', '{{F.pat.0|num}}', `${n0(SE.pl.pat.FY27E)}`, 'Prabhudas Lilladher'),
    ], source: 'Prabhudas Lilladher, Emkay and Arihant Q1FY27 notes (29-Jul-2026). No consensus EPS was available to us (gap).' } },
    { callout: '**Where we differ:** hardly at all on FY27-28E: our EPS is within 1-2% of Emkay and Prabhudas Lilladher and our FY28E book within 1% of Emkay\'s. Arihant is the outlier (FY28E EPS ₹87, ROE 16.5%). The disagreement with the street is about the multiple, not the numbers.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: positive, targets ₹${n0(tpLo)}-${n0(tpHi)}, all at ~2.4-2.6x book`,
  blocks: [
    { p: `After Q1FY27 (28-29 Jul 2026) the five brokers whose notes we could read had targets from ₹${n0(tpLo)} (Prabhudas Lilladher) to ₹${n0(tpHi)} (ICICI Securities); the median was ₹${n0(CONS.medianTp)}, ${pc((CONS.medianTp / price - 1) * 100)} above the 30-Sep price. Four say Buy, one Accumulate. The stock was ₹${n0(CONS.cmpAtNotes)} when they wrote and fell to ₹${n0(price)} by 30-Sep. Those that disclose a method use 2.6x FY28E book (Emkay, Prabhudas Lilladher) or 2.17x FY29E adjusted book (Arihant); applied to our Sep-28E book, Emkay's target is ${n2(X.emkayAtOurBook)}x and Prabhudas Lilladher's ${n2(X.plAtOurBook)}x.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: D.critiques.map(c => [c.arg, c.who, {
      'Post-QIP ROE of ~14% caps re-rating until leverage rebuilds': 'Agree; this is the core of our case.',
      'Opex to assets stays elevated (~2.8%) as branches are added': 'Partly: we model 2.62% → 2.50% of AUM, in line with guidance.',
      'Rising ticket sizes pull HomeFirst toward bank-competitive borrowers (BT-out risk, spread squeeze)': 'Agree as a slow-moving risk; Q1 BT-out (4.5%) says not yet.',
      'Gujarat concentration (29% of AUM)': 'Falling every year; not a reason to avoid the stock.',
      'CFO exit after eight years': 'A watch point, not a thesis change.',
    }[c.arg] || '–']), source: 'Broker notes (28-29 Jul 2026); CareEdge (1-Sep-2026); Q1 call; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
