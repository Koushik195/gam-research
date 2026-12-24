// Sansera Engineering report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs street.
const X = require('./SANSERA.ctx');
const { C, D, F, A, AS, n0, n1, pc1, b, oiCheck, BL, bld, MULT, ST, SQ } = X;
const Q = C.q1fy27, rup = s => String(s).replace(/Rs ?/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const q1 = SQ.find(r => r.q === 'Q1FY27'), q0 = SQ.find(r => r.q === 'Q1FY26');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue +33%, EBITDA +48%, ADS more than 3x; guidance "high-teens to 20%" growth',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(Q.revenueQ1FY26), n0(Q.revenue), yoy(Q.revenue, Q.revenueQ1FY26)],
      ['Auto-ICE', n0(q0.iceRev), n0(q1.iceRev), pc1(Q.iceGrowth)],
      ['Tech-agnostic & xEV', n0(q0.taxRev), n0(q1.taxRev), pc1(Q.taxGrowth)],
      ['ADS (reported)', n0(Q.adsQ1FY26), n0(Q.ads), yoy(Q.ads, Q.adsQ1FY26)],
      ['EBITDA', n0(Q.ebitdaQ1FY26), n0(Q.ebitda), yoy(Q.ebitda, Q.ebitdaQ1FY26)],
      ['EBITDA margin', `${n1(Q.ebitdaQ1FY26 / Q.revenueQ1FY26 * 100)}%`, `${n1(Q.ebitda / Q.revenue * 100)}%`, `+${Math.round((Q.ebitda / Q.revenue - Q.ebitdaQ1FY26 / Q.revenueQ1FY26) * 10000)}bp`],
      ['Exceptional item (US litigation settlement)', '–', n1(Q.exceptional), ''],
      { hl: true, cells: ['**Net profit (total)**', `**${n1(Q.patQ1FY26)}**`, `**${n1(Q.pat)}**`, `**${yoy(Q.pat, Q.patQ1FY26)}**`] },
      ['Net profit before the exceptional item (company)', n1(Q.patQ1FY26), n1(Q.patNormalised), yoy(Q.patNormalised, Q.patQ1FY26)],
    ], source: 'Q1FY27 presentation slides 4-9 and earnings release (12-Aug-2026). Attributable profit ₹86.6 cr (Choice, 13-Aug-2026).' } },
    { bullets: [
      '**A beat.** Revenue was 8% above Choice\'s estimate and 7% above Arihant\'s; EBITDA 20% above Choice\'s (notes of 13-14 Aug-2026).',
      `**The margin was helped.** EBITDA margin 19.2% included a ₹${n1(Q.tariffProvision)} cr provision for US import duties of the previous year (20.4% without it), but also a weak rupee and a 40% international share; the CEO called the quarter "slightly more elevated" and stuck to "inch towards 19%" for FY27.`,
      `**International +${n1(Q.intlGrowth)}%, India +${n1(Q.indiaGrowth)}%.** Exports to the USA nearly doubled (aerospace, PVs); to "other countries" more than 3x (semiconductor).`,
      '**Costs not yet recovered.** Steel, aluminium, consumables and labour inflation (northern plants) were "work under progress" with customers.',
    ] },
    { exhibit: { type: 'table', title: 'What management said (May-2026 to Aug-2026)', head: ['When', 'Topic', 'What was said'], wide: [2], rows: [
      ['Aug-2026 (Q1 release, call)', 'Growth', rup(C.guidance.growthFY27)],
      ['May/Aug-2026', 'ADS', rup(C.guidance.ads)],
      ['Aug-2026 (Q1 call)', 'Margin', rup(C.guidance.margin)],
      ['May/Aug-2026', 'Capex', rup(C.guidance.capex)],
      ['Aug-2026 (Q1 call)', 'Long term', rup(C.guidance.vision)],
      ['Aug-2026 (Q1 call)', 'Funding', rup(C.guidance.funding)],
    ], source: 'Q4FY26 call (21-May-2026; transcript 28-May-2026); Q1FY27 call (13-Aug-2026; transcript 20-Aug-2026)' } },
    { callout: '**Why it matters:** management is guiding to ~19-20% growth and ~19% margin for FY27 after a 33% quarter, and to an FY31 aspiration of ₹8,000-9,000 cr of revenue (2.3-2.6x FY26). Our FY27E (+{{F.salesGrowth.0|n1}}%, {{F.ebitdaMargin.0|pct}}) follows the guidance; our FY29E revenue of ₹{{F.sales.2|num}} cr is on a path to ~₹7,500-8,000 cr by FY31 at 15-17% growth, the low end of the aspiration.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audit and steady margins; watch forex gains, working capital and small frauds at a subsidiary',
  blocks: [
    { bullets: [
      `**Cash conversion is middling.** Cash from operations (before interest) was ${Math.round(A.cfoToPat[b])}% of net profit in FY26 (₹${n0(A.cfo[b])} cr) and 61% of EBITDA (company); free cash flow after capex was ₹${n0(A.fcf[b - 1])} cr in FY25 and ₹${n0(A.fcf[b])} cr in FY26. Inventory rose from ₹501 cr to ₹671 cr in FY26 as ADS added a "new set of working capital" (CFO).`,
      `**Other income has one-offs.** FY26 other income of ₹${n1(C.otherIncomeFY26.total)} cr (AR) included a ₹${n1(C.otherIncomeFY26.forex)} cr forex gain and ₹${n1(C.otherIncomeFY26.depositInterest)} cr of interest on QIP deposits; both will shrink. Our FY27E other income is ₹{{F.otherIncome.0|num}} cr (Q1FY27 ₹${n1(C.q1fy27.otherIncome)} cr, x4 = ₹${n0(oiCheck.q1x4)} cr).`,
      '**Exceptional items.** FY26 ₹16.2 cr (gratuity and leave liability under the new labour codes); Q1FY27 ₹16.9 cr (a US court settlement disclosed in the 2021 prospectus, "settled without admission of liability" and "expected to be substantially covered by insurance", per the company). Screener nets them into other income.',
      '**Frauds at small scale.** The FY26 annual report says a former employee "engaged in forgery, cheating, and misappropriation of funds amounting to ₹12.21 million over the period June 2023 to May 2025", and that the 70% subsidiary Fitwel found "fraudulent payments amounting to INR 91.21 million over the years from 2019-20 to 2024-25" (₹1.9 cr charged in FY26; ₹4.4 cr of recoveries booked in other income). Police complaints were filed. Small, but a control lapse.',
      '**Minorities** are small (Fitwel 30%; Nichidai JV 40% from FY27); we use attributable profit. Our forecasts carry no minority line (~1% of profit).',
    ] },
    { callout: '**Accounting flag: GREEN.** Unmodified audit opinion (Deloitte Haskins & Sells), stable margins, modest and explained exceptional items. Watch points are working capital as ADS grows, the forex share of other income and the internal-control lapses at Fitwel.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The founders own 29.2% between them (S Sekhar Vasan 16.45%, Unni Rajagopal 4.32%, F R Singhvi 4.15% and family members), with no shares pledged (Jun-2026). Mutual funds own ${OH.categories.mutualFunds}%, alternative funds ${OH.categories.aif}%, insurers ${OH.categories.insurance}%, foreign portfolio investors ${OH.categories.fpi}% and retail and others ${OH.categories.retailAndOthers}%. ${rup(OH.trend)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.named.map(([h, p]) => [h, p != null ? p + '%' : 'n.d.']), source: rup(OH.namedNote) } },
  { callout: '**Our read:** an unusually low founder stake for an Indian mid-cap (29%), after years of private-equity ownership and the QIP, and a register dominated by small-cap mutual funds. Small-cap fund flows can move the stock hard in both directions.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professional CEO under the founders, a refreshed board and modest pay; control lapses at a subsidiary',
  blocks: [
    { p: rup(`${C.management.cmd} ${C.management.jmd} ${C.management.ceo} ${C.management.ads} ${C.management.cfo} ${C.management.board} ${C.management.pay}`) },
    { verdicts: [
      ['Audit and accounts', 'Good', 'Deloitte Haskins & Sells; unmodified opinion; exceptional items explained', 'No accounting red flags'],
      ['Internal controls', 'Watch', 'Employee frauds disclosed: ₹1.2 cr at Sansera (Jun-2023 to May-2025), ₹9.1 cr at Fitwel over six years', 'Small, but found late'],
      ['Board', 'Moderate', 'Three new independent directors in 2026 as long-serving ones retire; founders are chairman-MD and joint MD', 'Succession under way'],
      ['Management depth', 'Good', 'Professional CEO (Preetham); separate CEOs for automotive (Rahul Kale) and ADS (Hari Krishnan)', 'Not dependent on the founders day to day'],
      ['Pay', 'Fair', 'CMD and JMD ₹5.5 cr each, CEO ₹4.5 cr (FY26) on ₹324 cr profit', 'Moderate for the profit level'],
      ['Related parties', 'Watch', 'MMRFIC (associate, ~48% fully diluted; ₹55 cr invested; letter of comfort for its bank borrowing) is a deep-tech radar start-up outside the core', 'Small today; capital allocation outside the core to watch'],
      ['Promoter holding', 'Moderate', '29.2%, no pledge; fell 0.9pp in Jun-2026 quarter (no sale disclosure found)', 'Low founder stake'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: AMBER)', source: 'AR FY26 (Board\'s report, note 40, auditors\' reports); shareholding pattern Jun-2026; Q4FY26 and Q1FY27 calls' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n0}} / ₹{{F.eps.1|n0}} / ₹{{F.eps.2|n0}}, 10-20% below the street for FY28-29E',
  blocks: [
    { p: `We build revenue by end use (see the business chapters): Auto-ICE +${BL.iceGrowth.join('% / +')}%; tech-agnostic & xEV +${BL.taxGrowth.join('% / +')}%; ADS +${BL.adsGrowth.join('% / +')}% (₹${n0(bld[0].ads)} / ${n0(bld[1].ads)} / ${n0(bld[2].ads)} cr); other non-auto +${BL.onaGrowth.join('% / +')}%. EBITDA margin ${AS.ebitdaMargin.join('% / ')}% as ADS rises to ~${Math.round(bld[2].adsShare)}% of revenue. Capex ₹${AS.capex.join(' / ')} cr; depreciation ${AS.depRateOnGrossBlock}% of gross block (~₹{{F.dep.0|num}} cr in FY27E); interest ₹${AS.interest.join(' / ')} cr; other income ₹${AS.otherIncome.join(' / ')} cr; tax ${AS.taxRate[0]}%; payout ${AS.payout[0]}%.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (actuals incl. exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'Revenue FY28E', 'Revenue FY29E', 'EBITDA margin FY29E', 'EPS FY27E (₹)', 'EPS FY28E (₹)', 'EPS FY29E (₹)'], rows: [
      ...ST.filter(s => s.revenue).map(s => [`${s.broker} (${X.shortDate(s.date)})`, n0(s.revenue.FY28E), n0(s.revenue.FY29E), `${s.margin.FY29E}%`, s.eps ? n1(s.eps.FY27E) : `~${n1(s.pat.FY27E / 6.24)}`, s.eps ? n1(s.eps.FY28E) : `~${n1(s.pat.FY28E / 6.24)}`, s.eps ? n1(s.eps.FY29E) : `~${n1(s.pat.FY29E / 6.24)}`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', '**{{F.ebitdaMargin.2|pct}}**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**'] },
    ], source: 'Choice and Arihant result notes (13-14 Aug-2026, ₹ mn converted); DSIJ summary of the ICICI Securities note (13-Aug-2026; EPS = PAT ÷ 6.24 cr shares, ours); GAM Research' } },
    { callout: `**Where we differ:** our revenue is 3-9% below the street for FY28-29E (we assume ICE slows to high single digits and ADS grows 50% / 40%, not faster), our margin is in line (~20%), and our depreciation is higher: ₹520-560 cr of capex a year takes it to ~₹{{F.dep.2|num}} cr by FY29E. On Choice's FY28E EPS (₹92.4) our ${MULT.base}x would give ~₹${n0(Math.round(MULT.base * 92.4 / 10) * 10)}; on Arihant's FY29E (₹113.5), ~₹${n0(Math.round(MULT.base * 113.5 / 10) * 10)}. The gap to the share price is the multiple, not our estimates.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
