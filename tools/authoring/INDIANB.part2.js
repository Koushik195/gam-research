// Indian Bank report, part 2: what the bank does, history and corporate actions, industry (PSU banks), tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./INDIANB.ctx');
const { C, SG, F, n0, n1, n2, pc, pc1, Q1, CH, MPS, PS, SET, own, shortName, ROOT } = X;
const B = Q1.book, R = Q1.retailDetail;
const gross = Q1.grossAdvances;
const pctOf = v => n1(v / gross * 100);

const business = {
  id: 'business', nav: 'What the bank does', kicker: 'The business', title: 'A Chennai-based state bank lending mostly to farmers, small firms and households',
  blocks: [
    { p: `Indian Bank takes deposits from ~6,000 domestic branches (6,001 at Mar-2026, a third of them rural; AR FY26) and lends them out. At Jun-2026 it had ₹${n0(Q1.deposits)} cr of deposits (domestic CASA ratio ${Q1.casaDomestic}%) and ₹${n0(gross)} cr of gross advances, of which 66% is "RAM" (retail, agriculture and MSME), the bank's own label for small-ticket lending. Corporate loans (31%) go mainly to infrastructure, NBFCs and PSUs; 83% of rated corporate exposure is BBB or better. Three overseas branches and an IFSC unit in GIFT City (AR FY26) hold ₹${n0(B.overseas)} cr of loans. It earns money as every bank does: interest on loans and bonds less interest on deposits (net interest income ₹${n0(Q1.nii)} cr in Q1FY27), plus fees, forex, priority-sector certificates, treasury gains and recoveries of written-off loans (other income ₹${n0(Q1.otherIncome)} cr), less staff and other costs and provisions.` },
    { exhibit: { type: 'table', title: 'The loan book at Jun-2026 (standalone, ₹ crore)', head: ['Segment', 'Amount', '% of gross', 'YoY growth', 'What it is'], wide: [4], rows: [
      ['Agriculture', n0(B.agriculture), pctOf(B.agriculture), `${B.agriYoY}%`, 'Crop loans ₹1.21 lakh cr, self-help groups, allied activities; much of it gold-backed (total jewel loans ~₹1.32 lakh cr across segments)'],
      ['Retail', n0(B.retail), pctOf(B.retail), `${B.retailYoY}%`, `Home ₹${n0(R.homeLoans)} cr, auto ₹${n0(R.auto)} cr (+${R.autoYoY}%), non-priority jewel ₹${n0(R.jewelNonPriority)} cr (+${R.jewelNonPriorityYoY}%), personal ₹${n0(R.personal)} cr (shrinking)`],
      ['MSME', n0(B.msme), pctOf(B.msme), `${B.msmeYoY}%`, 'Micro ₹61,385 cr, small ₹34,672 cr, medium ₹15,596 cr'],
      ['Corporate (domestic)', n0(B.corporate), pctOf(B.corporate), `${B.corporateYoY}%`, `Infrastructure ₹${n0(Q1.infra)} cr (+${Q1.infraYoY}%), NBFCs ₹${n0(Q1.nbfc)} cr (+${Q1.nbfcYoY}%), commercial real estate, trade`],
      ['Overseas', n0(B.overseas), pctOf(B.overseas), '16.7%', 'Foreign branches and IFSC unit'],
      [{ b: 'Total' }, n0(gross), '100', `${Q1.advYoY}%`, ''],
    ], source: 'Q1FY27 presentation p.7-10 (10-Jul-2026); Q1FY27 call (jewel book)' } },
    { pair: [
      { type: 'pie', title: 'Two-thirds of loans are retail, farm and small-business', unit: '% of gross advances, Jun-2026', labels: ['Agriculture', 'Retail', 'MSME', 'Corporate', 'Overseas'], values: [B.agriculture, B.retail, B.msme, B.corporate, B.overseas].map(v => Math.round(v / gross * 1000) / 10), source: 'Q1FY27 presentation p.7-8' },
      { type: 'hbar', title: 'Fastest growth: infrastructure, food processing, retail', unit: 'Domestic advances by sector, YoY growth to Jun-2026 (%)', x: SG.sectorQ1FY27.rows.map(r => r[0]), series: [{ name: 'YoY', values: SG.sectorQ1FY27.rows.map(r => r[3]), fmt: 'pct' }], labels: 'all', source: SG.sectorQ1FY27.src },
    ] },
    { callout: '**So what:** this is a mainstream, deposit-funded commercial bank with a rural and small-business tilt and no large non-bank subsidiaries (its merchant-banking and housing-finance subsidiaries and two regional rural banks are tiny next to the bank). Its results are the bank\'s results; consolidated and standalone differ by less than 3% of book.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From Swadeshi bank to merged PSU bank: the Allahabad merger doubled it; two QIPs met the float rule',
  blocks: [
    { p: 'Indian Bank commenced business in Chennai on 15-Aug-1907 (AR FY26) and is a nationalised bank governed by the Banking Companies (Acquisition and Transfer of Undertakings) Act, 1970. The defining event of the last decade was the 1-Apr-2020 amalgamation of Allahabad Bank, a bank with a 155-year legacy (AR FY26), notified by the government on 4-Mar-2020 (AR FY21). It roughly doubled the balance sheet (total assets ₹3.10 lakh cr at Mar-2020 to ₹6.26 lakh cr at Mar-2021, Screener), added a northern and eastern network, and brought a weak loan book: the merged bank spent FY21-FY23 provisioning 2.2-2.5% of advances a year. Core-banking systems were integrated by 14-Feb-2021 (AR FY26).' },
    { exhibit: { type: 'table', title: 'Share-capital history and its effect on the numbers', head: ['When', 'What happened', 'Shares after (crore)', 'Effect'], wide: [1, 3], rows: [
      [CH[0].date.slice(0, 7), CH[0].event, n2(CH[0].sharesAfterCr), 'Share count 60.9 cr → 112.9 cr; FY21 is the first merged year, so FY20 and earlier are not comparable'],
      [CH[1].date, CH[1].event, n2(CH[1].sharesAfterCr), 'Issued at ~0.4x the Mar-2021 book per share (₹349): cut book per share by ~₹19 (our arithmetic); inside our valuation window'],
      [CH[2].date, CH[2].event, n2(CH[2].sharesAfterCr), 'Issued at ~1.0x the Mar-2023 book per share (₹398): neutral to book per share; met the 25% minimum public shareholding'],
      [CH[3].date, CH[3].event, n2(CH[3].sharesAfterCr), 'No change since; enabling resolutions for up to ₹5,000 cr unused'],
    ], source: 'AR FY21 p.365 (note 9.3); AR FY22 p.291, 373; AR FY24 p.256, 337; AR FY26 p.359-363, 383' } },
    { p: `**Government stake and minimum public shareholding (MPS).** The Government of India held ${MPS.govtStakeJun26}% at Jun-2026, unchanged since the Dec-2023 QIP; public shareholders held ${MPS.publicJun26}%, above the 25% minimum, so Indian Bank (unlike several smaller PSU banks) faces no MPS deadline and no forced QIP or offer for sale. The earlier step-downs (88.06% at Mar-2021 → 79.86% after the Jun-2021 QIP → 73.84%) came from new shares, not government sales (Screener shareholding history; AR FY22, AR FY24). A government offer for sale remains possible but none was announced by 30-Sep-2026. Other corporate actions: Saptagiri Grameena Bank, an associate RRB, was merged into Andhra Pradesh Grameena Bank on 1-May-2025 under the "one state, one RRB" policy, costing ₹767 cr in the consolidated accounts (AR FY26 note 6).` },
  ],
};

// PSU-bank set: government stake (Screener shareholding, Jun-2026) and P/B (SBIN.psuset.js)
const sh = s => { const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')); const q = P.shareholding?.quarterly; const i = q?.periods.indexOf('Jun 2026'); return i >= 0 ? q.rows.Promoters[i] : null; };
const psuRows = PS.MEMBERS.map(s => ({ s, r: PS.bank(s), g: sh(s) })).sort((a, c) => c.r.pbNow - a.r.pbNow);
const industry = {
  id: 'industry', nav: 'Industry: PSU banks', kicker: 'Industry', title: 'PSU banks: cleaned up, re-rated, still government-run',
  blocks: [
    { p: 'Twelve public-sector banks (plus IDBI Bank, majority-owned by the government and LIC, and J&K Bank, controlled by the J&K government) hold a large share of India\'s deposits. After the bad-loan cycle of FY16-FY20, capital injections and the 2019-20 mergers, their books are clean and profits at record highs; the market re-rated them from well under book in 2021 to 0.65-1.71x trailing book at 30-Sep-2026 (table). They differ from private banks in three ways that matter for valuation: the government appoints their boards and CEOs and can merge them; staff pay is set industry-wide; and many must still sell shares to meet the 25% public-float rule.' },
    { exhibit: { type: 'table', title: 'The thirteen PSU banks at 30-Sep-2026: government stake and price to book', head: ['Bank', 'Promoter stake, Jun-2026 (%)', 'Trailing P/B (x)', 'Median since Apr-2021 (x)', 'Move', 'In the set\'s move?'], rows: psuRows.map(({ s, r, g }) => [s === 'INDIANB' ? '**Indian Bank**' : shortName(s), g == null ? 'n.a.' : n2(g), n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), s === 'INDIANB' ? 'Self (excluded)' : PS.EXCLUDED[s] ? 'No: distorted' : 'Yes']), source: 'Screener.in shareholding and book-value series; NSE closes 30-Sep-2026; SBIN.psuset.js. IDBI: government + LIC; J&K Bank: J&K government.' } },
    { callout: `**Where Indian Bank sits:** its trailing P/B (${n2(own.pbNow)}x) is in the top group of PSU banks and ${pc(own.moveTrail)} above its own median since 2021, while the median of the other usable PSU banks moved only ${pc1(SET.move)}. The market already pays for its better asset quality.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the PSU clean-up reached Indian Bank in full; the next tailwinds are smaller',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the sector tailwind reach Indian Bank?', head: ['Tailwind', 'Reaches Indian Bank?', 'Evidence'], wide: [2], rows: [
      ['Falling bad-loan costs (FY21-FY26)', 'Yes, fully: and now spent', 'Credit cost 2.5% (FY22) → 0.58% (FY26); PCR 98.2%; net NPA 0.15%. Little left to release.'],
      ['Credit growth (retail, MSME, infrastructure)', 'Yes, but capped by deposits', `Advances +${Q1.advYoY}% YoY vs deposits +${Q1.depYoY}%; CD ratio ${Q1.cdRatio}% against a ~80% guide.`],
      ['Rate cuts and lower bond yields', 'Mixed', 'Loan yields fell 49bp YoY to 8.09% while cost of deposits fell 34bp; treasury gains planned at only ₹600-700 cr in FY27 (CEO).'],
      ['PSU re-rating', 'Yes, more than most', `Trailing P/B ${pc(own.moveTrail)} vs own median since 2021; other PSU banks ${pc1(SET.move)} (median).`],
      ['ECL transition (from Apr-2027)', 'Headwind, smaller than peers\'', 'Impact ₹3,000-3,500 cr (~5% of the ₹65,628 cr regulatory net worth); SBICAP puts it at ~4% vs 7-14% for PSU peers.'],
    ], source: 'Q1FY27 presentation and call; SBICAP (21-Aug-2026); GAM Research' } },
  ],
};

module.exports = { business, history, industry, tailwind };
