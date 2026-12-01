// ITC: writes the valuation block (SOTP parts, cross-checks, scenarios) into data/raw/ITC/research/assumptions.json from the
// derivations in ITC.val.js (segment P/Es from listed peer sets) and ITC.own.js (own forward P/E for the P/E cross-check),
// and the built model (Sep-28E PBT for minorities). Run: node src/model.js ITC -> node tools/authoring/ITC.sync.js ->
// node src/model.js ITC. ITC.ctx.js re-derives everything and throws if assumptions.json is out of sync.
// SOTP on P/E (the street's form: ICICI Direct, PL, Emkay, MOSL, Nomura): each segment's Sep-28E EBIT (1/2 FY28E + 1/2 FY29E)
// x (1 - 25.17% tax) x segment P/E; the engine multiplies EBIT, so the stored multiple is P/E x 0.7483.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..'), AF = path.join(ROOT, 'data', 'raw', 'ITC', 'research', 'assumptions.json');
const TAX = 25.17, CONV = 1 - TAX / 100, ITCHL_PX = 164.13, EIH_PX = 301.1, HLV_PX = 6.41, DISC = 0.8;
const STAKE = { itchl: 83.0, eih: 10.0853602, hlv: 5.3413884 }, STRAT_BOOK_MAR26 = 5288.24 + 2758.85 + 30.55 + 0.10 + 0.79;
const NCI_SHARE = 328.68 / 28325.09, ROLL = ['FY28E', 'FY29E', 0.5];
const r4 = x => Math.round(x * 10000) / 10000, r0 = x => Math.round(x);

function build() {
  const { D } = require('./ITC.val');
  const OWN = require('./ITC.own');
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ITC.json'), 'utf8')), F = M.forecast.F, yi = y => F.years.indexOf(y);
  const H = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ITCHOTELS.json'), 'utf8')).forecast.F;
  const sep = a => a[yi('FY28E')] * 0.5 + a[yi('FY29E')] * 0.5;
  const segE = Object.fromEntries(['cig', 'fmcg', 'agri', 'paper', 'oth'].map(k => [k, sep(F.seg[k].adjEbitda)]));
  const AS = JSON.parse(fs.readFileSync(AF, 'utf8'));
  const corp = sep(AS.corporateCosts), pbt = sep(F.pbt), nci = NCI_SHARE * pbt;
  const pe = k => D[k].mult, wPe = c => Object.entries(segE).reduce((t, [k, e]) => t + e * pe(k)[c], 0) / Object.values(segE).reduce((t, e) => t + e, 0);
  const cases = ['base', 'bull', 'bear'], by = f => Object.fromEntries(cases.map(c => [c, f(c)]));
  const assoc = [439, 499, 556], itchlDiv = [1.0, H.dps[0], H.dps[1]].map(d => d * STAKE.itchl); // dividends received a year later
  const undistributed = assoc[0] + assoc[1] + 0.5 * assoc[2] - (itchlDiv[0] + itchlDiv[1] + 0.5 * itchlDiv[2]);
  const seg = (k, name, peerTxt) => ({ name, seg: k, field: 'adjEbitda', year: 'Sep-28E', roll: ROLL, metricLabel: `Sep-28E EBIT x (1 - ${TAX}% tax) x P/E ${pe(k).base}x (bull ${pe(k).bull}x, bear ${pe(k).bear}x)`,
    multiple: by(c => r4(pe(k)[c] * CONV)), pe: pe(k), note: `P/E derived from ${peerTxt} (ITC.val.js); stored multiple = P/E x ${CONV.toFixed(4)} because the metric is pre-tax EBIT.` });
  const parts = [
    seg('cig', 'FMCG - Cigarettes', 'Godfrey Phillips and VST Industries'),
    seg('fmcg', 'FMCG - Others', 'the FMCG peer set x the -27.4% FMCG factor'),
    seg('agri', 'Agri Business', 'LT Foods and KRBL (AWL excluded)'),
    seg('paper', 'Paperboards, Paper & Packaging', 'JK Paper, West Coast Paper and TNPL'),
    seg('oth', 'Others (ITC Infotech, hotel, fresh food)', 'the §7c IT peer set'),
    { name: 'Corporate costs (net of unallocated income)', adj: by(c => -r0(corp * CONV * wPe(c))), metricLabel: `Sep-28E Rs${r0(corp)} cr x (1 - ${TAX}%) x EBIT-weighted segment P/E (${wPe('base').toFixed(1)}x base)`, note: 'Capitalised at the blended segment multiple.' },
    { name: 'Minority interests (Surya Nepal and others)', adj: by(c => -r0(nci * pe('cig')[c])), metricLabel: `Sep-28E minorities Rs${r0(nci)} cr (${(NCI_SHARE * 100).toFixed(2)}% of PBT, FY26) x cigarette P/E`, note: 'Deducted because the segments are valued at 100% (§7c SOTP minorities rule); Surya Nepal is mostly cigarettes.' },
    { name: 'ITC Hotels: 39.85% stake at 30-Sep-2026 market value less 20%', adj: by(() => r0(STAKE.itchl * ITCHL_PX * DISC)), metricLabel: `83.0 cr shares x Rs${ITCHL_PX} x 0.8`, note: 'Listed-stake rule (§7c: BAJAJ-AUTO / M&M precedent).' },
    { name: 'EIH and HLV stakes at 30-Sep-2026 market value less 20%', adj: by(() => r0((STAKE.eih * EIH_PX + STAKE.hlv * HLV_PX) * DISC)), metricLabel: `EIH 10.09 cr shares x Rs${EIH_PX}; HLV 5.34 cr x Rs${HLV_PX}; x 0.8`, note: 'Quoted equity held at fair value through OCI (AR FY26 note 4).' },
    { name: 'Net cash and investments at Sep-28E', netCash: true, roll: ROLL, metricLabel: '1/2 Mar-28E + 1/2 Mar-29E (engine treasury: cash + investments - borrowings)', note: 'Includes strategic stakes at book, removed in the next line.' },
    { name: 'Less: strategic stakes carried at book inside net cash', adj: by(() => -r0(STRAT_BOOK_MAR26 + undistributed)), metricLabel: `Mar-26 book Rs${r0(STRAT_BOOK_MAR26)} cr (equity-method associates incl. ITC Hotels Rs4,645 cr; EIH, HLV at fair value) + undistributed associate profits to Sep-28E Rs${r0(undistributed)} cr`, note: 'Avoids counting ITC Hotels, EIH and HLV twice.' },
  ];
  const ownMult = { base: OWN.mult.base, bull: Math.round(OWN.base.series.map(x => x[2]).sort((a, b) => a - b)[Math.floor(OWN.base.n * 0.75)] * (1 + OWN.FACTOR / 100) * 2) / 2,
    bear: Math.round(OWN.base.series.map(x => x[2]).sort((a, b) => a - b)[Math.floor(OWN.base.n * 0.25)] * (1 + OWN.FACTOR / 100) * 2) / 2 };
  AS.valuation = { method: 'sotp', round: 5, taxForPe: TAX, parts, blend: { round: 5, methods: [
    { key: 'sotp', name: 'Sum of the parts (segment P/E)', method: 'sotp', role: 'primary', why: 'How the street values ITC: 5 of the 6 brokers that disclose a method use a SOTP (ICICI Direct, PL, Emkay, MOSL, Nomura).' },
    { key: 'pe', name: 'P/E (whole company)', method: 'pe', role: 'cross-check', year: 'Sep-28E', roll: ROLL, multiple: ownMult, why: `Own one-year-forward P/E median since Apr-2021 (${OWN.base.median.toFixed(1)}x, EPS before exceptional items, consistent through the demerger) x (1 - 27.4% FMCG factor); bull/bear = own 75th/25th percentiles after the same move.` },
    { key: 'dcf', name: 'DCF', method: 'dcf', role: 'cross-check', why: 'Ten-year FCFF at an 11.3% cost of equity, 5% terminal growth, plus net cash.' } ] } };
  AS.scenarios = {
    bull: { label: 'Bull', narrative: 'Illicit trade stays contained: volumes fall ~4% in FY27 and grow ~4% after, EBIT/stick is restored a quarter early; FMCG-Others compounds at ~13-15% with margins nearing 9%; paper recovers with anti-dumping duty; segment multiples at the top quartile of their peers after the same sector moves.', fadeMarginTo: 31,
      segments: { cig: { growthDelta: 2, marginDelta: 1 }, fmcg: { growthDelta: 2, marginDelta: 0.5 }, agri: { growthDelta: 2, marginDelta: 0.3 }, paper: { growthDelta: 2, marginDelta: 0.5 }, oth: { growthDelta: 2, marginDelta: 0 } } },
    bear: { label: 'Bear', narrative: 'The tax shock feeds illicit trade as after FY13-FY17: volumes fall ~10% in FY27 and barely recover, ITC keeps absorbing tax (EBIT margin 3 points lower); FMCG input inflation lingers; Century Pulp and the paper cycle disappoint; segment multiples at the bottom quartile.', fadeMarginTo: 26,
      segments: { cig: { growthDelta: -4, marginDelta: -3 }, fmcg: { growthDelta: -3, marginDelta: -0.8 }, agri: { growthDelta: -4, marginDelta: -0.5 }, paper: { growthDelta: -4, marginDelta: -1.5 }, oth: { growthDelta: -3, marginDelta: -1 } } },
  };
  return { AS, segE, corp, nci, undistributed, wPe: by(wPe), ownMult };
}
module.exports = { build, TAX, CONV, ITCHL_PX, EIH_PX, HLV_PX, DISC, STAKE, STRAT_BOOK_MAR26, NCI_SHARE };
if (require.main === module) {
  const R = build();
  fs.writeFileSync(AF, JSON.stringify(R.AS, null, 1));
  console.log('wrote valuation:', R.AS.valuation.parts.map(p => `${p.name.slice(0, 22)} ${p.multiple ? p.multiple.base : JSON.stringify(p.adj || 'netCash')}`).join(' | '));
  console.log('segE', R.segE, 'corp', R.corp, 'nci', R.nci.toFixed(0), 'undistributed', R.undistributed.toFixed(0), 'wPe', R.wPe, 'own', R.ownMult);
}
