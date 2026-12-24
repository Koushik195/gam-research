// Tata Capital report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street
// view and critiques.
const X = require('./TATACAP.ctx');
const { C, D, F, M, n0, n1, n2, pc, price, ST, CONS, SE, tpHi, tpLo } = X;
const GV = C.governance, ML = SE.mosl;
const SH = M.shareholding?.quarterly || M.shareholding || {};
const shJun = (() => { const p = SH.periods || [], i = p.indexOf('Jun 2026'); return i >= 0 ? Object.fromEntries(Object.entries(SH.rows).map(([k, v]) => [k, v[i]])) : null; })();
const sh = shJun || { Promoters: 85.41, FIIs: 5.17, DIIs: 3.57, Public: 5.19, Others: 0.65, 'No. of Shareholders': 1211911 };

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 the promoter group (Tata Sons and other Tata companies, including TMF Holdings, which received 18.4 cr shares for Tata Motors Finance) held ${sh.Promoters}%, unchanged since listing. Foreign investors held ${sh.FIIs}%, domestic institutions ${sh.DIIs}%, and ${n0(sh['No. of Shareholders'])} retail and other holders ${n2(sh.Public + sh.Others)}%, down from ${n0(1404334)} shareholders in Dec-2025 as IPO applicants sold.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholding, 30-Jun-2026', head: ['Holder', '% of shares', 'Comment'], rows: [
      ['Promoter group (Tata Sons and group companies)', `${sh.Promoters}%`, 'Must fall to 75% within the regulatory timeline for minimum public shareholding'],
      ['Foreign portfolio investors', `${sh.FIIs}%`, 'Low for a AAA lender of this size'],
      ['Domestic institutions', `${sh.DIIs}%`, 'Mutual funds, insurers'],
      ['Retail and others', `${n2(sh.Public + sh.Others)}%`, `${n0(sh['No. of Shareholders'])} shareholders`],
    ], source: 'BSE shareholding pattern via Screener.in (Jun-2026)' } },
    { callout: '**So what:** the free float is under 15%, so the promoter group will have to sell or dilute ~10% of the company to reach the 25% minimum public shareholding. That is a known future supply of stock (an offer for sale or a fresh issue), a common overhang for recent large listings; the timing had not been announced by 30-Sep-2026.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a Tata board, a clean audit, two small SEBI settlements',
  blocks: [
    { p: `Tata Capital is run by ${GV.md} (MD & CEO) and ${GV.cfo} (CFO); the chairman is ${GV.chairman}. The board has four independent directors (Sujit Varma, Nagaraj Ijari, Punita Kumar Sinha, Viswanathan Ramanathan) and Tata nominees. The joint statutory auditors are ${GV.auditors}; the FY26 opinion was unmodified. The annual report records SEBI settlement orders on applications the company and erstwhile TMFL filed themselves before the IPO, over "instances of deemed public offer" of unlisted preference shares and debentures in breach of the Companies Act and SEBI rules; the settlement amounts were ₹14.40 lakh and ₹32.00 lakh, and the company says there is no material financial implication. It states that no penalties or strictures were imposed by the RBI or other regulators.` },
    { verdicts: [
      ['Promoter and group', 'Strong', 'Tata Sons-led; AAA funding and brand; long record of supporting group financial companies with equity (rights issues FY23-FY26).', 'Underpins the funding cost.'],
      ['Management execution', 'Moderate', 'Growth and asset quality delivered; TMFL clean-up on plan; margin and ROE still below target.', 'Credible on growth and risk; ROE target unproven.'],
      ['Related parties', 'Moderate', 'TMFL merger with a Tata Motors company; lending to group dealers and vendors; shareholder approval taken for material related-party transactions.', 'Normal for a group lender; watch pricing of group business.'],
      ['Minority-shareholder alignment', 'Moderate', 'Promoter 85.4%; listing was forced by the RBI, not chosen.', 'Minorities are passengers; the group\'s reputation is the protection.'],
      ['Board and audit', 'Strong', 'Independent directors on the board, joint auditors, unmodified opinion.', 'Bank-standard governance.'],
      ['Pay', 'Moderate', `MD pay ${GV.mdPayRatio}x the median employee; median employee pay ${GV.medianPayChangePct}% in FY26.`, 'Normal for a large private lender.'],
      ['Regulatory record', 'Moderate', 'Two SEBI settlement orders (₹14.40 lakh, ₹32.00 lakh) on self-reported pre-IPO lapses; no RBI penalties stated for FY26.', 'Minor and self-reported.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY2025-26 (corporate information, Annexure C, corporate governance and secretarial audit reports)' },
    { callout: '**Our view: GREEN.** Governance is what one expects of a Tata financial company. The questions are about alignment rather than conduct: an 85% owner decides capital raises, dividends (5% payout) and the timing of the sell-down to 75%.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS +34% in FY27, then ~24%; about 5-11% below Motilal Oswal',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'AUM (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM on average AUM (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg AUM)', ref: 'fin.creditCost', fmt: 'n2' }, { name: 'Net profit, attributable (₹ cr)', ref: 'fin.patAttrib', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. Payout 5%; minority 3% of profit; no new equity.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Motilal Oswal (28-Jul-2026)', 'Difference'], rows: [
      ['FY27E EPS (₹)', '{{F.eps.0|n2}}', n2(ML.eps.FY27E), pc((F.eps[0] / ML.eps.FY27E - 1) * 100)],
      ['FY28E EPS (₹)', '{{F.eps.1|n2}}', n2(ML.eps.FY28E), pc((F.eps[1] / ML.eps.FY28E - 1) * 100)],
      ['FY27E PAT (₹ cr)', '{{F.patAttrib.0|num}}', n0(ML.pat.FY27E), pc((F.patAttrib[0] / ML.pat.FY27E - 1) * 100)],
      ['FY28E BVPS (₹)', '{{F.bvps.1|n1}}', n0(ML.bvps.FY28E), pc((F.bvps[1] / ML.bvps.FY28E - 1) * 100)],
      ['FY28E ROE (%)', '{{F.roe.1|pct}}', `${ML.roe.FY28E}%`, ''],
      ['AUM growth FY27E / FY28E', '{{F.aumGrowth.0|pct}} / {{F.aumGrowth.1|pct}}', `${ML.aumGrowth.FY27E}% / ${ML.aumGrowth.FY28E}%`, ''],
      ['Credit cost FY27E / FY28E', '{{F.creditCost.0|n2}}% / {{F.creditCost.1|n2}}%', '1.0% / 1.0% (on loans)', ''],
      ['Cost-to-income FY28E', '{{F.costToIncome.1|pct}}', `${ML.costToIncome.FY28E}%`, ''],
    ], source: 'Motilal Oswal 1QFY27 update (28-Jul-2026). Other brokers\' estimates were not available to us (gap); Systematix (Apr-2026) models AUM +23% and EPS +37% a year FY26-28E.' } },
    { callout: '**Where we differ:** growth and credit cost are close to the street. The gap is margin and costs: Motilal Oswal has NIM rising to ~5.4% on loans and cost-to-income falling to ~33% by FY28E (management\'s path); we keep NIM roughly flat on AUM and cost-to-income at ~35%. That is worth ~10% of FY28E EPS but only ~2-3% of book value, so it matters less for a P/B target than for the case that ROE reaches 17-18%.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: mostly Buy, targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(CONS.medianTp)}`,
  blocks: [
    { p: `On 30-Sep-2026 we count ${CONS.count} broker targets from ₹${tpLo} (Motilal Oswal, Neutral) to ₹${tpHi} (Citi, 28-Sep-2026); the median is ₹${n0(CONS.medianTp)}, ${pc((CONS.medianTp / price - 1) * 100)} above the 30-Sep price of ₹${n0(price)}, which had fallen ~3% intraday on 28-Sep alone and ~14% from the 52-week high. Four say Buy, two Hold or Neutral, Citi's rating is not stated in the report we saw. Several targets are older (IIFL Nov-2025, Nomura Mar-2026, Systematix Apr-2026); Emkay's Sep-2026 target (₹360) had lapsed and is left out. Brokers that disclose a method all use P/B: 2.6-2.8x FY28E book.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['NIM expansion is critical for ROA; valuation already reflects the growth', 'Motilal Oswal (Neutral)', 'Agree. We do not model the full NIM expansion; the price implies a ~18% long-run ROE.'],
      ['The valuation leaves limited room for execution misses', 'Nuvama (Hold)', 'Agree; the stock trades at ~3x trailing book for a 13-14% ROE.'],
      ['Regulatory overhangs (IRDAI insurance-commission caps, RBI revolving credit) are unquantified', 'Citi', 'Real; fee income is ~1.2% of AUM and we trim it slightly. The insurance share of fees is not disclosed (gap).'],
      ['A Bajaj Finance in the making: the valuation gap can narrow', 'Systematix (Buy), JM Financial (Buy)', 'Possible only if ROE converges; today Bajaj Finance earns ~18% on a far higher margin.'],
      ['The promoter must sell down to 75%', 'Our observation', 'A known supply overhang of ~10% of the company.'],
    ], source: 'Broker notes and press reports (Nov-2025 to Sep-2026); Screener.in; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
