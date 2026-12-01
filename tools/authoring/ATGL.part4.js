// Adani Total Gas report, part 4: Q1FY27 and momentum, earnings quality, ownership, governance, forecasts.
const X = require('./ATGL.ctx');
const { C, D, F, A, AS, n0, n1, pc, pc1, b, ttmOI, liquid26, netDebt26, OIB, bld, price } = X;
const Q = C.q1fy27, QS = Q.screener;
const yoy = (a, p) => pc1((a / p - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: volume +13%, EBITDA −8%, profit −14%: growth without earnings',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Gas volume (MMSCM)', n0(Q.volumePrev), n0(Q.volume), yoy(Q.volume, Q.volumePrev)],
      ['  CNG', n0(Q.cngPrev), n0(Q.cng), yoy(Q.cng, Q.cngPrev)],
      ['  PNG', n0(Q.pngPrev), n0(Q.png), yoy(Q.png, Q.pngPrev)],
      ['Revenue, consolidated, net of excise (₹ cr)', n0(QS.salesPrev), n0(QS.sales), yoy(QS.sales, QS.salesPrev)],
      ['Gas cost, standalone (₹ cr)', n0(Q.gasCostSaPrev), n0(Q.gasCostSa), yoy(Q.gasCostSa, Q.gasCostSaPrev)],
      ['Gross margin, standalone (₹ cr)', n0(Q.grossMarginSaPrev), n0(Q.grossMarginSa), yoy(Q.grossMarginSa, Q.grossMarginSaPrev)],
      ['Gross margin per scm (₹)', n1(Q.grossMarginSaPrev * 10 / Q.volumePrev), n1(Q.grossMarginSa * 10 / Q.volume), yoy(Q.grossMarginSa / Q.volume, Q.grossMarginSaPrev / Q.volumePrev)],
      ['EBITDA, consolidated excl. other income (₹ cr)', n0(QS.ebitdaPrev), n0(QS.ebitda), yoy(QS.ebitda, QS.ebitdaPrev)],
      ['EBITDA per scm (₹)', n1(QS.ebitdaPrev * 10 / Q.volumePrev), n1(QS.ebitda * 10 / Q.volume), yoy(QS.ebitda / Q.volume, QS.ebitdaPrev / Q.volumePrev)],
      { hl: true, cells: ['**Net profit, consolidated (₹ cr)**', `**${n0(QS.patPrev)}**`, `**${n0(QS.pat)}**`, `**${yoy(QS.pat, QS.patPrev)}**`] },
      ['EPS (₹)', '1.50', n1(QS.eps), ''],
    ], source: 'Q1FY27 media release (21-Jul-2026, standalone gas cost and gross margin); Screener.in (consolidated)' } },
    { bullets: [
      '**Gas cost rose 39%, revenue 27%.** Brent above $100 during the West Asia crisis lifted Brent-linked LNG and new-well gas prices; the rupee weakened; the Government gas pool that had covered CNG and homes since March was withdrawn; ~15% of supply was bought spot.',
      '**Volume held up.** CNG +18%; 38,243 homes, 392 commercial and 56 industrial customers added (commercial ~3x and industrial ~2x a year earlier); 415 inch-km of steel pipe laid.',
      '**Below the line:** depreciation +20% to ₹67 cr and interest +39% to ₹39 cr as new networks are commissioned; other income ₹23 cr.',
      '**Management (22-Jul-2026):** margins should return "to the last level or better" once the crisis ends and US/Qatar LNG arrives; mid-term contracts to replace spot; volume growth to continue at a similar rate; the industry is asking for the pool to be restored.',
    ] },
    { exhibit: { type: 'table', title: 'What management has said (Apr-Sep 2026)', head: ['When', 'Topic', 'What was said'], wide: [2], rows: [
      ['28-Apr-2026 (Q4 call)', 'FY27 guidance', 'Revenue growth like FY26 (~18%); EBITDA ~₹1,500 cr (company definition, incl. other income)'],
      ['28-Apr-2026', 'Pricing', '"Consumer first": costs not fully passed on; prices "calibrated"'],
      ['28-Apr-2026', 'Returns', 'Some new GAs earn 8-10% today, rising to 12-15% as pipes fill'],
      ['22-Jul-2026 (Q1 call)', 'Sourcing', 'Domestic APM+NWG ~40%, long-term contracts 48%, spot ~15% after curtailment; gas cost up ~₹5/scm y/y'],
      ['22-Jul-2026', 'Capex', '"Slightly higher budget compared to last year"'],
      ['3-Sep-2026', 'CFO', 'Preyash Jhaveri confirmed as CFO (interim since 22-Dec-2025)'],
    ], source: 'Q4FY26 and Q1FY27 call transcripts; Angel One 3-Sep-2026' } },
    { callout: `**Why it matters:** the April guidance (~₹1,500 cr) implied EBITDA growth of ~22%; Q1 was down. Hitting it needs ~₹400 cr a quarter for the rest of FY27 against ₹${Q.ebitdaConsolCompany} cr in Q1. We forecast FY27E EBITDA of ₹{{F.ebitda.0|num}} cr excluding other income (≈₹${n0(F.ebitda[0] + F.otherIncome[0])} cr on the company's definition), i.e. a miss of ~${Math.round((1 - (F.ebitda[0] + F.otherIncome[0]) / 1500) * 100)}%. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean P&L, but an off-balance-sheet-style JV guarantee and related-party exposure',
  blocks: [
    { bullets: [
      `**Cash conversion is good.** Cash from operations was ${Math.round(A.cfoToPat[b])}% of net profit in FY26 (₹${n0(A.cfo[b])} cr); receivables are ~26 days; customer deposits and capex creditors fund part of working capital.`,
      `**The IOAGPL CCD backstop is a real liability.** ATGL guaranteed repayment of ₹689 cr of its JV's CCD principal in four tranches (FY27-30), booked as a ₹580 cr "deemed investment" with a matching liability outside borrowings. It does not hit profit, but it is cash ATGL will pay for a 50% stake in a JV that earned ATGL ₹22 cr in FY26. We count it as debt (ATGL.patch.js).`,
      `**Other income is small and recurring:** ₹60 cr in FY26 (₹38 cr interest and other, ₹22 cr JV share) and ₹${n0(ttmOI)} cr in the year to Jun-26. We build ₹${OIB.interest[0]} cr interest on ~₹${n0(liquid26)} cr of cash and liquid funds + JV share ₹${OIB.jv.join('/')} cr + ₹${OIB.other[0]} cr other = ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr.`,
      '**Capitalisation:** CWIP is large (₹2,001 cr against ₹5,449 cr of gross block at Mar-26) because pipelines in new GAs take years to commission; under its accounting policy ATGL capitalises borrowing costs on such assets until they are ready (AR FY26, policy k), which keeps interest out of the P&L while networks are being built.',
      '**Related parties:** the Adani group and TotalEnergies are both promoters; the AR FY26 discloses transactions with group companies (services, rent, corporate guarantees) and the IOAGPL guarantee. Nothing in our sources shows them to be material to profit, but they need watching.',
    ] },
    { callout: '**Accounting flag: AMBER.** Unqualified audit; the P&L is simple (gas bought and sold). The flags are the JV guarantee outside reported debt, the large capitalised CWIP, the AR FY26 note on the US case against a director, and thin disclosure (no investor presentation with per-scm margins in FY26-27; an interim CFO for nine months).' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `TotalEnergies Holdings SAS owns ${OH.named[0][1]}% and the S. B. Adani Family Trust ${OH.named[1][1]}% (Jun-2026): promoters ${OH.categories.promoters}%. Foreign portfolio investors own ${OH.categories.fii}% (including Envestcom Holding, an Abu Dhabi vehicle, at ${OH.named[3][1]}%), insurers ${OH.categories.insurers}% (LIC ${OH.named[2][1]}%), mutual funds only ${OH.categories.mutualFunds}%, and ~5.97 lakh individuals the rest. No pledges are disclosed.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.named.map(([h, p]) => [h, p + '%']), source: OH.src } },
  { callout: '**Our read:** with 75% held by the two promoters and ~19% by a handful of institutions (LIC, Envestcom, FPIs), the true free float is small, which helps explain the extreme valuation and the violent price swings (₹3,919 to ₹483 in three years). Indian mutual funds hold almost nothing (0.2%), a sign that domestic professional investors do not buy the valuation. TotalEnergies paused new funding of Adani group companies in Nov-2024; we found no statement reversing that by 30-Sep-2026.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: the US case is closed and SEBI cleared the group, but trust is not fully rebuilt',
  blocks: [
    { p: `Management (Sep-2026): ${C.management.map(m => `${m.name}, ${m.role}`).join('; ')}. The board includes nominees of both promoters and independent directors (Gauri Trivedi re-appointed for a second term from Aug-2025).` },
    { exhibit: { type: 'table', title: 'The governance timeline: allegations, cases and their status on 30-Sep-2026', head: ['Date', 'Event', 'Status / impact'], wide: [1, 2], rows: C.governanceEvents, source: C.governanceSrc } },
    { verdicts: [
      ['Hindenburg allegations (2023)', 'Closed', 'Supreme Court (3-Jan-2024) kept the probe with SEBI; SEBI\'s final orders of 18-Sep-2025 found no violation on the related-party and manipulation allegations', 'Regulatory overhang removed, though the stock never regained its pre-report level.'],
      ['US indictment and SEC case (2024)', 'Closed', 'Criminal charges dismissed with prejudice and SEC consent judgments ($18 mn, no admission) approved, Aug-2026; ATGL never named', 'Legal risk gone; the judge\'s criticism of how the case was dropped keeps it in the news.'],
      ['Co-promoter stance', 'Watch', 'TotalEnergies paused new funding of Adani group companies (25-Nov-2024); no reversal found by 30-Sep-2026', 'The partner that brings gas know-how has kept its distance.'],
      ['Management continuity', 'Watch', 'New CEO (May-2026); interim CFO for nine months until Sep-2026', 'A new team owns the FY27 guidance.'],
      ['Capital allocation', 'Moderate', 'Low payout (~4%); capex-led; JV guarantee for IOAGPL', 'Cash stays in the business; returns must come from growth.'],
      ['Disclosure', 'Weak', 'Short calls; sourcing mix stated inconsistently; no per-scm margin disclosure; no sell-side coverage', 'Hard to verify the margin story from outside.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; company announcements; press as cited' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}; FY27 below management\'s guidance',
  blocks: [
    { p: `Revenue comes from the volume build (MMSCM +${AS.build.volumeGrowth.join('% / +')}%; realisation ${AS.build.realisationGrowth.map(pc).join(' / ')}), EBITDA from EBITDA per scm (₹${AS.build.ebitdaPerScm.join(' / ₹')}), capex of ₹1,100-1,150 cr a year, depreciation at 4.8% of gross block, interest ₹${AS.interest.join(' / ₹')} cr and other income built line by line. Tax 25.7%; payout 4%. Net debt (our basis, with the CCD backstop) was ~₹${n0(netDebt26)} cr at Mar-26; the engine's net treasury also counts ₹790 cr of JV equity. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (incl. JV share)', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs management guidance and the street (standing on 30-Sep-2026)', head: ['', 'FY26A', 'GAM FY27E', 'Management FY27', 'Street FY27E/FY28E'], rows: [
      ['Volume growth', '+14%', `+${AS.build.volumeGrowth[0]}%`, '"Similar" to FY26', 'No current published estimates'],
      ['Revenue growth (net)', '+18%', '{{F.salesGrowth.0|chg}}', '~18%', '–'],
      ['EBITDA incl. other income (₹ cr)', '1,255', n0(F.ebitda[0] + F.otherIncome[0]), '~1,500', '–'],
      { hl: true, cells: ['**EPS (₹)**', '**5.96**', '**{{F.eps.0|n1}}**', '–', '–'] },
    ], source: 'Q4FY26 call (28-Apr-2026); Screener.in; GAM Research. We found no broker estimates for ATGL dated by 30-Sep-2026 (see gaps).' } },
    { callout: `EPS falls ~5% in FY27E (margin squeeze, higher depreciation and interest) and then grows ~${Math.round((Math.sqrt(F.eps[2] / F.eps[0]) - 1) * 100)}% a year to FY29E as EBITDA per scm recovers: FY29E EPS of ₹{{F.eps.2|n1}} is ~${Math.round((F.eps[2] / 5.96 - 1) * 100)}% above FY26. At the ₹${n0(price)} share price that is still ~${Math.round(price / F.eps[2])}x FY29E EPS.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
