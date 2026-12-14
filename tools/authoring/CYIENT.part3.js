// CYIENT report, part 3: moat, guidance record, earnings quality, ownership, governance. Forecasts in part3b.
const X = require('./CYIENT.ctx');
const { n0, n1, pc1, rup, C, D, FY26, FY25, DET, Q1, A, b, CAP } = X;
const ex = FY26.exceptionalPreTax;

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: deep, long client relationships in regulated engineering; little pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'What protects Cyient, and what does not', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: [
      ['Certified engineering in regulated industries (aerospace, rail, medical)', 'Medium-high', 'Multi-decade relationships; one client was 15% of FY26 revenue; approved-supplier status is slow for rivals to win'],
      ['Domain know-how in networks, utilities, mining', 'Medium', 'Celfinet, Grit, Citec bought for it; but those units shrank in FY26'],
      ['Scale and cost', 'Low-medium', 'DET US$658 mn vs LTTS ~US$1.3 bn; DET EBITDA ~16-17% vs 15-21% for the listed ER&D peers (Q1FY27)'],
      ['Design-to-build (DET + DLM + chips)', 'Unproven', '80% of DLM customers are common; few disclosed cross-sell wins'],
      ['Pricing power', 'Low', 'Project-based, competitive bids; AI tools may cut billable hours in drafting and documentation work'],
    ], source: 'AR FY26; company presentations; Investor Day (25-Aug-2026); GAM Research' } },
    { callout: '**Our view:** Cyient\'s moat is client intimacy in slow-moving, regulated engineering, which makes revenue sticky but not fast-growing. AI is a two-sided risk: management sells AI-led engineering, but a large share of DET work (drafting, network design, documentation) is exactly what AI tools automate.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Guidance', title: 'Guidance record: two cuts and a withdrawn margin guide in FY25, no guidance in FY26, and a margin target already pushed back in FY27',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said and what happened', head: ['When', 'What was said', 'Outcome'], wide: [1, 2], rows: C.guidanceHistory.map(g => [g.when, g.what, g.outcome]).map(r => r.map(rup)), source: 'Company calls and presentations; Business Today (26-Jul-2024, 24-Jan-2025), Business Standard (25-Apr-2025); Investor Day notes (PL, Emkay, 26-Aug-2026)' } },
    { callout: '**Why it matters:** every number we take from management we haircut. We model DET EBIT of ~14% in FY29E against the 15%+ aim, semiconductor EBITDA breakeven (not profit) in FY28E, and TAO growth of ~8-12% a year against ~20% at signing.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: one-offs every year, ₹${n0(FY26.patNormalised - FY26.patAttributable)} cr of them in FY26; cash conversion is good`,
  blocks: [
    { exhibit: { type: 'table', title: 'From reported to normalised profit (₹ crore)', head: ['Item', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Reported profit attributable to shareholders', n0(FY25.patAttributable), n0(FY26.patAttributable), n1(Q1.patReported)],
      ['Failed-acquisition legal and due-diligence costs (exceptional)', '–', n1(-ex.failedAcquisitionCosts), '–'],
      ['Labour Codes gratuity true-up (exceptional)', '–', n1(-ex.labourCodes), '–'],
      ['US antitrust settlement insurance recovery (exceptional)', '–', n1(-ex.antitrustInsurance), '–'],
      ['Tooling goodwill impairment (in operating costs)', '–', n1(FY26.impairmentTooling), '–'],
      ['M&A costs in operating costs (Kinetic, TAO)', '–', '8.0', '14.0'],
      ['Tax and minority effect, other', '6.0', 'see note', '−4.0'],
      { hl: true, cells: ['**Normalised profit (company)**', `**${n0(FY25.patAttributable + 6)}**`, `**${n1(FY26.patNormalised)}**`, `**${n1(Q1.patNormAfterMi)}**`] },
      ['Normalised EPS (₹, company)', n1(FY25.epsNormalised), n1(FY26.epsNormalised), n1(Q1.epsNorm)],
    ], source: 'AR FY26 note 29A; Q4FY26 and Q1FY27 decks. FY26 pre-tax one-offs ₹149 cr less the ₹20.7 cr insurance gain = ₹128 cr; ₹106.4 cr after tax and minorities.' } },
    { p: `Other income has been volatile: ₹${n0(FY26.otherIncome.total)} cr in FY26 included ₹${n0(FY26.otherIncome.fxGain)} cr of FX gains (the rupee fell) partly offset by ₹${n0(-FY26.otherIncome.fwdContractLoss)} cr of forward-contract losses; Q1FY27 other income was just ₹${Q1.otherIncome} cr. Free cash flow is strong: group FCF ₹${n0(FY26.fcf)} cr in FY26 (150% of profit including minorities), DET ₹${n0(DET.fy26.fcf)} cr; DSO ${FY26.dsoDays} days. Auditors flagged goodwill and unlisted-investment valuations as key audit matters.` },
    { callout: '**Our view:** the one-offs are real costs of running an acquisitive company (deal fees, failed deals, write-downs), so we do not treat them as rare. Our forecasts carry Q1FY27\'s ₹14 cr of deal costs; we base the history multiple on EPS before one-offs (as the company and brokers do) and show reported EPS as a sensitivity.' },
  ],
};

const ownership = base => ({ ...base, blocks: [...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholders (% of shares)', head: ['Holder', 'Mar-26', 'Jun-26', 'After the Jul-2026 buyback'], rows: [
    ['Promoter group (Bodanapu family: Vineyard Point Software 12.61%, Infocad 6.34%, family members)', n1(D.ownership.mar26.promoters), n1(D.ownership.jun26.promoters), `${n1(D.ownership.postBuybackPromoters)} (did not tender)`],
    ['Mutual funds', n1(D.ownership.mar26.mutualFunds), 'n.c.', '–'], ['Foreign portfolio investors', n1(D.ownership.mar26.fpis), n1(D.ownership.jun26.fiis), '–'],
    ['Insurance companies (LIC 3.1%)', n1(D.ownership.mar26.insurance), 'in DIIs', '–'], ['Domestic institutions (total)', '–', n1(D.ownership.jun26.diis), '–'],
    ['Employee trust (treasury shares)', n1(D.ownership.mar26.employeeTrust), '–', '–'],
  ], source: 'AR FY26 shareholding distribution; BSE shareholding pattern via Screener.in (Jun-2026). n.c. = not compiled.' } },
  { callout: `**What it means:** the founder family has held ~22-23.5% for a decade with no pledges or sales; mutual funds own a third (DSP, HDFC Flexi Cap, Nippon, ICICI Prudential, Kotak). The buyback raised the family to ~${n1(D.ownership.postBuybackPromoters)}% without them buying. A low promoter stake means the board, not a controlling owner, has to discipline capital allocation, which is why the 2026 deal spree matters.` },
] });

const governance = {
  id: 'governance', nav: 'Governance', kicker: 'Governance', title: 'Governance: a founder-family-run company with a strong board; two independent directors left in FY26',
  blocks: [
    { exhibit: { type: 'table', title: 'People and checks', head: ['Item', 'Detail'], wide: [1], rows: [
      ['Chair', C.profile.chair], ['Founder', C.profile.founder], ['Executive Vice Chairman & MD', `${C.profile.evcMd}; also non-executive chairman of Cyient DLM`],
      ['CEO / CFO', `${C.profile.ceo}; ${C.profile.cfo}`],
      ['Independent director exits', C.governance.independentDirectorExits.join('; ')],
      ['Pay', 'EVC & MD 161x and CEO 134x the median employee (FY26); EVC & MD pay cut 7.5% in FY26'],
      ['Related listed company', C.governance.relatedListed],
      ['Audit focus', C.governance.auditFocus],
      ['Failed deal', 'FY26: ₹71 cr written off on an acquisition that did not proceed (not named)'],
    ].map(r => r.map(rup)), source: 'AR FY26 (board report, corporate governance report, notes 4 and 29A)' } },
    { callout: '**Our view:** no red flags in related-party dealings beyond the DLM relationship, which is disclosed. The yellow flags are capital allocation (a failed deal, three acquisitions that shrank, a debt-funded 2026 spree alongside a buyback) and the exit of the audit-committee chair in Oct-2025, on health grounds.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./CYIENT.part3b') };
