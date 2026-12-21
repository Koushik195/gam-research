// Container Corporation of India report, part 3: EXIM, domestic, the land licence fee and unit economics, and the moat scorecard.
const X = require('./CONCOR.ctx');
const { C, F, AJ, n0, n1, sa, sq, SA, SQ, LLF, QS, build } = X;
const MS = C.marketShareFY26, GM = C.guidanceMay26, CL = C.q1fy27.call;
const FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], QL = SQ.map(q => q.q);
const yoy = (a, p) => `${a >= p ? '+' : '−'}${Math.abs((a / p - 1) * 100).toFixed(1)}%`;

const exim = {
  id: 'exim', nav: 'EXIM', kicker: 'Segment: EXIM', title: `EXIM: ${n1(sa('FY26').eximEbitPct)}% margin and ~90% of segment profit; volumes +8% a year, revenue per box down ~3% a year`,
  blocks: [
    { p: `EXIM handling rose from ${n0(sa('FY22').eximTeuK)}k TEUs (FY22) to ${n0(sa('FY26').eximTeuK)}k (FY26) and ${n0(sq('Q1FY27').eximTeuK)}k in Q1FY27 (${yoy(QS.eximTeu, QS.eximTeuQ1FY26)} y/y). Segment profit margin (after depreciation and the land fee) has held at 22-24% for five years: ${FYS.map(y => `${y} ${n1(sa(y).eximEbitPct)}%`).join(', ')}. Revenue per TEU fell to ₹${n0(QS.eximRealisation)} in Q1FY27 (${yoy(QS.eximRealisation, QS.eximRealisationQ1FY26)} y/y), the lowest since FY12 according to MOSL, on shorter leads, weak scrap imports and competition. Originating EXIM volume (boxes CONCOR loads, rather than handles) was only ${n0(GM.originatingFY26.exim)} TEUs in FY26, ~13% of handled volume. CONCOR's EXIM share fell from ${MS.eximFY25}% to ${MS.exim}% in FY26 and recovered to 54.0% in Q1FY27; at Mundra it is ${MS.mundraShare}% (34% in Jun-2026), where private operators compete on price.` },
    { pair: [
      { type: 'column', title: 'EXIM EBIT margin by quarter: 21-27%', unit: 'EXIM segment EBIT margin (%, standalone)', x: QL, series: [{ name: 'EXIM EBIT margin', values: SQ.map(q => q.eximEbitPct), fmt: 'pct' }], labels: 'all', source: 'MOSL 27-Jul-2026 Exhibit 3 (company segment results)' },
      { type: 'line', title: 'EXIM revenue per TEU: ₹14,384 → ₹13,409 in a year', unit: '₹ per TEU (standalone)', x: QL, series: [{ name: 'EXIM', values: SQ.map(q => q.eximRealisation), fmt: 'num' }], labels: 'all', source: 'MOSL 27-Jul-2026 Exhibit 4' },
    ] },
    { p: `**Our forecast.** EXIM handling +${AJ.build.eximVolGrowth.join('% / +')}% (FY27-29E) and revenue per TEU ${AJ.build.eximRealGrowth.map(x => (x >= 0 ? '+' : '') + x).join('% / ')}%, giving EXIM revenue of ₹${build.map(x => n0(x.e)).join(' / ')} cr. ${AJ.build._eximVolWhy.replace(/Rs ?(?=\d)/g, "₹")}` },
  ],
};

const domestic = {
  id: 'domestic', nav: 'Domestic', kicker: 'Segment: Domestic', title: `Domestic: volumes +14% a year since FY22, but the margin fell to ${n1(sa('FY26').domEbitPct)}% and was 0.2% in Q4FY26`,
  blocks: [
    { p: `Domestic handling rose from ${n0(sa('FY22').domTeuK)}k TEUs (FY22) to ${n0(sa('FY26').domTeuK)}k (FY26), but revenue per TEU fell from ₹${n0(sa('FY23').domRealisation)} (FY23) to ₹${n0(sa('FY26').domRealisation)} (FY26) and ₹${n0(QS.domRealisation)} in Q1FY27 (${yoy(QS.domRealisation, QS.domRealisationQ1FY26)} y/y). The margin peaked at ${n1(sa('FY24').domEbitPct)}% (FY24) and fell to ${n1(sa('FY26').domEbitPct)}%: in Q4FY26 domestic EBIT was ₹1.7 cr (0.2%) as gunny-bale and Morbi tile traffic was disrupted and empty boxes ran back from East India. Q1FY27 recovered to ${n1(sq('Q1FY27').domEbitPct)}%. Management's growth plan is bulk cement in tank containers (MoUs with UltraTech and Adani Cement for 1,00,000 t a month each; 2,000 more tank containers ordered; a ~1 mt a year contract with a 'Maharatna' customer expected in August) and it raised FY27 domestic volume guidance from 15% to 25%. JM Financial's critique is that domestic growth in cement and fly ash adds little EBITDA because domestic profitability is low.` },
    { pair: [
      { type: 'column', title: 'Domestic EBIT margin by quarter: 0.2-8.3%', unit: 'Domestic segment EBIT margin (%, standalone)', x: QL, series: [{ name: 'Domestic EBIT margin', values: SQ.map(q => q.domEbitPct), fmt: 'pct' }], labels: 'all', source: 'MOSL 27-Jul-2026 Exhibit 3' },
      { type: 'column', title: 'Domestic segment profit: FY24 peak, halved by FY26', unit: '₹ crore (consolidated segment result)', x: ['FY21', ...FYS], series: [{ name: 'Domestic segment profit', values: ['FY21', ...FYS].map(y => Math.round(sa(y).domEbit)), fmt: 'num' }], labels: 'all', source: 'AR FY22, FY24, FY26 consolidated segment notes' },
    ] },
    { p: `**Our forecast.** Domestic handling +${AJ.build.domVolGrowth.join('% / +')}% with revenue per TEU ${AJ.build.domRealGrowth.map(x => (x >= 0 ? '+' : '') + x).join('% / ')}%, giving domestic revenue of ₹${build.map(x => n0(x.d)).join(' / ')} cr. We do not model the 25% guidance: Q1 was +${n1((QS.domTeu / QS.domTeuQ1FY26 - 1) * 100)}%, and cement in tank containers is lower-yield traffic.` },
  ],
};

const llfRows = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const economics = {
  id: 'economics', nav: 'Land fee & unit economics', kicker: 'Cost structure', title: `Where the money goes: Railways takes ~60% of revenue in haulage and land fee; the fee (₹${n0(LLF.FY26)} cr) is still "not final"`,
  blocks: [
    { p: `In FY26 CONCOR paid Railways ₹${n0(C.related.railFreightFY26)} cr in rail freight (haulage) and booked ₹${n0(LLF.FY26)} cr of land licence fee (after netting ~₹39 cr of past provisions). The fee was ₹${n0(LLF.FY22)} cr in FY22, ₹${n0(LLF.FY23)} cr in FY23, ₹${n0(LLF.FY24)} cr in FY24 (after a ₹${n0(LLF.FY24writeBack)} cr write-back), ₹${n0(LLF.FY25)} cr in FY25, ₹${n0(LLF.Q4FY26)} cr in Q4FY26 (low) and ₹${n0(LLF.Q1FY27)} cr in Q1FY27, a run-rate of ~₹450 cr a year. The policy (6% of market value, +7% a year, Master Circular of 4-Oct-2022) is set by Railways; CONCOR books it on its own valuation of each land parcel. The auditors point to this every year: "payment of Land License Fee ... on the basis of company assessment ... is not final. In view of the uncertainty of the lease terms, No Right of Use (ROU) has been assessed as required under Ind AS 116." Management notes that some Railway divisions have raised demand letters "not in line with the IR's policy, particularly in terms of applicable industrial land rate". Contingent liabilities including these demands rose from ₹${n0(LLF.contingentFY24)} cr (Mar-24) to ₹${n0(LLF.contingentFY26)} cr (Mar-26).` },
    { pair: [
      { type: 'column', title: 'Land licence fee booked: ₹340-400 cr a year; Q1FY27 run-rate ~₹450 cr', unit: '₹ crore (standalone)', x: [...llfRows, 'Q1FY27 ×4'], series: [{ name: 'Land licence fee', values: [...llfRows.map(y => Math.round(LLF[y])), LLF.Q1FY27 * 4], fmt: 'num' }], labels: 'all', source: 'AR FY22 note 50, AR FY24 note 30, AR FY26 note 30; MOSL 27-Jul-2026 (Q1FY27)' },
      { type: 'column', title: 'Contingent liabilities (incl. land-fee demands) up 74% in two years', unit: '₹ crore (standalone)', x: ['Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Contingent liabilities', values: [LLF.contingentFY24, LLF.contingentFY25, LLF.contingentFY26].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY24, AR FY26 (contingent liabilities note)' },
    ] },
    { p: `**Unit economics.** Q1FY27 segment EBIT per TEU was ₹${n0(QS.eximEbit * 1e7 / QS.eximTeu)} in EXIM and ₹${n0(QS.domEbit * 1e7 / QS.domTeu)} in domestic (standalone; our arithmetic from MOSL's tables). Rail freight margin (revenue less haulage on the rail leg) improved from ${CL.railFreightMarginPct[0]}% to ${CL.railFreightMarginPct[1]}% and empty running fell (${CL.emptyRunning}). Double-stacking lowers cost because the upper box pays half haulage; management will pass part of that to customers through a lower tariff for light cargo now on road. Each 1% of revenue lost to price costs ~₹${n0(F.sales[1] * 0.01)} cr of FY28E EBITDA (~${n1(F.sales[1] * 0.01 / F.ebitda[1] * 100)}% of it) because haulage, land and terminal costs do not fall with price.` },
    { callout: '**Why it matters for the valuation:** the land fee is the one cost CONCOR cannot negotiate and cannot see the end of. We model it inside a 21-22% EBITDA margin at roughly today\'s run-rate. If Railways\' divisional demands were upheld, the extra cost would come straight off EBITDA; the size is not disclosed beyond the ₹2,345 cr contingent figure, which also covers other claims.' },
  ],
};

const moatRows = [
  ['Network and terminals', `${C.fleet.locations} terminals and operating locations, ~${C.fleet.rakes} rakes, ${n0(C.fleet.containers)} containers; targets 500 rakes, 70,000 containers and 100 terminals by 2028`, 'Real, but replicable by well-funded private operators at the ports that matter', 'Moderate'],
  ['Market share', `${MS.overall}% of rail containers in FY26 (${MS.overallFY25}% in FY25); Mundra ${MS.mundraShare}%`, 'Leader, losing ~1 point a year; share is bought with price', 'Moderate'],
  ['Pricing power', `Revenue per TEU down every year since FY22; Q1FY27 EXIM −7%, domestic −9% y/y`, 'None visible', 'Weak'],
  ['Cost position', 'Same haulage tariff as private operators; land on licence from the parent at a fee that is not final', 'No structural cost advantage; land fee is a disadvantage vs owned private terminals', 'Weak'],
  ['Balance sheet', `₹${n0(X.cashMar26)} cr of cash and deposits, no financial debt`, 'Can fund rakes, terminals and price competition for years', 'Strong'],
  ['Parentage', 'Owned by the Ministry of Railways, which also sets haulage and land fees', 'Access and DFC priority vs the risk of policy set by its own parent', 'Mixed'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: scale and a strong balance sheet, but no pricing power; narrow and narrowing',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'So what', 'Verdict'], wide: [1, 2], rows: moatRows.map(r => [r[0], r[1], r[2], `**${r[3]}**`]), source: 'AR FY26; Q4FY26 call (26-May-2026); MOSL 27-Jul-2026; GAM Research' } },
    { callout: `**Honest verdict:** ${X.D.moat.verdict} The DFC helps every rail operator on the corridor, not only CONCOR.` },
  ],
};

module.exports = { exim, domestic, economics, moat };
