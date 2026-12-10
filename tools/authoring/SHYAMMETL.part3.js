// Shyam Metalics and Energy report, part 3: the product lines (unit economics, Q1FY27 EBITDA per tonne, our forecasts)
// and the competitive-advantage scorecard.
const X = require('./SHYAMMETL.ctx');
const { D, SG, F, n0, n1, A26, SEGK, SEGN, segSep, ebSep } = X;
const q = id => SG.quarterly.find(r => r.q === id), Q3 = q('Q3FY26'), Q4 = q('Q4FY26'), Q1 = q('Q1FY27'), P1 = SG.q1fy26;
const f = v => (v == null ? '–' : n0(v));
const KEYS = { carbon: ['carbonRev', 'carbonEbitda'], crm: ['crmRev', 'crmEbitda'], ss: ['ssRev', 'ssEbitda'], alloys: ['alloyRev', 'alloyEbitda'], al: ['alRev', 'alEbitda'], oth: ['othRev', 'othEbitda'] };

const lines = {
  id: 'lines', nav: 'Product lines', kicker: 'Product lines', title: 'Six lines: carbon steel carries the profit; CRM and aluminium double, stainless waits for its new plant',
  blocks: [
    { p: `The company publishes EBITDA per tonne and realisation per tonne for each line every quarter, but not the volumes in a form we could read reliably, and gives product-line revenue and EBITDA only for FY26 (the Vision 2031 table). We therefore forecast each line's revenue growth and EBITDA margin from that FY26 base, using the Q1FY27 unit economics and management's capacity and guidance. In Q1FY27 EBITDA per tonne rose in every line except metallics: carbon steel ₹${f(Q1.eptCarbon)} (Q3FY26 ₹${f(Q3.eptCarbon)}), CR ₹${f(Q1.eptCR)}, stainless ₹${f(Q1.eptSS)}, specialty alloys ₹${f(Q1.eptAlloys)} (Q3FY26 ₹${f(Q3.eptAlloys)}) and aluminium ₹${f(Q1.eptAl)} (Q3FY26 ₹${f(Q3.eptAl)}), partly on prices (alloys +22% YoY, aluminium +32% on LME, stainless +27% on mix). We do not extrapolate that quarter.` },
    { exhibit: { type: 'table', title: 'Unit economics by line (₹ per tonne)', head: ['Line', 'EBITDA/t Q3FY26', 'Q4FY26', 'Q1FY27', 'Realisation Q1FY26', 'Q4FY26', 'Q1FY27', 'FY26'], rows: [
      ['Metallics (pellets, sponge, pig iron)', f(Q3.eptMetallics), f(Q4.eptMetallics), f(Q1.eptMetallics), `pig iron ${f(P1.realPig)}`, f(Q4.realPig), f(Q1.realPig), f(A26.realPig)],
      ['Carbon steel (billets, long)', f(Q3.eptCarbon), f(Q4.eptCarbon), f(Q1.eptCarbon), f(P1.realCarbon), f(Q4.realCarbon), f(Q1.realCarbon), f(A26.realCarbon)],
      ['CR coil / sheet', '–', f(Q4.eptCR), f(Q1.eptCR), f(P1.realCR), f(Q4.realCR), f(Q1.realCR), f(A26.realCR)],
      ['Stainless steel', f(Q3.eptSS), f(Q4.eptSS), f(Q1.eptSS), f(P1.realSS), f(Q4.realSS), f(Q1.realSS), f(A26.realSS)],
      ['Specialty alloys', f(Q3.eptAlloys), f(Q4.eptAlloys), f(Q1.eptAlloys), f(P1.realAlloys), f(Q4.realAlloys), f(Q1.realAlloys), f(A26.realAlloys)],
      ['Aluminium foil', f(Q3.eptAl), f(Q4.eptAl), f(Q1.eptAl), f(P1.realAl), f(Q4.realAl), f(Q1.realAl), f(A26.realAl)],
    ], source: 'Q4FY26 (12-May-2026) and Q1FY27 (20-Jul-2026) investor presentations. Carbon steel realisation includes billets and finished long products; CR includes HR tube and pipe.' } },
    { exhibit: { type: 'table', title: 'Our product-line forecasts (₹ crore)', head: ['Line', 'FY26 revenue', ...F.years.map(y => `${y} revenue`), 'FY26 EBITDA', ...F.years.map(y => `${y} EBITDA`), 'Sep-28E EBITDA'], rows: [
      ...SEGK.map(k => [SEGN[k], n0(A26[KEYS[k][0]]), ...F.seg[k].revenue.map(n0), n0(A26[KEYS[k][1]]), ...F.seg[k].adjEbitda.map(n0), n0(segSep[k])]),
      { hl: true, cells: ['**Total**', `**${n0(A26.consRev)}**`, ...F.sales.map(v => `**${n0(v)}**`), `**${n0(A26.ebitdaScreener)}**`, ...F.ebitda.map(v => `**${n0(v)}**`), `**${n0(ebSep)}**`] },
    ], source: 'Company (FY26); GAM Research estimates. The reasoning for each line is in the Excel model\'s Assumptions sheet.' } },
    { bullets: [
      `**Carbon steel:** revenue +18% in FY27E on the new sponge-iron and blast-furnace capacity (the company plans total sales of 61.6 lakh tonnes, +25%), +10% and +12% after; margin 14-14.5% against 13.4% in FY26. This is where the cycle bites: each 1 point of margin on FY28E revenue is ~₹${n0(F.seg.carbon.revenue[1] / 100)} cr of EBITDA.`,
      `**CRM:** capacity up 60% in Apr-2026; revenue +70% in FY27E; margin 10% (management guides ₹10,000-11,000 a tonne).`,
      `**Stainless:** a small, low-margin line (5.8% in FY26) until the Sambalpur melt shop and hot mill arrive; we model +20% / +30% / +45% and 7-8% margins, far below the FY31 plan.`,
      `**Specialty alloys:** the best margin (17.5% in FY26, 20.5% in Q1FY27) but volatile; more output goes into the group's own stainless over time, so external revenue falls in FY29E.`,
      `**Aluminium:** the Odisha foil plant (Jul-2026) nearly doubles rolling capacity; revenue +40% a year in FY27-28E at 10-10.5% margins (guidance ₹35,000-40,000 a tonne).`,
      `**Wagons** sit in the residual line: ~300 in FY27E, 1,500 in FY28E, 2,400 in FY29E at ~10% margin.`,
    ] },
  ],
};

const SOWHAT = [
  'Protects margin in a downturn; does not raise it above the cycle. Peers in the same belt have it too.',
  'Low cost, but iron ore is bought; a merchant-ore shock hurts.',
  'The main reason to trust the plan; the plan now moves into businesses the company has not run at scale.',
  'Supports CRM margins if it holds through a downturn; unproven.',
  'Adds earnings, not durability.',
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a cost edge, not a moat',
  blocks: [
    { verdicts: D.moat.map(([a, v, e], i) => [a, v, e, SOWHAT[i]]), head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Advantage scorecard', source: 'Company presentations and calls as cited; GAM' },
    { callout: '**Honest verdict:** Shyam is a low-cost, well-run producer of mostly commodity products. That earns it survival and steady volume growth through the cycle, which its record shows. It does not give it pricing power, and nothing in FY22-FY26 suggests margins can stay above the cycle. The downstream lines could change that by FY30-31; we will believe it when the EBITDA per tonne holds through a weak quarter.' },
  ],
};

module.exports = { lines, moat };
