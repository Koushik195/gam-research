// SJVN report, part 2: the business (what it owns and sells, revenue by business, customers) and its history.
const X = require('./SJVN.ctx');
const { n0, n1, n2, PL, CAP, SG, plant, SRC, SUBS, SA, C } = X;
const NJ = plant('Nathpa'), RP = plant('Rampur'), NM = plant('Naitwar'), BX = plant('Buxar'), SG1 = plant('SGEL'), WD = plant('Wind');
const f26 = SG.fy26, mix = CAP.mix26;

const business = {
  id: 'business', nav: 'The business', kicker: 'Business', title: `What SJVN owns: two old Sutlej hydro plants that still make most of the profit, a new coal plant in Bihar and ${n0(mix.solar)} MW of low-tariff solar`,
  blocks: [
    { p: `SJVN sells electricity to state distribution companies under long-term agreements. Its earnings engine has been **Nathpa Jhakri** (${n0(NJ.mw)} MW, 2004) and **Rampur** (${n0(RP.mw)} MW, 2014), run-of-river plants on the Sutlej in Himachal Pradesh, paid a cost-plus tariff set by CERC: a fixed charge that returns 15.5% after tax on the equity part of approved cost if the plant is available, plus an energy charge for each unit up to the "design energy". Nathpa Jhakri sells at ₹${n2(NJ.tariff)} a unit, among India's cheapest hydro power, because its ₹${n0(NJ.cost)} cr cost is largely depreciated. Since FY24 three new businesses have been added: **Buxar** (2 x 660 MW supercritical coal, Bihar, through SJVN Thermal; Unit-1 Nov-2025, Unit-2 Sep-2026), **solar** (${n0(SG1.mw)} MW in SJVN Green Energy incl. the 1,000 MW Bikaner park, plus 850 MW being built by SJVN itself) and **Nepal hydro** (Arun-3, 900 MW, under construction). Hydro was ${Math.round(mix.hydro / CAP.Mar26 * 100)}% of the ${n0(CAP.Mar26)} MW installed at Mar-2026, solar ${Math.round(mix.solar / CAP.Mar26 * 100)}%, coal ${Math.round(mix.thermal / CAP.Mar26 * 100)}%.` },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue by business: the old hydro plants still ~75%', unit: '₹ crore (FY26)', x: ['Hydro and wind (core)', 'Tariff true-ups (earlier years)', 'Buxar (4.5 months)', 'SJVN Green Energy (solar)'], series: [{ name: 'Revenue', values: [Math.round(f26.standaloneCore), Math.round(f26.trueUps), Math.round(f26.buxar), Math.round(f26.sgel)], fmt: 'num' }], labels: 'all', source: 'AR FY26 (standalone, consolidated note 2.35); FY26 presentation (subsidiaries). Eliminations −₹7 cr' },
      { type: 'hbar', title: 'Installed capacity by fuel, 30-Sep-2026', unit: 'MW', x: ['Hydro', 'Coal (Buxar)', 'Solar', 'Wind'], series: [{ name: 'MW', values: [mix.hydro, mix.thermal + 660, Math.round(mix.solar), mix.wind], fmt: 'num' }], labels: 'all', source: 'AR FY26; Buxar Unit-2 COD 12-Sep-2026. Solar added in Apr-Sep 2026, if any, not confirmed' },
    ] },
    { exhibit: { type: 'table', title: 'The operating plants', head: ['Plant', 'MW', 'Type', 'Since', 'Design energy (MU)', 'FY26 output (MU)', 'Tariff (₹/unit)'], rows: [
      ...[NJ, RP, NM, WD, BX, SG1].map(p => [p.name, n0(p.mw), p.type, p.cod, n0(p.de), n0(p.gen26), String(p.tariff)]),
      ['Buxar Unit-2', '660', 'Supercritical coal, Bihar', '12-Sep-2026', '(with Unit-1: 9,828 at full load)', '–', 'CERC petition pending'],
    ], source: 'AR FY26, FY26 investor presentation (capital cost and tariff at 31-Mar-2026), exchange filing (Buxar Unit-2 COD). Buxar FY26 output from COD (14-Nov-2025); SGEL gross generation.' } },
    { p: `**Customers.** Four state buyers took 42% of FY26 sales: the Government of Himachal Pradesh (₹723 cr, 16%; it takes free and equity power from the Sutlej plants), Uttar Pradesh's UPPCL (12%), Jammu & Kashmir's JKPCL (8%) and Punjab's PSPCL (6%). Buxar sells 85% of its output to Bihar's discoms; Bikaner's 1,000 MW is sold to UPCL, JKPCL and RUVITL under a government scheme with viability-gap funding. **The subsidiaries lose money:** SJVN Green Energy lost ₹${n0(-SUBS.sgel.loss)} cr in FY26 and SJVN Thermal ₹${n0(-SUBS.stpl.loss)} cr, so consolidation cut group profit by ₹${n0(-SUBS.consolidationDrag)} cr (₹${n0(-SUBS.consolidationDragFY25)} cr in FY25); standalone profit was ₹${n0(SA.FY26.pat)} cr, consolidated ₹642 cr.` },
    { callout: `**What matters for the stock:** a CERC hydro plant is a bond-like annuity once built; SJVN's problem is everything around it. The two Sutlej plants are old and cheap, the new coal plant is not yet at its norm, the solar was bid at ₹2.5-2.7 a unit on costly land and Indian modules, and the next hydro wave (Arun-3, Luhri-I, Sunni Dam) is 3-4 years away and contested. Group returns depend on how fast the new capital starts to earn.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'From a Sutlej joint venture to a would-be 25 GW utility: the milestones',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened', 'Why it matters'], wide: [2], rows: [
      ['1988', 'Nathpa Jhakri Power Corporation set up by the Government of India and Himachal Pradesh', 'Himachal still owns 26.85% and gets free power; it also decides on new projects in the state'],
      ['2004 / 2014', 'Nathpa Jhakri (1,500 MW) and Rampur (412 MW) commissioned', 'The two plants that still earn most of the profit'],
      ['May-2010', 'IPO at ₹26', 'The stock was ₹26 again in Apr-2021'],
      ['2014-2019', 'Khirvire and Sadla wind farms, Charanka solar', 'Small; written down by ₹92 cr in FY26'],
      ['Mar-2019', 'Buxar 1,320 MW coal plant approved at ₹10,439 cr', 'First thermal plant; now ₹13,757 cr and ~2.5 years later than first planned'],
      ['2020-2023', 'Luhri-I and Dhaulasidh (2020) and Sunni Dam (2023) approved in Himachal; Arun-3 in Nepal (approved 2015) reaches financial closure (2020)', 'The next hydro wave; anticipated costs now 1.7-2.6x the approvals'],
      ['2021-22', 'Targets of 25,000 MW by 2030 and 50,000 MW by 2040', `${n0(CAP.Sep26)} MW built by Sep-2026; the target is "under review"`],
      ['Sep-2023', 'Government offer for sale of 4.92% (stake to 55.00%)', 'Started the retail rush: shareholders went from 0.3 million to 1.6 million'],
      ['Dec-2023', 'Naitwar Mori (60 MW) commissioned; GoHP moves to take back three projects', 'Naitwar Mori was impaired by ₹82.5 cr in FY26; the HP dispute is in court'],
      ['Jul-2024', 'Share price peaks at ₹151 (weekly close)', '~4x forward book; 61% below it on 30-Sep-2026'],
      ['Nov-2025 / Dec-2025', 'Buxar Unit-1 and Bikaner 1,000 MW solar commissioned', 'FY26 additions 1,730 MW, the most in SJVN\'s history'],
      ['Mar-2026', '₹671 cr of 2019-24 tariff true-ups booked; ₹236 cr of impairments', 'FY26 profit flattered by the first, hit by the second'],
      ['12-Sep-2026', 'Buxar Unit-2 commercial operation', 'Both coal units now earn; capacity 4,857 MW'],
    ], source: SRC } },
  ],
};

module.exports = { business, history };
