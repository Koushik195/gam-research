// Supreme Industries report, part 3: piping; packaging, industrial and consumer; PVC and margins; Supreme Petrochem; moat.
const X = require('./SUPREMEIND.ctx');
const { C, D, SA, SQ, QL, F, AS, AJ, LINES, SF, AC, Q1, n0, n1, n2, MULT, epsSep, shares, splStake, splLess20, splPs, ASSOC } = X;
const B = AJ.build, f26 = SF.FY26;
const tax = 1 - AS.taxRate[1] / 100;
const epsPerPp = F.sales[1] / 100 * tax / F.shares;
const QS = SQ.filter(q => q.pipingReal);
const yrs = ['FY26', ...F.years];

const piping = {
  id: 'seg-piping', nav: 'Plastic piping', kicker: 'Segment', title: 'Piping: volume +14% in FY26 and −15% in Q1FY27; growth bought with price and capacity',
  blocks: [
    { p: `Supreme sold 607,487 tonnes of pipe systems in FY26 (+14%; the industry −9%, per resin makers) for ₹${n0(f26.pipingRev)} cr (+11%) and a segment EBIT of ₹${n0(f26.pipingEbit)} cr (10.3%). CPVC volume rose 38%; DWC drainage 19%. Piping capacity reached ~1 mn tonnes (870,000 a year earlier) with Wavin's three plants (Banmore, Hyderabad, Neemrana; ~71,000 t) and new lines. Q1FY27 piping volume fell ${n1(Q1.seg.pipingVolYoY)}% to ${n0(Q1.seg.pipingVol)} t (April down by more than half, per management) but revenue was flat as realisation rose 18% to ₹${n0(QS.at(-1).pipingReal)}/kg and segment EBIT margin rose to ${n1(Q1.seg.pipingEbitMargin)}%. Management keeps +15-17% for FY27. We model piping volume of ${LINES.map(r => n0(r.pipingVol / 1000)).join(' / ')}k tonnes (+${B.pipingVolGrowth.join('% / +')}%) and realisation of ₹${LINES.map(r => n0(r.pipingReal)).join(' / ')}/kg for FY27-29E: piping revenue ₹${LINES.map(r => n0(r.piping)).join(' / ')} cr.` },
    { pair: [
      { type: 'column', title: 'Piping volume by quarter (thousand tonnes)', unit: 'Thousand tonnes', x: QL, series: [{ name: 'Piping volume', values: SQ.map(q => Math.round(q.pipingVol / 1000)), fmt: 'num' }], labels: 'all', source: 'Motilal Oswal (Apr and Jul 2026)' },
      { type: 'line', title: `Piping realisation ₹120/kg (Q1FY26) to ₹142 (Q1FY27); EBIT margin 7-15%`, unit: '₹/kg and EBIT margin (%)', x: QS.map(q => q.q), series: [{ name: 'Realisation (₹/kg)', values: QS.map(q => q.pipingReal), fmt: 'num' }, { name: 'Segment EBIT margin (%)', values: QS.map(q => q.pipingEbitMargin), fmt: 'n1' }], labels: 'all', source: 'Motilal Oswal (28-Jul-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Our business-line build (FY26 actual, FY27-29E)', head: ['', ...yrs], rows: [
      ['Piping volume (t)', n0(f26.pipingVol), ...LINES.map(r => n0(r.pipingVol))],
      ['Piping realisation (₹/kg)', n0(f26.pipingRev / f26.pipingVol * 1e4), ...LINES.map(r => n0(r.pipingReal))],
      ['Piping revenue (₹ cr)', n0(f26.pipingRev), ...LINES.map(r => n0(r.piping))],
      ['Packaging revenue (₹ cr)', n0(f26.packagingRev), ...LINES.map(r => n0(r.packaging))],
      ['Industrial revenue (₹ cr)', n0(f26.industrialRev), ...LINES.map(r => n0(r.industrial))],
      ['Consumer revenue (₹ cr)', n0(f26.consumerRev), ...LINES.map(r => n0(r.consumer))],
      ['Others (₹ cr)', n0(f26.othersRev), ...LINES.map(r => n0(r.others))],
      { hl: true, cells: ['**Total revenue (₹ cr)**', '**11,218**', ...LINES.map(r => `**${n0(r.total)}**`)] },
      ['Total volume (t)', '753,907', ...LINES.map(r => n0(r.vol))],
    ], source: 'AR FY26; Motilal Oswal; GAM estimates (assumptions.json, checked to model revenue)' } },
    { callout: `**Why it matters:** each 1% of FY28E piping volume is ~₹${n0(LINES[1].piping / 100)} cr of revenue; each ₹1/kg of piping realisation ~₹${n0(LINES[1].pipingVol / 1e4)} cr. Guidance-level growth (+16% in FY27) would add ~${n0(f26.pipingVol * 0.07 / 1000)}k tonnes to our FY27E.` },
  ],
};

const others = {
  id: 'seg-others', nav: 'Packaging, industrial, consumer', kicker: 'Segments', title: 'The other third: higher value per kg, slow volume, steady margins',
  blocks: [
    { p: `Packaging (₹${n0(f26.packagingRev)} cr, 67,347 t, EBIT ${n1(f26.packagingEbit / f26.packagingRev * 100)}%): cross-laminated films, bubble and foam protective packaging, insulation; volume +5% in FY26, −10% in Q1FY27 as buyers deferred orders, realisation +21%. Industrial (₹${n0(f26.industrialRev)} cr, 60,558 t, EBIT ${n1(f26.industrialEbit / f26.industrialRev * 100)}%): mouldings for appliance and auto makers on cost-plus prices, crates and pallets, composite LPG cylinders (0.9-1.0 mn a year, 25-35% used; 60,000 LOI from HPCL); volume −1% in FY26 and −6% in Q1FY27 as OEM demand slowed. Consumer (₹${n0(f26.consumerRev)} cr, 18,513 t, EBIT ${n1(f26.consumerEbit / f26.consumerRev * 100)}%): moulded furniture, volume +4% in FY26, −22% in Q1FY27. uPVC windows started at Kanpur Dehat in Mar-2026 (₹220 cr invested, ₹300-350 cr revenue expected at normal use, UP/NCR only).` },
    { exhibit: { type: 'table', title: 'Volume by segment (tonnes)', head: ['Segment', 'Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27', 'Q1 YoY'], rows: ['packaging', 'industrial', 'consumer'].map(s => [s[0].toUpperCase() + s.slice(1), ...SQ.slice(-5).map(q => n0(q[s + 'Vol'])), `${n1((SQ.at(-1)[s + 'Vol'] / SQ.at(-5)[s + 'Vol'] - 1) * 100)}%`]), source: 'Motilal Oswal (28-Jul-2026)' } },
    { callout: '**Verdict:** these businesses earn 8-17% EBIT margins on two to three times piping\'s value per kg, but they grow slowly (FY26 volume −1% to +5%) and depend on OEM demand and polymer prices. They stabilise the group; they do not drive it. Our build grows them 2-7% a year in volume.' },
  ],
};

const AVG = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].reduce((s, y) => s + X.A.ebitda[X.A.labels.indexOf(y)] / X.A.sales[X.A.labels.indexOf(y)] * 100, 0) / 5;
const pvc = {
  id: 'pvc', nav: 'PVC & margins', kicker: 'The swing factor', title: 'PVC and margins: what moves Supreme\'s profit',
  blocks: [
    { p: 'Supreme carries about two and a half months of stock, mostly resin. When PVC falls, dealers stop buying until prices settle and Supreme sells pipe made from dearer resin: volume and margin fall together (FY23, FY25, 9MFY26, April-2026). When PVC rises, dealers stock up and old inventory is sold at new prices (FY21, Q4FY26). Management will not quantify inventory effects every quarter, but the record is clear: a ≥₹150 cr loss in FY25 is about 1.4 points of margin. Over a full cycle the effects roughly cancel; that is why we forecast the FY22-FY26 average margin.' },
    { pair: [
      { type: 'line', title: 'EBITDA margin by year: 20% (FY21) to 13-15%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA per kg by quarter: ₹16-27', unit: '₹ per kg', x: QL, series: [{ name: 'EBITDA/kg', values: SQ.map(q => Math.round(q.ebitda / q.vol * 1e5) / 10), fmt: 'n1' }], labels: 'all', min: 0, source: 'Screener.in; company volumes' },
    ] },
    { callout: `**Sensitivity:** each point of EBITDA margin in FY28E is ~₹${n0(F.sales[1] / 100)} cr of EBITDA, ~₹${n2(epsPerPp)} of EPS and ~₹${n0(epsPerPp * MULT.base)} a share at our ${MULT.base}x. Our ${AS.ebitdaMargin.join(' / ')}% for FY27-29E equals the FY22-FY26 average (${n1(AVG)}%) and sits inside FY27 guidance (14-14.5%).` },
  ],
};

const associate = {
  id: 'associate', nav: 'Supreme Petrochem', kicker: 'Associate', title: `Supreme Petrochem: ~${Math.round(ASSOC[0] / F.pat[0] * 100)}% of FY27E profit, worth ₹${n0(splStake)} cr at market`,
  blocks: [
    { p: `Supreme owns 5.79 crore shares (30.78%) of Supreme Petrochem (SPL), which makes polystyrene, expandable polystyrene, ABS and compounds at Nagothane (Maharashtra) and near Chennai; M.P. Taparia chairs it. SPL's profit is cyclical: ₹477 cr (FY21), ₹663 cr (FY22), ₹498 cr (FY23), ₹346 cr (FY24), ₹391 cr (FY25), ₹327 cr (FY26), then ₹236 cr in Q1FY27 alone (Screener, standalone). Supreme books 30.78% of it as 'share of profit of associate' (₹120 cr FY25, ₹101 cr FY26, ₹73 cr Q1FY27) but receives only the dividend (₹58 cr in FY26; ₹46 cr due in FY27 on the ₹8 final dividend). A first 70,000 TPA ABS line started in Sep-2025 and EPS capacity rose to 115,000 TPA in Apr-2026 (AR FY26). We forecast SPL profit of ₹${AJ.associate.splPat.join(' / ')} cr for FY27-29E, so Supreme's share is ₹${ASSOC.map(n0).join(' / ')} cr.` },
    { exhibit: { type: 'table', title: 'What the stake is worth', head: ['', '₹ crore', '₹ per Supreme share'], rows: [
      ['Book value (equity method), Mar-2026', '734', n0(AC.carrying / shares)],
      ['Market value at Mar-2026 (AR)', n0(AC.marketValueMar26), n0(AC.marketValueMar26 / shares)],
      [`Market value at 30-Sep-2026 (₹${AC.price30Sep} a share)`, n0(splStake), n0(splStake / shares)],
      { hl: true, cells: ['**Less 20% (house rule for listed stakes in a SOTP)**', `**${n0(splLess20)}**`, `**${n0(splPs)}**`] },
      ['HSIE: less 30%', n0(splStake * 0.7), n0(splStake * 0.7 / shares)],
    ], source: 'AR FY26 note 6; NSE close 30-Sep-2026; HSIE (3-Jul-2026)' } },
    { callout: `**How we treat it:** five of the six brokers that disclose a method value Supreme on consolidated EPS, so SPL's share stays in our EPS and is valued at the group multiple; ${MULT.base}x on FY28E's ₹${n0(ASSOC[1])} cr is ~₹${n0(MULT.base * ASSOC[1] / shares)} a share, close to the stake's market value less 20%. HSIE's sum of the parts is our sensitivity row. Either way, ~₹${n0(splPs)}-${n0(splStake / shares)} of the share price is a styrenics stake, not pipes.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale and reach, no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(r => [r.source, r.evidence, `**${r.verdict}**`]), source: 'AR FY26; company calls; Screener.in; GAM Research' } },
    { callout: '**Honest verdict:** Supreme\'s advantage is cost and reach: the most plants, the widest range and a balance sheet that lets it build ahead of demand. That wins share, not price. There is no moat in the product (a PVC pipe is a commodity) and none in raw materials. Returns of 21-42% ROCE are high for a processor, but they have halved since FY21.' },
  ],
};

module.exports = { piping, others, pvc, associate, moat };
