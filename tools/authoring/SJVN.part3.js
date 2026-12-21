// SJVN report, part 3: moat, guidance record, earnings quality (one-offs, provisional revenue, auditor's emphasis), and
// ownership and governance.
const X = require('./SJVN.ctx');
const { n0, n1, n2, ONEOFF, REP, ADJ, SH, C, CX, CAP, PROF, OWN, DIV, proj, EPS26ADJ } = X;
const yrs = [2021, 2022, 2023, 2024, 2025, 2026], fy = y => `FY${String(y).slice(2)}`;
const tot = y => Object.values(ONEOFF[y] || {}).reduce((s, x) => s + x, 0);
const LU = proj('Luhri'), DH = proj('Dhaulasidh'), AR = proj('Arun-3');

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'The moat is the regulator and the state, not the company: cost-plus tariffs and government backing protect returns on what is built, but not on what is late or bid',
  blocks: [
    { exhibit: { type: 'table', title: 'What protects SJVN, and what does not', head: ['Source', 'Strength', 'Why'], wide: [2], rows: [
      ['CERC cost-plus tariffs (hydro, Buxar)', 'Strong', '15.5% post-tax on regulated equity if the plant is available; costs and fuel passed through; 25-35 year assets'],
      ['Nathpa Jhakri\'s cost', 'Strong', '₹2.54 a unit from a largely depreciated plant: discoms will always take it'],
      ['Government ownership (GoI 55%, GoHP 26.85%)', 'Strong', 'AAA rating, cheap debt, projects allotted by government (Nepal, Bihar), payment security for central PSUs'],
      ['Hydro sites', 'Medium', 'Sites are allotted, not won; but Himachal can renegotiate or take them back (Luhri-I, Sunni Dam, Dhaulasidh)'],
      ['Solar', 'None', 'Won in auctions at ₹2.5-2.7 a unit; anyone can bid; SGEL has lost money and written plants down'],
      ['Execution', 'Weak', `Luhri-I and Dhaulasidh both at ~${n1(LU.anticipated / LU.approved)}x approved cost; Arun-3 ${n1(AR.anticipated / AR.approved)}x and ~6 years late; Buxar ~2.5 years late`],
    ], source: 'GAM Research; AR FY26; CERC Tariff Regulations 2024' } },
    { callout: '**In one line:** SJVN cannot lose money on a running Sutlej plant, but it has shown it can lose a lot of time and money building new ones, and the regulator does not always allow overruns. The moat protects the old book, not the new capital.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Management record', title: 'Guidance record: targets are ambitious and dates slip; capex arrives at ~85% of plan',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said vs what happened', head: ['Promise', 'When made', 'Outcome by 30-Sep-2026', 'Verdict'], wide: [2], rows: [
      ['25,000 MW by 2030, 50,000 MW by 2040', '2021-22', `${n0(CAP.Sep26)} MW; target "under review" (May-2026)`, 'Missed'],
      ['Buxar Units 1 and 2', 'Approved Mar-2019 (first plan 2023)', 'Nov-2025 and 12-Sep-2026; cost ₹10,439 → ₹13,757 cr', 'Late, over budget'],
      ['Buxar Unit-2 COD "end-May 2026"', 'May-2026 (Q4FY26 call)', '12-Sep-2026', 'Late by 3.5 months'],
      ['FY26 capex ₹7,500 cr', 'FY26', `₹${n0(CX.FY26)} cr (84%)`, 'Partly met'],
      ['Arun-3 (900 MW)', 'Approved 2015 (first plan 2022-23)', `Dec-2028; cost ₹${n0(AR.approved)} → ₹${n0(AR.anticipated)} cr`, 'Late, over budget'],
      ['Dhaulasidh (69.5 MW)', 'Approved Oct-2020 (54 months)', `Mar-2027; cost ₹${n0(DH.approved)} → ₹${n0(DH.anticipated)} cr`, 'Late, over budget'],
      ['Luhri-I (210 MW)', 'Approved Nov-2020 (62 months)', `May-2030; cost ₹${n0(LU.approved)} → ₹${n0(LU.anticipated)} cr; work stopped May-2024 to Feb-2026`, 'Late, over budget'],
      ['SGEL IPO', 'FY25 target', 'On DIPAM\'s FY27 list; no draft prospectus', 'Not done'],
      ['Buxar to make a profit in FY27', 'May-2026', 'Q1FY27: output +15% QoQ; Unit-2 running from Sep', 'Open'],
      [`FY27: ${n0(CAP.additionsFY27guided)} MW added, ~₹${n0(CX.FY27guided)} cr capex`, 'May-2026', 'Buxar Unit-2 done; solar and Dhaulasidh due Dec-2026 to Mar-2027', 'Open'],
    ], source: 'AR FY24-FY26, FY26 investor presentation, Q4FY26 call, DIPAM (via press, Apr-2026)' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: reported profit swings with true-ups, impairments and exchange losses; FY26 EPS was ₹${n2(REP[2026])} reported, ~₹${n2(EPS26ADJ)} before one-offs`,
  blocks: [
    { exhibit: { type: 'table', title: 'One-offs we take out for the P/E history (₹ crore after tax at 25.17%, attributable)', head: ['', ...yrs.map(fy)], rows: [
      ['Exceptional items (Screener, after tax)', ...yrs.map(y => n0((ONEOFF[y] || {}).exceptional || 0))],
      ['Earlier-year tariff true-ups (sales and beneficiary interest)', ...yrs.map(y => n0(((ONEOFF[y] || {}).priorSales || 0) + ((ONEOFF[y] || {}).beneficiaryInterest || 0)))],
      ['Impairments (Naitwar Mori, wind, solar)', ...yrs.map(y => n0((ONEOFF[y] || {}).impairment || 0))],
      ['Luhri Stage-II provision', ...yrs.map(y => n0((ONEOFF[y] || {}).luhri2 || 0))],
      { hl: true, cells: ['**Total one-offs**', ...yrs.map(y => `**${n0(tot(y))}**`)] },
      ['EPS reported (₹)', ...yrs.map(y => n2(REP[y]))],
      { hl: true, cells: ['**EPS before one-offs (₹)**', ...yrs.map(y => `**${n2(ADJ[y])}**`)] },
    ], source: `AR FY26 notes 2.35, 2.40, 2.41 (consolidated); Screener.in exceptional items (FY21-FY25); GAM Research (SJVN.mult.js). ${SH.toFixed(2)} crore shares. Exchange losses on foreign loans (₹341 cr in FY26, ₹103 cr in FY25) are left in: they recur.` } },
    { p: '**Other things to watch in the accounts.** (1) **Provisional revenue:** NJHPS bills at the Mar-2024 tariff until CERC rules on 2024-29, and Buxar books revenue on "management estimates" pending its order; either can bring a true-up, up or down. (2) **Regulatory deferral account:** ₹704 cr of standalone debit balances (pay revision, exchange differences, arbitration interest) to be recovered through future tariffs; the net movement (−₹53 cr after tax in FY26) sits below tax. (3) **Exchange losses** on foreign-currency loans are in finance cost (₹341 cr in FY26). (4) **Tax:** FY26\'s 42% group rate reflects the end of tax holidays, MAT credit and loss-making subsidiaries with no tax credit; SJVN moves to the 25.17% regime from FY27. (5) **Auditor\'s emphasis of matter** (AR FY26): Devsari (₹251 cr, on hold since 2021), Etalin (₹737 cr, held for sale to NHPC), the Luhri Stage-II provision, NJHPS\'s pending tariff and the ₹3,933 cr in the three disputed Himachal projects.' },
    { callout: '**Our forecasts carry none of these.** No true-ups, impairments, exchange losses or regulatory-deferral movements; that makes FY27-29E cleaner than any reported year has been, and it means a reported quarter can differ from ours by a wide margin either way.' },
  ],
};

const ownership = {
  id: 'ownership', nav: 'Ownership & governance', kicker: 'Ownership', title: 'Ownership and governance',
  blocks: [
    { p: `The Government of India owns ${OWN.goi.toFixed(2)}% and the Government of Himachal Pradesh ${OWN.gohp.toFixed(2)}% (${OWN.promoterTotal}% together, ${OWN.promoterBeforeMar24}% before the Sep-2023 offer for sale). Institutions hold little: FIIs ${OWN.jun26.fii}% and DIIs ${OWN.jun26.dii}% at Jun-2026. The free float is mostly retail: ${n0(OWN.jun26.holders)} shareholders, up from ~316,000 in Mar-2023, most of whom bought in the 2023-24 rally. **Governance:** the board is short of independent directors (one, appointed Jul-2026), the CMD post has been held as an additional charge since May-2025 by Bhupender Gupta, who has also been CMD of NHPC since Sep-2025, and Himachal is both a 26.85% owner and the counterparty in the dispute over three projects. Dividends follow the government's floor (DPS ₹${DIV.dps.FY26} for FY26). Directors: ${PROF.directors}.` },
    { callout: '**What it means for minorities:** SJVN is run for the government\'s goals (capacity, Nepal, Bihar) as much as for returns; strategy and pay-outs are set in Delhi and Shimla. The upside is support (cheap debt, allotted projects); the downside is that minority shareholders have no say when the two governments disagree.' },
  ],
};

module.exports = { moat, guidance, quality, ownership };
