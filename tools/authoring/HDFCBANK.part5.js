// HDFC Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./HDFCBANK.ctx');
const { C, D, F, n0, n1, n2, ST, tpMed, tpLo, tpHi } = X;
const OW = D.ownership, GV = C.governance, MG = C.management;
const g = s => GV.find(x => x.item.startsWith(s));
const by = n => ST.find(s => s.broker === n);

const ownership = base => ({
  ...base,
  blocks: [
    { p: `HDFC Bank has had no promoter since HDFC Ltd merged into it on 1-Jul-2023 (HDFC Ltd ceased to exist). In Jun-2026 foreign investors held ${OW.fii}% and domestic institutions ${OW.dii}%; the rest (${OW.public}%) was held by ${n0(OW.shareholders)} individuals and others (${OW.src}).` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a Chairman\'s resignation, a review that cleared the bank, and a CEO reappointment still pending',
  blocks: [
    { p: `Sashidhar Jagdishan is MD & CEO and Kaizad Bharucha Deputy MD (Q1FY27 call). On 18-Mar-2026 the part-time Chairman, Atanu Chakraborty, resigned, and the bank's own annual report says the statement in his resignation letter "led to questions about governance standards at the Bank" (AR FY26 p.14). Keki Mistry served as interim Chairman with RBI approval; Rajiv Kumar was welcomed as the new Chairman on the Q1FY27 call (18-Jul-2026). On 26-Jun-2026 the bank shared the findings of external law firms: in essence, that the statement and its implications "were not substantiated by the record reviewed and witness interviews" (AR FY26 p.14). The CEO told analysts in April that "the Government of India, the Reserve Bank of India and SEBI came out with statements in favor of the bank" (Q4FY26 call). The CEO's own reappointment was "work in progress" with the nomination committee and Board at the Q1FY27 call.` },
    { p: `Two regulatory items are on the record. The Dubai Financial Services Authority (DFSA) barred the bank's DIFC branch from "soliciting or conducting any business with new clients" (Decision Notice shared 26-Sep-2025; it does not apply to non-DIFC customers), after complaints over products sold to clients there; in a related matter the CEO summarised a 23-Mar-2026 NCDRC order as finding the complainants "not retail in nature" (Q4FY26 call). The RBI levied a ₹91 lakh penalty by letter of 28-Nov-2025 (AR FY26, directors' report). Neither is large for a bank earning ~₹75,000 cr a year; the DIFC matter is a conduct question, not a solvency one.` },
    { verdicts: [
      ['Ownership structure', 'Strong', `No promoter since the merger; FII ${OW.fii}%, DII ${OW.dii}%.`, 'No controlling-holder risk.'],
      ['Management quality', 'Moderate', 'Delivered the merger integration with asset quality intact; ROE has stepped down from 16-17% to ~14%, and the CEO\'s reappointment is pending.', 'The decision on the CEO removes an overhang either way.'],
      ['Board', 'Weak', 'Chairman resigned citing concerns (18-Mar-2026); interim Chairman, then a new Chairman by Jul-2026.', 'External review found the concerns "not substantiated"; the board is rebuilding credibility.'],
      ['Disclosure', 'Strong', 'Quarterly deck with NIM, CASA, LDR, NPA by segment, floating and contingent provisions; the review findings were published.', 'Among the best in Indian banking.'],
      ['Regulatory record', 'Moderate', `DFSA ban on new DIFC clients (Sep-2025); RBI penalty ₹91 lakh (Nov-2025).`, 'Small in money; a conduct issue in one overseas branch.'],
      ['Capital allocation', 'Strong', 'No equity raise since the merger; HDB Financial stake sold down in the IPO at ₹740 (₹9,128 cr gain); payout raised to 32% in FY26.', 'Capital is being returned, not diluted.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: `${g('Chairman').src}; ${g('DFSA').src}; ${g('RBI penalty').src}; Q4FY26 and Q1FY27 calls; GAM Research` },
    { callout: '**Our view (AMBER):** we see no evidence of wrongdoing at the bank: the external review did not substantiate the former Chairman\'s concerns and the regulators spoke in the bank\'s favour. We stay at AMBER, not GREEN, until the CEO reappointment is settled and the new Chairman has been in place for a full year, and because the DIFC branch matter is open. Our valuation carries no governance discount beyond the large-bank de-rating.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const MO = by('Motilal Oswal'), PL = by('Prabhudas Lilladher'), ID = by('ICICI Direct');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit +7% in FY27E after the one-off gain, then ~13-14% a year; ROE ~14%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (standalone bank)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' }, { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Profit after tax (₹ cr)', ref: 'fin.patAttrib', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in (standalone); GAM estimates. Per-share figures adjusted for the 1:1 bonus of Aug-2025. FY26 other income includes the ₹9,128 cr gain on the HDB Financial IPO.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (standing on 30-Sep-2026)', head: ['Metric', 'GAM (standalone)', 'Street', 'Source'], wide: [3], rows: [
      cmpRow('FY27E EPS (₹)', '{{F.eps.0|n2}}', '53.0-54.3', `Motilal Oswal ₹53.0; Prabhudas Lilladher ₹54.3 (both 19-Jul-2026)`),
      cmpRow('FY28E EPS (₹)', '{{F.eps.1|n2}}', '62.4-62.6', 'Motilal Oswal ₹62.4; Prabhudas Lilladher ₹62.6'),
      cmpRow('FY27E profit (₹ cr)', '{{F.patAttrib.0|num}}', n0(82609), 'ICICI Direct (19-Jul-2026)'),
      cmpRow('FY28E profit (₹ cr)', '{{F.patAttrib.1|num}}', n0(92649), 'ICICI Direct'),
      cmpRow('FY28E ROE (%)', '{{F.roe.1|pct}}', '14.7', 'Motilal Oswal (RoA 1.84%)'),
    ], source: 'Broker notes as cited; no consensus standing on 30-Sep-2026 was available to us (gap).' } },
    { callout: '**Where we differ:** we are 2-4% below the street for FY27E and ~6% below for FY28E. Two choices drive it: we let the cost of funds fall only 10bp in FY28E (Prabhudas Lilladher has NIM rising to 3.4% in FY28E as the >7% borrowings are replaced by deposits), and we lift credit cost to 48-50bp, above the ~40bp of Q1FY27, ahead of the ECL switch. Our target rests on book, not earnings, so the gap moves it little.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three Buys after Q1FY27; targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `All three dated notes we found (all 19-Jul-2026, after Q1FY27) rate HDFC Bank Buy and value it as a sum of the parts. Motilal Oswal (₹${n0(MO.tp)}) uses ${MO.multiple} ${MO.on} plus ₹${MO.subsPerShare} of subsidiaries after a ${MO.holdingDiscount}% discount; Prabhudas Lilladher (₹${n0(PL.tp)}) trimmed its multiple to ${PL.multiple} from 2.2x on a soft quarter (target from ₹1,100), with a ${PL.holdingDiscount}% discount; ICICI Direct (₹${n0(ID.tp)}) uses ${ID.multiple} and cut its target from ₹1,050. The common thread: loan growth recovering to ~13-14%, NIM near its bottom, and the Chairman's appointment easing the governance overhang, with the CEO's reappointment the next monitorable.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['Retail share of loans fell from 53% to 49% YoY, so loan yields fall faster than funding costs', 'Prabhudas Lilladher', 'Agree: we keep NII ÷ advances near 4.5% rather than rebuilding it.'],
      ['Slower funding-cost normalisation could keep margins under pressure', 'ICICI Direct', 'Agree: it is our main difference from the street on FY28E.'],
      ['Leadership transition: the CEO reappointment remains a key monitorable', 'ICICI Direct', 'Agree: it keeps our governance flag at AMBER.'],
      ['ROE has stepped down from 16-17% to ~14% and may not recover', 'GAM', 'The stock prices that already: ~1.9x book; our core multiple assumes no recovery beyond ~14%.'],
    ], source: 'Broker notes, 19-Jul-2026; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
