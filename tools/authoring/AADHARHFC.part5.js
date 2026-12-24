// Aadhar Housing Finance report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street,
// street view and critiques.
const X = require('./AADHARHFC.ctx');
const { C, D, F, n0, n1, pc, price, ST, CONS, SE, tpHi, tpLo, AXDI_PCT, shortDate } = X;
const OW = D.ownership, GV = C.governance;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 Blackstone\'s BCP Asia II Holdco VII held ${OW.promoter}% (76.5% at listing under the previous Blackstone vehicle). AXDI LDII SPV 1 (Abu Dhabi) held ~${n1(AXDI_PCT)}% within the public category. Domestic institutions held ${OW.dii}% (up from 8.4% a year earlier) and foreign investors ${OW.fii}%. ${(OW.shareholders / 1e5).toFixed(1)} lakh shareholders remained, down from 2.4 lakh after the IPO.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Largest named shareholders, 30-Jun-2026', head: ['Holder', '% of shares'], rows: OW.holders.map(([h, v]) => [h, `${v.toFixed(2)}%`]), source: 'BSE shareholding pattern (Screener); post-offer advertisement (Feb-2026); GAM calculation for AXDI. Other holders above 1% not obtained.' } },
    { callout: '**So what:** two holders own ~75% of the company. The free float in practice (~25%) is held by domestic funds, foreign funds and retail. Liquidity is modest (~₹31 cr a day), so any block from either large holder would move the price.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: professional managers, a PE owner on the board, a clean record',
  blocks: [
    { p: `${C.management} ${GV.board.replace(/^8 directors at Jun-26: /, 'The board has eight directors: ')} The FY26 audit report is unqualified and no regulator penalised the company in FY26 (₹5 lakh in FY25). Disclosure is good: quarterly stage-wise ECL, branch and state data, a maturity profile and explicit annual guidance that management has met for two years.` },
    { verdicts: [
      ['Promoter', 'Strong', 'Blackstone funds since 2019; moved control to younger funds in Feb-2026 through an open offer at ₹469.97, paid in cash.', 'Deep pockets; a financial owner that will sell at some point.'],
      ['Management execution', 'Strong', 'AUM, profit and disbursement guidance met in FY26 (CEO, May-2026); GNPA ~1.1% at each March.', 'Delivery is not the risk.'],
      ['Related-party dealings', 'Strong', 'No materially significant related-party transactions and none under s.188 (FY26 annual report); the BRSR shows related parties at 6.43% of FY26 purchases (nil in FY25; counterparty not identified by us) and 0.02% of loans; nominee directors unpaid.', 'Simple structure; the purchases line is worth a question.'],
      ['Minority-shareholder alignment', 'Moderate', 'PE owner and a 10% financial investor control exit timing; no dividend; capital retained beyond need.', 'Returns to minorities depend on the owners\' exit and capital decisions.'],
      ['Board independence', 'Moderate', 'Three of eight directors independent, including the chairman (ex-RBI/NHB); three Blackstone nominees.', 'Meets the rules; a larger independent bloc would be better.'],
      ['Pay', 'Moderate', `MD & CEO pay ${GV.pay.match(/47\.2x/)[0]} the median employee (+12% in FY26) vs +1.16% for the median employee.`, 'High ratio, typical of PE-run lenders.'],
      ['Regulatory record', 'Strong', 'No RBI/NHB penalty in FY26; ₹14.79 lakh provident-fund penalty (BRSR); no SEBI/exchange strictures in three years.', 'Clean.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY2025-26 (directors\' report, remuneration annexure, note 60.25, BRSR); Q1FY27 presentation p16-17; SEBI open-offer documents' },
    { callout: '**Governance flag: GREEN.** Professional management, a clean audit and regulatory record and no related-party leakage. The one structural issue is that minority shareholders ride on a private-equity owner\'s timetable; the 2026 transfer showed it will follow the takeover rules and pay the public the regulated price.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS +18-19% a year and ROE ~16%, in line with the street',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'AUM (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Net total income ÷ avg AUM (%)', ref: 'fin.ntiPct', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg AUM)', ref: 'fin.creditCost', fmt: 'n2' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. No dividend assumed (none paid since listing).' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Street', 'Source of street figure'], wide: [3], rows: [
      cmpRow('FY27E PAT (₹ cr)', '{{F.pat.0|num}}', `${n0(SE.icicidirect.pat.FY27E)}-${n0(SE.emkay.pat.FY27E)}`, 'ICICI Direct ₹1,290 cr, Emkay ₹1,302 cr'),
      cmpRow('FY28E PAT (₹ cr)', '{{F.pat.1|num}}', `${n0(SE.icicidirect.pat.FY28E)}-${n0(SE.emkay.pat.FY28E)}`, 'ICICI Direct ₹1,534 cr, Emkay ₹1,573 cr'),
      cmpRow('FY27E EPS (₹)', '{{F.eps.0|n2}}', `${SE.icicidirect.eps.FY27E}-${SE.bernstein.eps.FY27E}`, 'ICICI Direct ₹29.5, Emkay ₹29.9, Bernstein ₹30 (Apr-2026)'),
      cmpRow('FY28E EPS (₹)', '{{F.eps.1|n2}}', `${SE.icicidirect.eps.FY28E}-${SE.emkay.eps.FY28E}`, 'ICICI Direct ₹35.1, Emkay ₹36.1'),
      cmpRow('FY28E BVPS (₹)', '{{F.bvps.1|n1}}', `${SE.icicidirect.bvps.FY28E}-${SE.emkay.bvps.FY28E}`, 'ICICI Direct ₹237.0, Emkay ₹239.1'),
      cmpRow('FY28E ROE (%)', '{{F.roe.1|pct}}', `${SE.icicidirect.roe.FY28E}-${SE.emkay.roe.FY28E}%`, 'ICICI Direct 16.0%, Emkay 16.3%'),
      cmpRow('AUM growth FY27E', '{{F.aumGrowth.0|pct}}', '~20%', 'Emkay 20%; ICICI Direct ~20% CAGR'),
    ], source: 'Emkay (1-Aug-2026), ICICI Direct (2-Aug-2026), Bernstein via BusinessToday (9-Apr-2026). No consensus table was available to us (gap).' } },
    { callout: '**Where we differ:** hardly at all on earnings (within ~2% of both brokers on FY27-28E profit and book). Our growth is a point lower in FY27 after the soft Q1, our credit cost a little higher. The disagreement with the street is about the multiple, not the numbers: see the valuation chapter.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: six positive views, targets ₹${n0(tpLo)}-${n0(tpHi)}, all on ~2.5x forward book`,
  blocks: [
    { p: `Six brokers had current targets on 30-Sep-2026, from ₹${tpLo} to ₹${tpHi}: median ₹${CONS.medianTp}, average ₹${CONS.avgTp}, ${pc((CONS.medianTp / price - 1) * 100)} above the 30-Sep price. Five are Buys; Bernstein is positive (rating not stated in the summary we saw). Those that disclose a method use P/B: Emkay and ICICI Direct 2.5x FY28E book after Q1FY27, ICICI Securities ~3x Mar-27E book. Systematix initiated with a Buy on 31-Aug-2026, arguing that affordable HFCs trade at or below their −1 standard-deviation valuations. The street has not cut targets as the stock fell: most targets were set in May-Aug when the price was ₹488-517.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: D.critiques.map(c => [c.arg, c.who, c.view]), source: 'Broker notes and Q1FY27 call; GAM Research' } },
    { p: `**Why we are below every broker.** Our earnings are the street\'s; our multiple is lower. Brokers apply ~2.5x to FY28E book, which is roughly Aadhar\'s own median since listing. We apply the same median after adjusting for the housing-finance sector\'s de-rating over the same window (${pc(X.setPbW)}), on Sep-28E book. Without the sector adjustment our method gives ~₹${n0(X.SENS.find(s => /no sector/.test(s.k)).tp)}, in line with the street.` },
  ],
};

module.exports = { ownership, governance, forecasts, street, shortDate };
