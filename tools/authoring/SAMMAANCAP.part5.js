// Sammaan Capital report, part 5: ownership (Jun-2026), management and governance (allegations marked as such),
// our forecasts vs the company's projections (no dated broker estimates), street view and critiques.
const X = require('./SAMMAANCAP.ctx');
const { C, D, F, A, fin, n0, n1, n2, pc, price, Q1, PJ, tpMed, ST, b } = X;
const OW = D.ownership, GV = C.governance, MG = C.management;
const sh = C.shares;
const dil = (sh.jun26FullyPaid + sh.warrantsTrancheI + sh.warrantsTrancheII);
const avenirDil = (33.0000111 + sh.warrantsTrancheI + sh.warrantsTrancheII) / dil * 100;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 Avenir Investment RSC, an Abu Dhabi company of International Holding Company (IHC), held ${OW.promoter}% as the sole promoter; foreign investors held ${OW.fii}%, domestic institutions ${OW.dii}% and the public ${OW.public}% across ~${n1(OW.shareholders / 1e5)} lakh shareholders (employee trusts ${OW.ewt}%). A year earlier there was no promoter at all: the founders (Sameer Gehlaut and his entities) were reclassified as public shareholders in Feb-2023, and the public held ${OW.jun25.public}%. The open offer at ₹139 (17-30 Apr-2026, for up to 26%) drew only 41,110 shares because the stock traded at ₹144-156 during the tender period, above the offer price.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Share count: what IHC owns now and after its warrants', head: ['', 'Shares (crore)', 'Avenir\'s stake'], rows: [
      ['Fully paid shares, Jun-2026 (incl. 33.0 cr issued to Avenir on 31-Mar-2026)', n2(sh.jun26FullyPaid), `${OW.promoter}%`],
      ['+ Tranche I warrants (₹139; within 26 weeks of the offer closing)', n2(sh.warrantsTrancheI), ''],
      ['+ Tranche II warrants (₹139; within 18 months of allotment)', n2(sh.warrantsTrancheII), ''],
      { hl: true, cells: ['**Fully diluted (excl. ESOPs and partly paid)**', `**${n2(dil)}**`, `**~${n1(avenirDil)}%**`] },
    ], source: 'Open offer public announcement (2-Oct-2025); Annual Report FY26; BSE shareholding pattern Jun-2026. The company\'s deck says ~43.5% after warrants; CRISIL and the press ~41%; the gap is the base (expanded voting capital vs our share count).' } },
  ],
});

const status = t => GV.find(g => g.topic.startsWith(t));
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a new owner and board, the same management, and an investigation that is still open',
  blocks: [
    { p: `${MG.md.split(' (')[0]} is MD & CEO (the vice-chairman post was abolished on 3-Sep-2025); Mukesh Garg is CFO. The chairman, S. S. Mundra (a former RBI deputy governor), completed his term on 17-Aug-2026 and Dinabandhu Mohapatra (former MD & CEO of Bank of India) is interim chairman. IHC has two directors (its group CFO Alwyn Crasta and H.E. Dalia Khorshid) and the right, under the share subscription agreement, to appoint a majority of the board. The company says it will appoint a Big-5 statutory auditor from Sep-2027.` },
    { p: `**The open legal matters are allegations, not findings.** A public-interest petition by the Citizens Whistle Blower Forum about alleged irregularities under the former promoters was dismissed by the Delhi High Court (2-Feb-2024); the appeal is pending in the Supreme Court. Hearing it, the court has pressed the investigating agencies: "CBI acting unusually friendly in Sammaan Capital fraud case" (Bar & Bench headline, 19-Nov-2025); "What has CBI done from January to July?" (LawBeat, 28-Jul-2026). On 18-Aug-2026 it directed the CBI to probe the allegations of "round-tripping of funds, siphoning of money and violation of the Companies Act" notwithstanding a Delhi Police report (LiveLaw). These are **alleged** acts of the erstwhile promoters and management; no court has found them proven. Separately, a SEBI matter over extra interest paid to bond holders awaits a settlement order.` },
    { verdicts: [
      ['Owner and sponsor', 'Improving', 'IHC committed ~₹8,850 cr; ~28% now, ~41-44% after warrants; can name a majority of the board.', 'A large, patient owner; no record in Indian lending.'],
      ['Management continuity', 'Mixed', 'The team that built and ran the wholesale book also ran the clean-up; it remains in charge.', 'Knows the book; also wrote the projections we discount.'],
      ['Legal overhang', 'Weak', status('Supreme Court order').status, 'Unproven, but the CBI probe can reach the company\'s past transactions and its reputation.'],
      ['Regulator\'s view of the old book', 'Weak', status('RBI inspection').status + '.', 'Established; the company now says the book is fully provided.'],
      ['Audit', 'Moderate', 'Unmodified FY26 opinion with two emphases of matter (exceptional loss; ₹1,850 cr overlay); Big-5 auditor promised from Sep-2027.', 'Clean, but heavy on judgement.'],
      ['Shareholders', 'Weak', 'No dividend for FY25-FY26; rights issue at ₹150 (2024) and IHC issue at ₹139 (2026), both below book.', 'Minorities have been diluted below book twice in two years.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY26; open offer documents; Q1FY27 earnings update; Bar & Bench, LawBeat, LiveLaw (court reports)' },
    { callout: '**Our view: AMBER.** The new owner and board are a real improvement, and the clean-up was done in the open. Against that, the management team is unchanged, the Supreme Court-monitored investigation of the former promoters is active, and the RBI found the old capital ratio overstated. We would move to GREEN after a Big-5 audit, a board majority that did not oversee the old book, and closure of the court matters.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the company', kicker: 'Forecasts', title: 'Our forecasts: back to profit, but ROE stays near 4-5% because margins rebuild slowly',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'AUM (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg AUM)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Recoveries / other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: `Company, Screener.in; GAM estimates. FY26 other income includes the ₹6,499 cr exceptional loss. EPS on year-end shares (FY26 ₹${n2(A.eps[b])} vs ₹−91.50 reported on weighted shares); ${n1(F.sharesOut[0])} cr / ${n1(F.sharesOut[1])} cr shares in FY27E / FY28E after the warrants.` } },
    { p: `**No broker estimates to compare.** We found no dated broker EPS or profit forecast standing on 30-Sep-2026 (Ventura's note is login-gated). The only forecast in the market is the company's own: PAT ₹${n0(PJ.pat[0])} / ${n0(PJ.pat[1])} / ${n0(PJ.pat[2])} cr for FY27-29, against our ₹{{F.pat.0|num}} / {{F.pat.1|num}} / {{F.pat.2|num}} cr. Our FY27E is close to Q1 annualised (₹${n0(Q1.pat * 4)} cr) because we assume recoveries keep coming; our FY28E is lower than FY27E because recoveries halve before the new book earns enough to replace them.` },
    { callout: `**Where we differ from the company:** by FY29 the company expects ₹${n0(PJ.pat[2])} cr of profit and 16.9% ROE; we have ₹{{F.pat.2|num}} cr and {{F.roe.2|pct}}. Most of the gap is margin (we keep the cost of funds a year behind its path and yield lower as 30% of loans are sold down); then AUM (we are ${pc((F.aum[2] / PJ.aum[2] - 1) * 100)} on FY29 AUM); then opex and credit cost on a book that triples.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one dated target (₹${n0(tpMed)}), and it is ${pc((tpMed / price - 1) * 100)} away from the price`,
  blocks: [
    { p: `Coverage is thin after seven years out of favour. The only rated target dated before 30-Sep-2026 that we could find is **Ventura Securities, Buy, ₹${ST[0].tp}** (2-Sep-2026, "A Turnaround Story Taking Shape"); its method and estimates are behind a login. Prabhudas Lilladher published a not-rated management-meet note ("A Reset to Rebuild", 29-May-2026). Arihant Capital relayed the guidance to Business Today (21-May-2026). With one target the "street median" is ₹${n0(tpMed)}, which is ~2.3x Jun-2026 book and would need something close to the company's own projections.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ...D.critiques.map(([a, w], i) => [a, w, [
        'Agree: we model NIM excl. fees of ~3% by FY29E, not 7%+.',
        'Agree: in our forecast after-tax recoveries are ~2x FY27E profit and ~1.2x FY28E: core lending loses money until FY29E. We value them at a low multiple of book because they do not recur.',
        'Agree: we mark all such items as alleged; they keep the multiple low until resolved.',
        'Agree: Q1FY27 interest income ₹1,078 cr vs finance cost ₹1,335 cr.',
        'Partly agree: IHC is a strong owner, but a lending franchise has to be built by people who have done it; the board change is under way.',
      ][i]]),
    ], source: 'Q1FY27 call; Whalesbook; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
