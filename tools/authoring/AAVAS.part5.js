// Aavas Financiers report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./AAVAS.ctx');
const { C, D, F, n0, n1, n2, pc, price, ST, CONS, tpHi, tpLo, bvSep28, streetPb, offer, GV, shortDate } = X;
const OW = D.ownership, NHB = GV.nhbAudit;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 CVC (through Aquilo House) held ${OW.pattern.promoter}%. Foreign investors held ${OW.pattern.fii}% (35.9% in Jun-2024: many tendered into the 2025 open offer) and domestic institutions ${OW.pattern.dii}% (10.8% in Mar-2025), led by ICICI Prudential, HDFC, Axis Max Life, UTI and Sundaram. Retail and others held ${OW.pattern.public}% through ${n1(OW.pattern.shareholders / 1e5)} lakh shareholders; management and employees ~1%. CVC is below the 75% public-float ceiling, so unlike Bajaj Housing there is no forced sell-down; the opposite question applies: as a private-equity owner, CVC will want an exit in time, by a sale of its stake (which could trigger another open offer) or in the market.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Largest named shareholders, 30-Jun-2026', head: ['Holder', '% of shares'], rows: OW.named.map(([h, v]) => [h, `${v.toFixed(2)}%`]), source: 'Q1FY27 presentation p14' } },
    { callout: `**So what:** the register has changed from foreign-led to domestic-led since the open offer, and the controlling owner is a financial investor with a finite holding period. CVC paid ₹1,635 for its first block and ₹${n2(offer)} in the offer; at ₹${n0(price)} it is ~30% under water on the offer shares, which aligns it with minorities on value creation, but also means a future exit could come at whatever price a buyer will pay.` },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: AMBER. Good disclosure and clean audits, but a disrupted team and an open regulatory file',
  blocks: [
    { p: `Aavas is run by Manu Singh (MD & CEO since 21-Apr-2026, RBI-approved by September; 25+ years in lending), with an interim CFO (Ghanshyam Gupta) and interim CRO (Punit Agarwal) and Ripudaman Bandral (formerly Chief Credit Officer) as Chief Business Officer. ${GV.board}. Disclosure is good: stage-wise provisions, 1+ DPD, an Ind AS-to-IGAAP bridge and a monthly-style fact sheet. ${GV.auditors}.` },
    { verdicts: [
      ['Promoter', 'Moderate', 'CVC (48.88%) since 2025, a global private-equity firm; nominee directors on the board; new ESOP/PSOP retention plans.', 'A financial owner with an exit horizon; aligned on value, not on permanence.'],
      ['Management continuity', 'Weak', 'MD & CEO, CBO, CFO and CRO all left between 20-Apr and end-June 2026; CFO and CRO still interim on 30-Sep.', 'Execution risk while the new team settles.'],
      ['Regulatory standing', 'Moderate', NHB.wording + '; ₹1.09 cr penal charges and ~₹12.24 cr refinance to repay (Sep-2026); company refuted media claims (Jun-2026).', 'Small money; findings not public; ratings on watch.'],
      ['Related-party dealings', 'Strong', 'Annual report: "no material significant related party transactions" with promoters, directors or KMP that may conflict with the company\'s interest; all at arm\'s length.', 'No parent buying its loans or cross-charging costs (unlike group-owned HFCs).'],
      ['Board independence', 'Moderate', 'Three independent directors on a board of nine; chair and CEO roles separate.', 'Minimum for a listed lender; nominee-heavy.'],
      ['Accounting and audit', 'Strong', 'Unmodified FY26 opinion from joint auditors; assignment gains disclosed in the Ind AS bridge.', 'See earnings quality.'],
      ['Capital allocation', 'Moderate', 'No dividend ever; CRAR 44.7%, so surplus capital sits idle.', 'Safe, but keeps ROE at ~14%.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: AMBER)', source: 'Annual Report FY2025-26; CareEdge (Jul and Sep 2026); ICRA (Jun-2026); company calls' },
    { callout: '**Our view:** AMBER. Nothing in the record we have seen shows wrongdoing by the company; the NHB penalty is small and was disclosed. But a near-complete change of the top team within three months, under a new owner and during a regulator\'s audit, is a real governance risk until the new team is complete and the ratings come off watch.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS +15-17% a year, ROE ~14%, book value +15% a year',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'AUM (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Net total income ÷ avg AUM (%)', ref: 'fin.ntiPct', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg AUM)', ref: 'fin.creditCost', fmt: 'n2' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. No dividend assumed (none ever paid).' } },
    { p: `FY27E profit of ₹{{F.pat.0|num}} cr (+{{F.patGrowth.0|pct}}) needs ~₹${n0((F.pat[0] - 171.3) / 3)} cr a quarter for the rest of the year against ₹171 cr in Q1: Q2-Q4 are normally stronger (Q4 carries the big assignment gains). After FY27 profit grows with AUM less the yield drift: +{{F.patGrowth.1|pct}} and +{{F.patGrowth.2|pct}}. Book value per share grows ~15% a year because nothing is paid out.` },
    { p: '**Street estimates:** we could not open the broker notes standing on 30-Sep-2026 (Motilal Oswal, ICICI Securities, IDBI Capital, Prabhudas Lilladher), so we cannot compare EPS and book forecasts line by line (a data gap). What we can compare is the valuation: their targets (₹' + n0(tpLo) + '-' + n0(tpHi) + ') equal ' + n2(streetPb(tpLo)) + '-' + n2(streetPb(tpHi)) + 'x our Sep-28E book of ₹' + n0(bvSep28) + '.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buys, two Holds, targets ₹${n0(tpLo)}-${n0(tpHi)}; nobody anchors on the deal price`,
  blocks: [
    { p: `Four brokers had notes standing on 30-Sep-2026: ${ST.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)} (${shortDate(s.date)})`).join('; ')}. The median target is ₹${n0(CONS.median)} (${pc((CONS.median / price - 1) * 100)} vs the 30-Sep price). The trend is down: the same brokers' targets were ₹2,070-2,340 in Apr-2025, just after the open offer; Motilal Oswal cut from ₹1,650 to ₹1,435 on 12-Sep-2026, after the management exits. ${D.street.dealAnchor}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['Loan volumes were flat in FY26 despite more branches and staff; home-loan files barely grew in two years', 'Ambit Capital (Q4FY26 and Q1FY27 calls)', 'Agree; Q1FY27 is the first sign of change, and one quarter is not enough.'],
      ['Book yield is converging to the lower disbursement yield; spreads will compress', 'ICICI Securities (Q4FY26 call)', 'Agree; we model yield ÷ AUM down ~45bp by FY29E.'],
      ['Opex rose again in FY26 after three years of decline', 'JPMorgan (Q4FY26 call)', 'Agree; ESOP costs and new branches; we give management two-thirds of its opex target.'],
      ['Leadership churn and the NHB audit: "stability and sustenance of business growth will be a key monitorable"', 'CareEdge (Sep-2026)', 'Agree; it is why we underwrite the post-watch value, not the rule\'s.'],
    ], source: 'Q4FY26 and Q1FY27 call transcripts; CareEdge; Trendlyne broker list; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
