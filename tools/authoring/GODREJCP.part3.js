// GCPL report, part 3: one chapter per geography (India, Indonesia, Africa/USA/Middle East, Latin America & others).
const X = require('./GODREJCP.ctx');
const { C, F, AS, n0, n1, fy24, fy25, fy26, SQ, SEGF, YRS, segMargin, segCagr, histM, NS, Q1 } = X;
const SEG = Object.fromEntries(AS.segments.map(s => [s.key, s]));
const NSK = { in: 'standalone', id: 'indonesia', af: 'gaum', ot: 'latam' }, QK = { in: 'inNs', id: 'idNs', af: 'afNs', ot: 'otNs' }, MK = { in: 'mIn', id: 'mId', af: 'mAf', ot: 'mOt' };
const yoyQ = k => SQ.slice(4).map((q, i) => [q.q, Math.round((q[QK[k]] / SQ[i][QK[k]] - 1) * 1000) / 10]);
const nsCagr = k => (Math.pow(NS[NSK[k]][5] / NS[NSK[k]][0], 1 / 5) - 1) * 100;
const segCharts = (k, name) => ({ pair: [
  { type: 'column', title: `${name}: ₹${n0(fy26[`${k}Rev`])} cr in FY26, ₹${n0(SEGF[k].revenue[2])} cr in FY29E (${n1(segCagr(k))}% a year)`, unit: 'Revenue from operations after inter-segment eliminations (₹ crore); FY24 old revenue basis, FY25-26 restated; FY27-29E = GAM', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Revenue', values: [fy24[`${k}Rev`], fy25[`${k}Rev`], fy26[`${k}Rev`], ...SEGF[k].revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY25-26 note 51; GAM' },
  { type: 'column', title: `${name}: net-sales growth and operating margin by quarter`, unit: 'YoY growth of restated net sales (%) and operating EBITDA margin after adjusting royalty and business-support charges (%)', x: yoyQ(k).map(x => x[0]), series: [{ name: 'Sales growth', values: yoyQ(k).map(x => x[1]), fmt: 'pct' }, { name: 'Operating margin', values: SQ.slice(4).map(q => q[MK[k]] ?? null), fmt: 'pct' }], labels: 'all', source: 'GCPL decks: Q4FY26 restated quarterly net sales; Q1FY26-Q1FY27 margins (Q1FY26 margin on the old basis)' },
] });
const segTable = k => ({ exhibit: { type: 'table', title: 'History and our assumptions', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
  ['Net-sales growth (restated basis)', `${n1((NS[NSK[k]][3] / NS[NSK[k]][2] - 1) * 100)}%`, `${n1((NS[NSK[k]][4] / NS[NSK[k]][3] - 1) * 100)}%`, `${n1((NS[NSK[k]][5] / NS[NSK[k]][4] - 1) * 100)}%`, ...SEG[k].growth.map(g => g + '%')],
  ['Segment margin (AR segment result ÷ revenue)', `${n1(histM(fy24, k))}%`, `${n1(histM(fy25, k))}%`, `${n1(histM(fy26, k))}%`, ...YRS.map((_, i) => `${n1(segMargin(k, i))}%`)],
], source: 'Q4FY26 deck (restated net sales FY21-26; FY24 a company estimate); AR FY25-26 note 51 (FY24 margin on the old basis); GAM (assumptions.json)' } });
const QS = Q1.segments;

const india = {
  id: 'india', nav: 'India', kicker: 'Geography', title: `India (61% of revenue): volumes up 7-9%, speedboats at ${Q1.speedboatsPctStandalone.Q1FY27}% of sales and the first HI share gain in a decade; margins the problem`,
  blocks: [
    { p: `India net sales compounded ${n1(nsCagr('in'))}% a year from FY21 to FY26 (₹${n0(NS.standalone[0])} cr to ₹${n0(NS.standalone[5])} cr, incl. ~₹500 cr a year of Raymond brands from May-2023). Home Care is household insecticides (the largest category), air fresheners, Fab liquid detergent and Spic toilet cleaner (pan-India from Apr-2026); Personal Care is soaps and body wash, hair colour, deodorants and perfumes (Park Avenue, KS), KamaSutra and Muuchstac. Q1FY27 net sales grew ${QS.in.g}% (Home Care +${QS.in.hcG}%, Personal Care +${QS.in.pcG}%) with ${QS.in.uvg}% volume growth despite a dry June that hit insecticides (fill rates for LPG-based aerosols fell 20-25%). Incense sticks, now the largest branded stick, drove the first overall HI share gain in about ten years; soap volumes turned positive; the ₹15 hair-colour crème became the most widely distributed hair-colour pack. Weak spots: liquid vaporisers after the 2024 RNF launch (the chairperson: "has not met our high ambitions") and deodorants, where "market restructuring actions" are under way. Operating margin was ${QS.in.m}% against a normative 24-26%.` },
    segCharts('in', 'India'),
    segTable('in'),
    { callout: `**Our view:** ${SEG.in.growth.join('% / ')}% growth (volume ~8%, price fading from ~5% to ~2%, less ~1.5% of destocking in FY27) at a segment margin of ${SEG.in.marginPct.join('% / ')}%. The new CEO is correcting ₹125-150 cr of distributor inventory over Q2-Q4FY27 (our reading: earlier sell-in left too much stock with distributors) and adding media and R&D. India decides the stock: each 1pp of India margin in FY28E is ~₹113 cr of EBITDA (~₹0.8 of EPS).` },
  ],
};

const indonesia = {
  id: 'indonesia', nav: 'Indonesia', kicker: 'Geography', title: 'Indonesia (12%): two lost years of price competition, then 10% volume growth in Q1FY27 on a low base and an El Nino lift',
  blocks: [
    { p: `Indonesia net sales were ₹${n0(NS.indonesia[0])} cr in FY21 and ₹${n0(NS.indonesia[5])} cr in FY26 (${n1(nsCagr('id'))}% a year). GCPL leads household insecticides (HIT) and sells air care (Stella), shampoo hair colour and baby care, largely through modern and general trade. FY26 sales fell in three of four quarters (−5%, −7%, −2%, then +3%, restated) as competitors cut prices, the macro slowed and GCPL changed a distribution arrangement (−2 to −4%). Q1FY27 grew ${QS.id.g}% in rupees (${QS.id.cc}% in constant currency) with ${QS.id.uvg}% volume growth: a weak base, El Nino (hotter and wetter, good for insecticides), more media behind Stella air care and a better macro. Management's steady state is mid-single-digit volume and high-single-digit value growth. Margins are steady (operating 19-28% by quarter; Q4 is seasonally strong around Lebaran).` },
    segCharts('id', 'Indonesia'),
    segTable('id'),
    { callout: `**Our view:** ${SEG.id.growth.join('% / ')}% growth at a ${SEG.id.marginPct[0]}% segment margin. Indonesia is profitable and cash-generative (it holds deposits that earned ₹81 cr of interest in FY26), but it has not grown for five years in rupees. The El Nino lift is a FY27 event; we do not extrapolate it.` },
  ],
};

const gaum = {
  id: 'gaum', nav: 'Africa, USA & Middle East', kicker: 'Geography', title: `Africa, USA & Middle East (21%): a restructured business growing ${QS.af.cc}% in constant currency and ${QS.af.g}% in rupees; margins up from ~9% to ~15% on management's basis`,
  blocks: [
    { p: `GAUM was ₹${n0(NS.gaum[3])} cr of net sales in FY24, fell to ₹${n0(NS.gaum[4])} cr in FY25 after GCPL sold East Africa (Tanzania) and the Kenya dry-hair business and African currencies devalued (the AR cites devaluation behind the FY24 impairment), and recovered to ₹${n0(NS.gaum[5])} cr in FY26 (+23%; constant currency +29%, +15%, +8%, +6% by quarter). The core is hair fashion (braids and extensions) and wet hair care across Nigeria, South Africa, Kenya and others, plus Strength of Nature (ethnic hair care) in the US. Under Aasif Malbari GCPL cut costs, fixed governance and "wasted cost" in hair extensions, doubled media and launched air fresheners, which reached a double-digit share in South Africa within six months; FMCG was ~50% of GAUM in FY26 and should give ~75% of growth. Q1FY27: +${QS.af.g}% in rupees, +${QS.af.cc}% constant currency, ${QS.af.uvg}% volume, EBITDA +${QS.af.eg}%, operating margin ${QS.af.m}% (currency strength "hits margins"). The AR segment margin (12.7% FY26, 19.3% FY25) includes intra-group royalty flows and is not a clean guide.` },
    segCharts('af', 'Africa, USA & ME'),
    segTable('af'),
    { callout: `**Our view:** ${SEG.af.growth.join('% / ')}% growth in rupees at ${SEG.af.marginPct.join('% / ')}% (AR basis). FY27 is flattered by currency: management expects the translation gain to fade late in H2, and African currency devaluation was one reason for the ₹1,391 cr FY24 impairment. Africa is the swing factor in both our bull and bear cases, and Strength of Nature's US hair-relaxer litigation sits inside this segment.` },
  ],
};

const latam = {
  id: 'latam', nav: 'Latin America & others', kicker: 'Geography', title: 'Latin America & others (6%): Argentina and Chile, hyperinflation accounting and restructuring; air care is working',
  blocks: [
    { p: `Net sales grew from ₹${n0(NS.latam[0])} cr (FY21) to ₹${n0(NS.latam[5])} cr (FY26). Argentina is a hyperinflationary economy (FY25 finance cost included a ₹27 cr monetary loss) and rupee growth swings with the peso; Chile was restructured in FY25. FY26 restructuring costs (₹81 cr across Latin America, Africa and India) sit in exceptional items, and Q4FY26 margin was 2.4% on one-time costs. Q1FY27 grew ${QS.ot.g}% (${QS.ot.cc}% constant currency) at an ${QS.ot.m}% operating margin; air care is succeeding in Argentina and Chile.` },
    segCharts('ot', 'LatAm & others'),
    { callout: `**Our view:** ${SEG.ot.growth.join('% / ')}% growth at an ${SEG.ot.marginPct[0]}-${SEG.ot.marginPct[2]}% segment margin. Small, volatile and not central to the thesis.` },
  ],
};

module.exports = { india, indonesia, gaum, latam };
