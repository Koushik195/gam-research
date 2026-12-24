// IIFL Finance report, part 4: the three entities and the street's SOTP, capital (the parent is the constraint), ROA
// tree, moat, Q1FY27 and guidance, earnings quality.
const X = require('./IIFL.ctx');
const { C, F, EN, G, n0, n1, n2, pc, Q1, F26, fi, price, pbMult, bvSep28, SOTP, sotpPs, sotpMult, moConsMult, MO, RAISED, RAISE, rest27 } = X;
const CG = C.callGuidance, SA = EN.standaloneFy26, HF = EN.hfcFy26, SM = EN.samastaFy26;
const tk = (k, l, f = 'pct') => `{{fin.${k}.${fi(l)}|${f}}}`;
const RY = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];

const subsidiaries = {
  id: 'subsidiaries', nav: 'Three entities & SOTP', kicker: 'Group structure', title: 'Three lenders, one share: the parent earns most of the profit, the housing arm most of the stability',
  blocks: [
    { exhibit: { type: 'table', title: 'The three entities', head: EN.head, rows: EN.rows.map(r => r.map((v, i) => (v == null ? '–' : i === 3 ? n0(v) : i >= 4 && i <= 5 ? n1(v) : i >= 6 ? `${n1(v)}%` : v))), source: 'Q1FY27 presentation p17, p22-23, p29-30, p35-36, p41; Q4FY26 presentation p35. Entity profits do not add to the consolidated total (intra-group items, dividends).' } },
    { p: `In FY26 the parent earned ₹${n0(SA.pat)} cr on interest income of ₹${n0(SA.interestIncome)} cr and off-book income of ₹${n0(SA.offBookIncome)} cr; IIFL Home Finance earned ₹${n0(HF.pat)} cr (~20% of it belongs to outside shareholders); IIFL Samasta earned ₹${n0(SM.pat)} cr after ₹${n0(SM.provisions)} cr of provisions in the microfinance downturn. In Q1FY27 the parent made ₹${n0(EN.rows[0][5])} cr, the housing arm ₹${n0(EN.rows[1][5])} cr and Samasta ₹${n0(EN.rows[2][5])} cr. Management targets mid-teens ROE at the housing arm in about three years and a 2.5-3% ROA at Samasta (Q1 call).` },
    { h: 'The street\'s sum of the parts, on our numbers' },
    { p: `Motilal Oswal (Buy, ₹${MO.tp}, 23-Jul-2026), the only broker whose method we could see, values IIFL as a sum of the parts on Mar-28E book: the parent at 1.6x, the housing arm at 1.5x (on the 80% stake) and Samasta at 1.0x. Its ₹${MO.tp} target is ~${n2(moConsMult)}x its consolidated Mar-28E book of ₹${MO.estimates.bvFY28}. Restating it on our Sep-28E attributable book of ₹${n0(bvSep28)} (keeping its split of book between the entities) gives ₹${n0(sotpPs)} a share, ${n2(sotpMult)}x book.` },
    { exhibit: { type: 'table', title: 'Motilal Oswal\'s SOTP restated on our Sep-28E book', head: ['Entity', 'Stake', 'Share of attributable book', 'P/B (x)', 'Value (₹/share)'], rows: [
      ...SOTP.map(s => [s.name, `${s.stake}%`, `${n0(s.share * 100)}%`, n2(s.mult), n0(s.value)]),
      { hl: true, cells: ['**Total**', '', '100%', `**${n2(sotpMult)}**`, `**${n0(sotpPs)}**`] },
      ['Our P/B target (house rule)', '', '', n2(pbMult), '{{dcf.tp|num}}'],
    ], source: `Motilal Oswal (23-Jul-2026) SOTP: entity values and multiples; book split = value ÷ multiple. GAM Research Sep-28E book. Entity net worth (AOC-1) was not extracted from the Annual Report (gap).` } },
    { callout: `**Why we do not use the SOTP as our target:** none of the parts is listed, so their multiples are judgements, not market prices; the house rule needs the stock's own trading history, which only exists for the consolidated entity. The SOTP is a useful check: at Motilal Oswal's multiples the parts are worth ~${n2(sotpMult)}x attributable book, against our ${pbMult}x. The gap is the "IIFL discount": regulatory history, a holding structure with a minority in the housing arm, and a parent that is short of capital. A listing or stake sale of Samasta or the housing arm (management named a Samasta stake sale as one option on the Q1 call) would test it.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital', kicker: 'Capital', title: `Capital: the group has plenty, the parent does not; an equity raise is likely but not in our base case`,
  blocks: [
    { pair: [
      { type: 'hbar', title: 'Capital adequacy by entity, Jun-2026', unit: 'CRAR (%); regulatory minimum 15%', x: ['IIFL Finance (standalone)', 'IIFL Home Finance', 'IIFL Samasta', 'Group (computed)'], series: [{ name: 'CRAR', values: [Q1.crarSa, Q1.crarHfc, Q1.crarSamasta, Q1.crar], fmt: 'n1' }], labels: 'all', highlight: 'IIFL Finance (standalone)', lines: [{ v: 15, axis: 'x', text: 'Minimum', color: '#b4232a' }], source: 'Q1FY27 presentation p4, p13' },
      { type: 'line', title: 'Equity ÷ AUM: thin, and thinner without a raise', unit: 'Net worth ÷ total AUM at March (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Equity ÷ AUM', ref: 'fin.equityToAum', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Screener.in; GAM estimates (no raise)' },
    ] },
    { p: `The parent's CRAR was ${n1(Q1.crarSa)}% in Jun-2026 (${n1(F26.crarSa)}% in Mar-2026) against a 15% minimum; an analyst on the call put standalone CET1 at 12.24%, with gold loans carrying a 125% risk weight. The subsidiaries are held at cost in the parent, so their surplus capital does not help it. Nirmal Jain on the Q1 call: "we need to fix the capital adequacy issue in the parent company"; parent capital is "kind of at the edge"; "we can raise equity also, we are open... at some reasonable valuations", but "we can still continue for a quarter or 2 more". The options he listed: a QIP, a secondary sale, listing or partial strategic stake sale of Samasta, perpetual debt (Tier 1 up to 50% of equity) and sub-debt, and more co-lending. Shareholders approved an enabling resolution on 24-Jul-2026 with no size attached.` },
    { exhibit: { type: 'table', title: 'What a ₹3,000 cr equity raise would do (sensitivity, not in the base case)', head: ['', 'Base (no raise)', `₹${n0(RAISE)} cr at ₹${n0(price)}`], rows: [
      ['New shares (crore)', '–', n2(RAISED.newShares)],
      ['Sep-28E book per share (₹)', n0(bvSep28), n0(RAISED.bvSep28)],
      ['Sep-28E EPS (₹)', n1(X.epsSep28), n1(RAISED.epsSep28)],
      ['FY28E ROE', '{{F.roe.1|pct}}', `${n1(RAISED.roe28)}%`],
      [`Target at ${pbMult}x Sep-28E book (₹)`, '{{dcf.tp|num}}', n0(RAISED.tp)],
    ], source: 'GAM Research: same engine and assumptions, ₹3,000 cr added in FY27E at the 30-Sep-2026 close' } },
    { callout: `**So what:** a raise at today's price would add to book per share (it is above book) and lower ROE by ~${n1(F.roe[1] - RAISED.roe28)} points; on the P/B method it lifts the target slightly. The real cost of tight parent capital is not dilution but growth: without new Tier 1 capital the parent cannot keep growing its gold book at 30-40% a year, which is why we fade AUM growth to {{F.aumGrowth.2|pct0}} by FY29E.` },
  ],
};

const roaTree = {
  id: 'roatree', nav: 'ROA tree', kicker: 'Returns', title: 'Where the returns come from: a ~10.8% yield on AUM, ~3% of fees, ~3.4% of costs',
  blocks: [
    { exhibit: { type: 'table', title: 'ROA tree (% of average total AUM, incl. off-book)', head: ['', ...RY], rows: [
      ['Interest income (yield on AUM)', ...RY.map(l => tk('yieldOnAum', l))],
      ['Net interest income', ...RY.map(l => tk('nim', l))],
      ['+ Fees & off-book income', ...RY.map(l => tk('feePct', l))],
      ['= Net total income', ...RY.map(l => tk('ntiPct', l))],
      ['− Operating expenses', ...RY.map(l => tk('opexPct', l))],
      ['− Credit cost', ...RY.map(l => tk('creditCost', l))],
      { hl: true, cells: ['**= ROA on AUM (after tax, before minorities)**', ...RY.map(l => tk('roaAum', l))] },
      ['ROA on total assets', ...RY.map(l => tk('roa', l))],
      ['× Leverage (total assets ÷ equity)', ...RY.map(l => tk('assetsToEquity', l, 'n1'))],
      { hl: true, cells: ['**ROE (attributable)**', ...RY.map(l => tk('roe', l))] },
    ], source: 'Company, Screener.in; GAM estimates. FY25 includes the ₹586.5 cr exceptional loss below these lines.' } },
    { p: `Management's 3-year plan (Q1FY27 deck) is a 3.6-3.8% ROA and 18-20% ROE in FY28-29 (its ROA is on on-book assets). Our forecasts get to ROE of {{F.roe.1|pct0}}-{{F.roe.2|pct0}}, inside that range, with ROA on total assets of {{F.roa.1|pct}}-{{F.roa.2|pct}}. The MD expects 40-50bp of post-tax ROA uplift over time, mostly from lower credit cost; we take only part of it.` },
  ],
};

module.exports = { subsidiaries, capital, roaTree, ...require('./IIFL.part4b') };
