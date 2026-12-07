// Swan Corp: writes the valuation block of assumptions.json from SWANCORP.hold.js (look-through parts and the
// derived holding-company discount) and, once a model is built, the P/B cross-check multiple from the stock's
// own one-year-forward P/B since Apr-2021. Re-run after changing deep.json / company.json inputs:
//   node tools/authoring/SWANCORP.val.js && node src/model.js SWANCORP
const fs = require('fs');
const path = require('path');
const Hd = require('./SWANCORP.hold');
const ROOT = path.join(__dirname, '..', '..');
const AF = path.join(ROOT, 'data', 'raw', 'SWANCORP', 'research', 'assumptions.json');
const MF = path.join(ROOT, 'data', 'models', 'SWANCORP.json');
const AS = JSON.parse(fs.readFileSync(AF, 'utf8'));
const { now, derived, lngHaircut } = Hd;
const r1 = v => Math.round(v * 10) / 10;
const same = v => ({ base: r1(v), bull: r1(v), bear: r1(v) });
const ltvBear = now.ltv - lngHaircut;
const n0 = v => Math.round(v).toLocaleString('en-IN');

let pb = { base: 0.6, bull: 0.8, bear: 0.4 }, pbNote = 'placeholder until the model is built';
if (fs.existsSync(MF)) {
  const { forwardMedianPb } = require('./valuation-blend');
  const M = JSON.parse(fs.readFileSync(MF, 'utf8'));
  const f = forwardMedianPb('SWANCORP', M), s = f.series.map(x => x[1]).sort((a, b) => a - b);
  const q = p => s[Math.floor(p * (s.length - 1))];
  const half = v => Math.round(v * 20) / 20; // nearest 0.05x
  pb = { base: half(f.median), bull: half(q(0.75)), bear: half(q(0.25)) };
  pbNote = `own one-year-forward P/B since Apr-2021: median ${f.median}x (25th/75th percentile ${q(0.25)}x / ${q(0.75)}x), ${f.series.length} points`;
}

AS.valuation = {
  method: 'sotp', round: 10,
  parts: [
    { name: 'Swan Defence and Heavy Industries: 89.0% at market', adj: same(now.sdhiV), metricLabel: `5.27 cr SDHI shares x 89.90% (Hazel Infra) x 99% (Swan's share of Hazel) x Rs${now.sdhi} (NSE close, 30-Sep-2026)`, note: 'Listed subsidiary at its 30-Sep-2026 close (house rule for listed stakes). SDHI free float ~10%.' },
    { name: "Hazel Infra's interest-free loan to SDHI (Swan's 99%)", adj: same(now.loanV), metricLabel: 'Rs1,711 cr at Mar-26 (SDHI AR FY26 note 14.3) x 99%', note: 'A claim on SDHI that sits outside SDHI\'s equity value; carried at book.' },
    { name: 'Veritas (India): 55.01% at market', adj: same(now.verV), metricLabel: `1.47 cr shares x Rs${now.ver} (BSE, last weekly close 25-Sep-2026)`, note: 'Listed subsidiary (BSE only).' },
    { name: 'Other businesses at attributable book (Mar-26)', adj: { base: r1(now.rest), bull: r1(now.rest), bear: r1(now.rest - lngHaircut) }, metricLabel: `Owners' equity Rs7,536 cr - Swan's share of the shipyard's net assets Rs${n0(now.shipAttr)} cr - 55.01% of Veritas' book Rs1,576 cr; bear: Jafrabad LNG terminal at half of Swan's 63% of Swan LNG's book (-Rs${n0(lngHaircut)} cr)`, note: 'Jafrabad LNG terminal and the former FSRU company (now SDHI preference shares), real estate, textiles, Ignivis trading, net of the group debt and tax provisions that sit in these businesses.' },
    { name: 'Less: holding-company discount', adj: { base: r1(-derived.base / 100 * now.ltv), bull: r1(-derived.bull / 100 * now.ltv), bear: r1(-derived.bear / 100 * ltvBear) }, metricLabel: `Discount x look-through value (base ${derived.base}%, bull ${derived.bull}%, bear ${derived.bear}%)`, note: 'Base: median of Swan\'s own discount at the quarter-ends since SDHI\'s Mar-2026 OFS; bull: the 20% house convention for an operating group; bear: the 30-Sep-2026 level.' },
  ],
  blend: { round: 10, methods: [
    { key: 'sotp', name: 'Sum of the parts', method: 'sotp', role: 'primary', why: 'Swan is a holding company in substance: on 30-Sep-2026 its 89% of SDHI alone was worth more than Swan\'s whole market value, and the standalone company is a small textile business. Valued as the house values holding companies (GODREJIND, GRASIM): stakes at market, other businesses at book, less a discount derived from the stock\'s own history.' },
    { key: 'pb', name: 'P/B on consolidated book', method: 'pb', role: 'cross-check', year: 'Sep-28E', roll: ['FY28E', 'FY29E', 0.5], multiple: pb, why: `Cross-check only: ${pbNote}; bull/bear at the 75th/25th percentiles.` },
  ] },
};
fs.writeFileSync(AF, JSON.stringify(AS, null, 1));
console.log('valuation written: discount', JSON.stringify(derived), 'P/B', JSON.stringify(pb), '| TP base ~', r1(Hd.tpAt(derived.base)));
