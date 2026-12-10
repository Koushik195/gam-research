// Carborundum Universal report, part 3: one chapter per segment (Abrasives, Ceramics, Electrominerals), the overseas
// portfolio (VAW, Rhodius, Awuko, Foskor) and the moat scorecard.
const X = require('./CARBORUNIV.ctx');
const { C, D, F, n0, n1, SA, SQ, QL, AS, Q1 } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const yrs = SA.map(a => a.fy), Y3 = ['FY27E', 'FY28E', 'FY29E'];
const segAs = key => AS.segments.find(s => s.key === key);
const fc = key => ({ rev: F.seg[key].revenue, pbit: F.seg[key].adjEbitda });
const segTable = (key, name) => ({ exhibit: { type: 'table', title: `${name}: history and our forecast (₹ crore)`, head: ['', ...yrs.slice(-3), ...Y3], rows: [
  ['Revenue', ...SA.slice(-3).map(a => n0(a[key + 'Rev'])), ...fc(key).rev.map(n0)],
  ['Segment PBIT', ...SA.slice(-3).map(a => n0(a[key + 'Pbit'])), ...fc(key).pbit.map(n0)],
  { hl: true, cells: ['**PBIT margin**', ...SA.slice(-3).map(a => `**${a[key + 'Margin']}%**`), ...segAs(key).marginPct.map(m => `**${m}%**`)] },
], source: 'AR FY24, FY26 (segment tables); GAM estimates' } });
const qPair = (key, name, max) => ({ pair: [
  { type: 'column', title: `${name}: quarterly revenue`, unit: '₹ crore', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => Math.round(q[key + 'Rev'])), fmt: 'num' }], labels: 'all', source: 'Quarterly results (consolidated segment tables)' },
  { type: 'line', title: `${name}: quarterly PBIT margin`, unit: 'Segment result ÷ revenue (%)', x: QL, series: [{ name: 'PBIT margin', values: SQ.map(q => q[key + 'Margin']), fmt: 'pct' }], labels: 'all', min: 0, max, source: 'Quarterly results' },
] });

const abrasives = {
  id: 'abrasives', nav: 'Abrasives', kicker: 'Segment', title: 'Abrasives: a 15% margin business in India diluted to 4% by Germany; guidance of 9.5-10% needs the closure of Awuko and a better Rhodius',
  blocks: [
    { p: rup(`Abrasives is ${Math.round(SA.at(-1).abRev / (SA.at(-1).abRev + SA.at(-1).ceRev + SA.at(-1).emRev) * 100)}% of segment revenue. In India it earned a 15.3% PBIT margin in FY26 (16.1% in FY25) on sales of Rs1,270 cr (+6.2%); consolidated it earned 4.3% because Rhodius lost ~Rs45 cr and Awuko Rs75 cr (Q4FY26 call). In Q1FY27 consolidated sales rose 20.1% to Rs${n0(Q1.abRev)} cr (Rhodius +18% in euro; standalone +14.7% on volume), but standalone margin fell to 10.4% as oil-linked resins and fuel added ~Rs16 cr of cost after the US-Iran conflict; the consolidated 6.5% includes a Rs25 cr one-off gain at Sterling Abrasives (2.4% without it). Management keeps its 9.5-10% FY27 margin guidance excluding Awuko. ${segAs('ab')._why.split('. ').slice(-1)[0]}`) },
    segTable('ab', 'Abrasives'),
    qPair('ab', 'Abrasives', 12),
    { callout: rup(`**Our assumption:** ${segAs('ab')._marginWhy.split('. ').slice(-2).join('. ')} We are below guidance in FY27E because Q1 started at ~2-3% underlying.`) },
  ],
};

const ceramics = {
  id: 'ceramics', nav: 'Ceramics', kicker: 'Segment', title: 'Ceramics: the profit engine, with guidance raised to 23-25% growth; new semiconductor and aerospace lines cost money first',
  blocks: [
    { p: rup(`Ceramics is the smallest segment by revenue (Rs${n0(SA.at(-1).ceRev)} cr in FY26) but earned ${Math.round(SA.at(-1).cePbit / (SA.at(-1).abPbit + SA.at(-1).cePbit + SA.at(-1).emPbit) * 100)}% of segment PBIT. Its margin fell from 26.5% (FY24) to 20.2% (FY26) as new lines for semiconductor-equipment parts, aerospace and defence were set up before revenue, and as wear ceramics were slow. Q1FY27 revenue rose 16.5% to Rs${n0(Q1.ceRev)} cr at a 21.3% margin; management raised FY27 growth guidance from 15-15.5% to 23-25% on engineered ceramics, metallised cylinders and SOFC ceramics, mostly exports, and expects to be at the "higher end" of its 20.5-21% margin range (Q1FY27 call). Semiconductor-equipment parts are "very small" this year, AMB/DBC substrates start in FY28, and the programme peaks around FY30.`) },
    segTable('ce', 'Ceramics'),
    qPair('ce', 'Ceramics', 32),
    { callout: rup(`**Our assumption:** ${segAs('ce')._why.split('. ').slice(-1)[0]} Margin ${segAs('ce').marginPct.join('% / ')}%. Management does not split the guidance by product, so the size of each new line is unknown.`) },
  ],
};

const emd = {
  id: 'emd', nav: 'Electrominerals', kicker: 'Segment', title: 'Electrominerals: Indian exports doubled while Russia shrank and South Africa failed',
  blocks: [
    { p: rup(`Electrominerals had revenue of Rs${n0(SA.at(-1).emRev)} cr in FY26 at a 5.6% PBIT margin (16.9% in FY23). Three moving parts: (1) standalone EMD grew 11% to Rs906 cr with PBIT +31%; exports doubled to ~33% of sales and are heading to ~40% (EU anti-dumping on Chinese grains, treated grains); Q1FY27 standalone sales +33%; (2) VAW Russia's sales fell 35% in roubles in FY26 after the US SDN listing and its PBT fell from RUB1.7 bn to RUB617 mn, though it "continues to be profitable"; (3) Foskor Zirconia lost ZAR77 mn and is being exited (Q4FY26 call). Excluding Foskor, the FY26 margin was 9.1%; guidance is 9-9.5% for FY27 with sales +9-10% ex-Foskor.`) },
    segTable('em', 'Electrominerals'),
    qPair('em', 'Electrominerals', 18),
    { callout: rup(`**Our assumption:** ${segAs('em')._marginWhy.split('. ').slice(-1)[0]} Aspiration 2030 aims to cut "core" commodity grains from 85% to 55-60% of the business by 2030 (treated, zirconia-based and "transformational" products such as high-purity SiC); we put nothing for those plans in our numbers beyond FY29E margins of 10%.`) },
  ],
};

const overseas = {
  id: 'overseas', nav: 'Overseas & Russia', kicker: 'Overseas portfolio', title: 'The overseas portfolio: two units closing, one sanctioned, one loss-making',
  blocks: [
    { exhibit: { type: 'table', title: 'Principal subsidiaries and associates', head: ['Entity', 'Stake', 'What and how it is doing'], wide: [2], rows: C.subsidiaries.map(r => r.map(rup)), source: 'AR FY26 notes 15 and 33; Q4FY26 and Q1FY27 calls' } },
    { p: rup('**VAW Russia** is the big one: Rs1,191 cr of assets (incl. Rs164 cr of goodwill), 22.5% of group assets and a key audit matter (AR FY26). After the US added VAW to the OFAC SDN list in Jan-2025, CUMI impaired Rs104 cr of VAW balances held abroad, and VAW now sells mostly within Russia; Rs297 cr of its cash cannot leave the country. Management\'s stance: "stay put", comply, serve the domestic market (Q1FY27 call). Q1FY27 sales RUB1.58 bn (-14%), PAT RUB52 mn. **Rhodius** (Germany) lost ~Rs45 cr in FY26 after a warehouse transition and is guided to a small loss in FY27 on +5% sales. **Awuko** (closing) and **Foskor** (exit being arranged) together had Rs343 cr of FY26 revenue.') },
    { callout: '**So what:** closing Awuko and Foskor removes roughly ₹100 cr a year of losses (FY26: Awuko ₹75 cr, Foskor ~ZAR77 mn) and lifts group margin by ~2 points with no growth needed. The bigger risk is VAW: a further write-down would hit book value, not cash, but would show that sanctions are permanent.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real in India and in technical ceramics; none overseas',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1, 2], rows: D.moat.map(r => r.map(rup)), source: 'AR FY26; Q4FY26 and Q1FY27 calls; GAM Research' } },
    { callout: '**Honest verdict:** a narrow moat. Integration into grains and long ceramics qualifications protect the Indian business; Abrasives faces Chinese imports and Grindwell Norton; grains are commodities. The overseas units show the moat does not travel.' },
  ],
};

module.exports = { abrasives, ceramics, emd, overseas, moat };
