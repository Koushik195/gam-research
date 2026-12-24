// ICICI Prudential AMC report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ICICIAMC.ctx');
const { C, A, b, n0, n1, Q1, FY26 } = X;
const P = C.profile, R = C.regulation, L = C.listing;
const S10 = require('../../data/raw/NAM-INDIA/research/company.json').shares10; // AMFI shares of the top ten (Nippon analyst-day deck, 31-Aug-2026)
const icici = S10.rows.find(r => r[0] === 'ICICI Prudential');
const eqHyb = Math.round((P.eqBn + P.eqHybridBn) / P.qaaumBn * 1000) / 10;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s second-largest mutual fund and the largest in active funds, paid ~0.5% a year on ₹11 lakh crore',
  blocks: [
    { p: `ICICI Prudential AMC is the investment manager of ICICI Prudential Mutual Fund, and also runs PMS, AIFs and offshore advisory mandates. It is paid a fee on the assets in each scheme, charged daily inside the scheme's expense ratio; mutual-fund distributor commissions are paid from the scheme, so they never enter the company's revenue. In Q1FY27 its gross revenue yield on mutual-fund AUM was ${P.grossYield} bps and its operating margin ${P.opMarginBps} bps (deck p.21). Revenue is therefore **average AUM × fee yield**, and the yield depends on the mix: equity funds earn ~${P.yEq} bps, arbitrage ~${P.yArb} bps, debt ~${P.yDebt} bps, liquid and passive ~${P.yLiquid} bps (deck p.21). In Q1FY27 its mutual-fund QAAUM was ₹${n0(P.qaaumBn)} bn (${P.qaaumShare}% of the industry, second to SBI); in active funds it was the largest (₹${n0(P.activeBn)} bn, ${P.activeShare}%). Equity and equity-hybrid funds were ${eqHyb}% of QAAUM. Alternates (PMS ₹${n0(P.pmsBn)} bn, AIF ₹${n0(P.aifBn)} bn, advisory ₹${n0(P.advisoryBn)} bn) add ₹${n0(P.altBn)} bn. It serves ${P.customersMn} mn customers through ${n0(P.distributors)}+ distributors and ${P.offices} offices with ${n0(P.employees)} employees. ICICI Bank owns 53.0% and Prudential plc 32.6% (after its Aug-2026 sale).` },
    { pair: [
      { type: 'hbar', title: 'MF QAAUM by asset class, Q1FY27', unit: '₹ bn', x: ['Equity', 'Equity hybrid', 'Passive (ETF, index)', 'Debt', 'Liquid', 'SIF'], series: [{ name: 'QAAUM', values: [P.eqBn, P.eqHybridBn, P.passiveBn, P.debtBn, P.liquidBn, P.sifBn].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck pp.12-14' },
      { type: 'hbar', title: 'Where assets come from, Q1FY27', unit: '% of MF AUM sourced', x: ['Direct', 'Mutual-fund distributors', 'National distributors', 'Banks (ICICI Bank 7.7%)'], series: [{ name: 'Share', values: [P.chDirect, P.chMfd, P.chNd, P.chBank], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p.17' },
    ] },
    { callout: `**Why its yield is the highest of the large AMCs.** Equity-oriented funds (incl. hybrids) are ~${eqHyb}% of its book and ICICI holds ${P.eqHybridShare}% of the industry's equity-hybrid AUM (balanced advantage, multi-asset), which carry full-equity fees. Revenue mix in Q1FY27: mutual fund ${P.revMixMf}%, alternates ${P.revMixAlt}%, advisory ${P.revMixAdv}% (deck p.20). PMS and AIF fees are booked gross with their distributor fees inside "fees and commission" (gross ${P.altGross}%, net ${P.altNet}%).` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A 1993 ICICI-Prudential joint venture, listed in Dec-2025 through Prudential\'s ₹10,603 cr sale',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'AR FY26; Q1FY27 deck and call; Prudential plc (26/27-Aug-2026); Nippon analyst-day deck' } },
    { p: `**Effect on the numbers.** The ten-for-one split and the 1.8-for-1 bonus multiplied the share count 28 times (1.77 cr to ${FY26.shares} cr) with no new money; Screener's EPS for FY21-25 and the quarters before Dec-2025 reflect the split but not the bonus, so we divide them by 2.8 (ICICIAMC.patch.js); FY26 EPS ₹${n2s(A.eps[b])} on ${FY26.shares} cr shares, dividend ₹${FY26.dps} a share. The IPO (listed ${X.shortDate(L.date)} at ₹${n0(L.issue)}) was 100% an offer for sale by Prudential: ${L.ofsShares} cr shares, ₹${n0(L.ofsCr)} cr to the seller and none to the company. The ICICI Venture transfer changed FY26 comparatives a little: restated revenue ₹${n0(FY26.revenueRestated)} cr and profit ₹${n0(FY26.patRestated)} cr in the Q1 deck vs ₹${n0(FY26.revenue)} cr and ₹${n0(FY26.pat)} cr audited; we keep the audited numbers.` },
  ],
};
function n2s(v) { return (Math.round(v * 100) / 100).toFixed(2); }

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'An ₹83 lakh crore industry growing ~15% a year on SIPs, with fees under steady regulatory pressure',
  blocks: [
    { p: `Industry quarterly average AUM was ₹${P.industryQaaumTrn} trillion in Q1FY27, up ${P.industryGrowth}% in a year; monthly SIP contributions were ₹${P.industrySipBn} bn in June 2026 and ${P.industryInvestorsMn} mn individuals held mutual funds (deck pp.6-9). The top three (SBI, ICICI Prudential, HDFC) hold ~40% of QAAUM. ICICI is the only one of the three that has gained share over three years: ${icici[1]}% in Jun-2023 to ${icici[3]}% in Jun-2026, while SBI fell from 17.69% to 15.12%.` },
    { exhibit: { type: 'table', title: 'QAAUM market share of the ten largest AMCs', head: S10.head, rows: S10.rows.map(r => [r[0] === 'ICICI Prudential' ? '**ICICI Prudential**' : r[0], `${r[1]}%`, `${r[2]}%`, `${r[3]}%`]), source: 'Nippon Life India AMC analyst-day deck, 31-Aug-2026, p.5 (AMFI)' } },
    { exhibit: { type: 'table', title: 'The 2026 rule changes (SEBI Mutual Funds Regulations, 2026)', head: ['Date', 'What changed', 'Source wording'], wide: [1, 2], rows: R.map(r => [X.shortDate(r.date), r.what, r.wording]), source: 'Business Today (17-Dec-2025); Business Standard (16-Jan-2026); ICICI Prudential AMC Q1FY27 call (16-Jul-2026)' } },
    { callout: `**Competition.** The listed peers are HDFC AMC, Nippon, UTI AMC, Aditya Birla Sun Life AMC and Canara Robeco AMC; SBI Funds and Kotak AMC are unlisted. ICICI lost a little share in Q1FY27 (${icici[2]}% to ${icici[3]}%) (our reading: passive and liquid funds, where it is smaller, grew faster); it holds ${P.eqShare}% of equity and ${P.activeShare}% of active AUM. Its monthly systematic transactions (mostly SIPs) were ₹${P.sipJunBn} bn in June against ₹${P.sipMarBn} bn in March (deck p.15).` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the savings boom reach ICICI Prudential? Yes: it grew faster than the industry in the year to Jun-2026',
  blocks: [
    { exhibit: { type: 'table', title: 'Industry tailwind vs what ICICI Prudential captured (year to Jun-2026)', head: ['Measure', 'Industry', 'ICICI Prudential MF', 'Verdict'], rows: [
      ['MF QAAUM growth', `+${P.industryGrowth}%`, `+${P.qaaumGrowth}% (₹${n0(P.qaaumBn)} bn)`, `Ahead (share ${icici[1]}% Jun-23 → ${icici[3]}% Jun-26)`],
      ['Active funds', '–', `+${P.activeGrowth}%; share ${P.activeShare}%`, 'Largest active manager'],
      ['Equity', '–', `+${P.eqGrowth}%; share ${P.eqShare}%`, 'Gaining with markets'],
      ['Equity hybrid', '–', `+${P.eqHybridGrowth}%; share ${P.eqHybridShare}%`, 'Dominant'],
      ['Passive', '–', `+${P.passiveGrowth}% (₹${n0(P.passiveBn)} bn)`, 'Fast growth, low yield (~12 bps)'],
      ['Systematic flows (SIP)', `₹${P.industrySipBn} bn a month`, `₹${P.sipJunBn} bn in June (₹${P.sipJun25Bn} bn a year earlier)`, '+15% in a year; ICICI\'s figure includes STPs, so not a like-for-like share'],
      ['Customers', `${P.industryInvestorsMn} mn investors`, `${P.customersMn} mn (${P.customersPrevMn} mn a year earlier)`, '+15% a year; no industry growth figure in the deck'],
    ], source: 'Q1FY27 deck pp.6-15; Nippon analyst-day deck p.5' } },
    { callout: `**Verdict: the tailwind reaches ICICI Prudential in full.** Its AUM grew faster than the industry's and it gained share over three years on the back of equity-hybrid and active equity funds. The risk is the mirror image: ${eqHyb}% of its AUM is equity-linked, so a fall in markets cuts its revenue faster than a debt-heavy peer's (our view).` },
  ],
};

module.exports = { business, history, industry, tailwind };
