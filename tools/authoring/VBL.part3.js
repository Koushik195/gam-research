// VBL report, part 3: industry, tailwind test, India, International.
const X = require('./VBL.ctx');
const { C, D, F, A, b, n0, n1, pc, SA, SQ, BLD, real, Q2, H1, AS } = X;
const BL = AS.businessLines, I = D.industry;

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A ~₹60,000 cr soft-drink market: growing again in 2026, but no longer a two-player game',
  blocks: [
    { p: `India's soft-drink market is roughly ₹60,000 cr (NielsenIQ data reported by ET Retail, Nov-2025). For decades it was a duopoly of Coca-Cola and PepsiCo. That changed in 2023-25: Reliance relaunched **Campa** at ₹10 for 200 ml (now 150 ml) and ₹20 for 500 ml, and regional brands such as Lahori Zeera grew fast. NielsenIQ data put Coca-Cola + PepsiCo at 85% of the market in Jan-Sep 2025, down from 93% a year earlier, with smaller players at ~15%, mostly at the ₹10 price point, in a year when the category overall was flat because of the rain. In 2026 the market is growing again: VBL estimates ~20% industry growth (Campa ~50%, VBL ~15% in H1, Coca-Cola growing too).` },
    { exhibit: { type: 'table', title: 'What drives the industry, and what we see in 2026', head: ['Driver', 'Evidence (to 30-Sep-2026)', 'Direction'], wide: [1], rows: [
      ['Weather', I.weather, 'Biggest swing factor; 2026 better than 2025 except April'],
      ['Price competition', I.shares, 'Negative for realisation: VBL upsized its ₹20 pack from 250 ml to 400 ml'],
      ['Cold chain', I.coolers, 'Positive for category reach; costly for all three players'],
      ['Tax', I.tax, 'Favours VBL\'s juice-based (Nimbooz) and dairy launches'],
      ['Health and regulation', `${I.regulation}; low/no-sugar share at VBL 73% in H1CY26`, 'Manageable; VBL largely reformulated'],
      ['Input costs', 'PET resin and freight rose with crude during the 2026 West Asia crisis; VBL stocked raw materials early (6 months abroad); Indian sugar prices steady', 'Margin headwind in Q3CY26'],
    ], source: 'NielsenIQ via ET Retail (25-Nov-2025); IMD (24-May-2025); VBL calls Feb/Apr/Jul-2026; CRISIL (21-Apr-2026)' } },
    { callout: '**So what:** the category has room to grow (low per-capita consumption, more coolers, more outlets), but the price umbrella that the duopoly enjoyed has gone. Growth now comes with more drink per rupee and more capital per case. That is fine for volumes and bad for returns on capital.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the consumption tailwind reach VBL? Volumes yes, pricing no',
  blocks: [
    { verdicts: [
      ['Category volume growth', 'Yes', 'H1CY26 India volume +14.4% after +2.2% in CY25; March and May-July 20%+', 'VBL has the capacity (50% headroom) and distribution to capture it'],
      ['Pricing power', 'No', `India realisation −4% in Q4CY25, −1.5% in Q1CY26, −0.6% (beverages) in Q2CY26`, 'Campa\'s ₹10 packs and B-brands cap prices; upsizing gives the consumer the gain'],
      ['Premiumisation and health', 'Partly', 'Low/no sugar 73% of volume; dairy +40%, Nimbooz +30%; dairy realisation ~3x a normal case', 'Helps mix, but still a small share of volume'],
      ['Africa', 'Yes', `International volume +30% in H1CY26; Twizza adds 70-80% capacity in South Africa`, 'Higher revenue per case, lower margins, currency risk'],
      ['Input-cost deflation', 'No', 'Crude-linked PET and freight up in 2026; sugar flat in India, down abroad', 'Margins held so far through early stocking'],
    ], head: ['Tailwind', 'Reaches VBL?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'VBL calls and presentations; NielsenIQ via ET Retail; GAM Research' },
  ],
};

const iq = SQ.filter(q => q.indiaRev);
const india = {
  id: 'india', nav: 'India', kicker: 'Segment: India', title: 'India: 67% of CY25 revenue, ~26% margins, and a volume-for-price trade',
  blocks: [
    { p: `India (VBL standalone) sold 839 mn cases in CY25 for ₹${n0(SA.at(-1).indiaRev)} cr of revenue and ₹${n0(SA.at(-1).indiaEbitda)} cr of EBITDA, a ${n1(SA.at(-1).indiaEbitda / SA.at(-1).indiaRev * 100)}% margin, well above the 22-23% management "guides". CY25 was weak: volumes grew only 2.2% as the monsoon came early (24-May-2025) and rain persisted. In H1CY26 volumes rose 14.4% (607 mn cases) and standalone revenue 12% (₹${n0(4501 + 5996)} cr): April was flat, the other months grew 20%+. The gap between volume and revenue growth is the price VBL is paying to hold share: it upsized the ₹20 pack from 250 ml to 400 ml (250 ml was only 10-12% of the base) and launched ₹10 packs selectively (West Bengal, the North-East; <2% of volume).` },
    { pair: [
      { type: 'column', title: 'India revenue: ₹14,557 cr in CY25 (+1.5%); we forecast +11% in CY26', unit: 'India (standalone) net revenue (₹ crore)', x: [...SA.map(a => a.fy), ...F.years], series: [{ name: 'India', values: [...SA.map(a => a.indiaRev), ...BLD.map(r => Math.round(r.india.rev))], fmt: 'num' }], labels: 'all', source: 'Screener standalone; GAM estimates' },
      { type: 'column', title: 'India quarterly EBITDA margin: 31% in the peak quarter, 15% in Q4', unit: 'India (standalone) EBITDA margin (%)', x: iq.map(q => q.q), series: [{ name: 'EBITDA margin', values: iq.map(q => Math.round(q.indiaEbitda / q.indiaRev * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener standalone (as first reported)' },
    ] },
    { exhibit: { type: 'table', title: 'Our India build', head: ['', 'CY25', ...F.years], rows: [
      ['Volume (mn cases)', '839', ...BLD.map(r => n0(r.india.vol))],
      ['Volume growth', '+2.2%', ...BL.india.volumeGrowth.map(g => pc(g))],
      ['Revenue per case (₹)', n1(real(SA.at(-1).indiaRev, 839)), ...BLD.map(r => n1(r.india.real))],
      ['Revenue per case growth', '−0.7%', ...BL.india.realisationGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(g).toFixed(1)}%`)],
      { hl: true, cells: ['**Revenue (₹ cr)**', `**${n0(SA.at(-1).indiaRev)}**`, ...BLD.map(r => `**${n0(r.india.rev)}**`)] },
    ], source: 'GAM Research; India = standalone' } },
    { p: `**Why 13% / 10% / 9%.** ${BL.india._why} **Realisation:** −1.5% in CY26 (H1 −2.0% on our per-case measure), then +0.5% and +1.0% as the upsizing laps and dairy/juice mix helps; we do not assume price increases while Campa sells at ₹10.` },
  ],
};

const xq = SQ.filter(q => q.intlRev);
const intl = {
  id: 'intl', nav: 'International', kicker: 'Segment: International', title: 'International: Africa is now 31% of volume and the main use of capital',
  blocks: [
    { p: `International (consolidated less standalone) was ₹${n0(SA.at(-1).intlRev)} cr of revenue (33% of the group) and 374 mn cases in CY25, up from 115 mn in CY21. South Africa is the biggest piece: BevCo (bought 2024; VBL owns 97.92%) and Twizza (₹1,131 cr, completed 18-Mar-2026; three plants with owned land, own trucks and solar; ~₹800 cr revenue). VBL also runs Morocco, Zambia (95%), Zimbabwe (85%), the DRC, Nepal and Sri Lanka, plus snacks in Morocco and Zimbabwe (snacks +50% in Q2CY26). International revenue per case is higher (₹${n0(real(SA.at(-1).intlRev, 374))} vs ₹${n0(real(SA.at(-1).indiaRev, 839))} in India) but margins are lower (~18% vs ~26%); management expects them to move towards India's "in the next couple of years".` },
    { pair: [
      { type: 'column', title: 'International revenue: ₹2,227 cr (CY21) to ₹7,128 cr (CY25)', unit: 'International net revenue (₹ crore)', x: [...SA.map(a => a.fy), ...F.years], series: [{ name: 'International', values: [...SA.map(a => a.intlRev), ...BLD.map(r => Math.round(r.intl.rev))], fmt: 'num' }], labels: 'all', source: 'Screener consolidated less standalone; GAM estimates' },
      { type: 'column', title: 'International EBITDA margin: 22-25% in CY21-22, ~18% since BevCo', unit: 'EBITDA margin (%)', x: [...SA.map(a => a.fy), ...xq.slice(-2).map(q => q.q)], series: [{ name: 'International', values: [...SA.map(a => Math.round(a.intlEbitda / a.intlRev * 1000) / 10), ...xq.slice(-2).map(q => Math.round(q.intlEbitda / q.intlRev * 1000) / 10)], fmt: 'pct' }], labels: 'all', source: 'Screener consolidated less standalone' },
    ] },
    { p: `**Our build.** ${BL.intl._why} Revenue per case +5% in CY26 (H1 +7.9% on currency, snacks and mix), then +3% a year. Our CY26E group revenue of ₹{{F.sales.0|num}} cr includes ₹${n0(BLD[0].intl.rev)} cr from abroad (+${Math.round((BLD[0].intl.rev / SA.at(-1).intlRev - 1) * 100)}%).` },
    { callout: '**Risks specific to Africa:** currencies (the rand, kwacha, Zimbabwe dollar, Congolese franc), sugar taxes (Zimbabwe), tax holidays ending (Zimbabwe), and integration of two South African businesses at once. The upside: Africa\'s largest soft-drink market (South Africa) where VBL now has capacity, and a beer option through Carlsberg.' },
  ],
};

module.exports = { industry, tailwind, india, intl };
