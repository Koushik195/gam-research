// Dalmia Bharat report, part 3: cement economics (volume × revenue per tonne, EBITDA per tonne), the central India deal,
// other assets (IEX, Dalmia Sugar), moat.
const X = require('./DALBHARAT.ctx');
const { F, QS, Q1, bld, EPT, MULT, shares, n0, n1, NCI, yr, STAKES, C } = X;
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple

const economics = {
  id: 'economics', nav: 'Cement economics', kicker: 'The core business', title: `EBITDA per tonne is the story: ₹819 (FY25), ₹1,028 (FY26), ₹${n0(Q1.ebitdaPerT)} in Q1FY27; we use ₹${bld.map(r => n0(r.ept)).join(' / ')}`,
  blocks: [
    { p: `We forecast Dalmia as one consolidated cement business: sales volume × revenue per tonne (company NSR, incentives inside), and EBITDA = volume × EBITDA per tonne (Screener operating profit, before other income; equal to the company's EBITDA in FY26 and Q1FY27). The company does not disclose profit by region. Volume: ${n1(bld[0].vol)} MT in FY27E (+${n1((bld[0].vol / yr('FY26').salesMt - 1) * 100)}%; organic growth in line with the industry plus ~0.8 MT from the central plants), ${n1(bld[1].vol)} MT in FY28E as central India reaches ~60% utilisation and Belgaum, Pune and Kadapa start, and ${n1(bld[2].vol)} MT in FY29E (~63% of 66.7 MTPA). Revenue per tonne ₹${bld.map(r => n0(r.nsr)).join(' / ')}: modest price gains, partly offset by falling incentives.` },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: the FY21 peak, a FY25 trough, a FY26 recovery', unit: '₹ per tonne sold (Screener basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes (presentations); GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA per tonne: ₹825-1,261 in five quarters', unit: '₹ per tonne (Screener basis)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in; company volumes (Q2FY26 derived)' },
    ] },
    { exhibit: { type: 'table', title: 'The cement build (checked against the model)', head: ['', 'FY25', 'FY26', ...F.years], rows: [
      ['Sales volume (MT)', ...['FY25', 'FY26'].map(f => n1(yr(f).salesMt)), ...bld.map(r => n1(r.vol))],
      ['Cement capacity, year-end (MTPA)', '49.5', '49.5', '57.7', '66.7', '66.7'],
      ['Revenue per tonne (₹)', ...['FY25', 'FY26'].map(f => n0(yr(f).revPerT)), ...bld.map(r => n0(r.nsr))],
      ['Revenue from operations (₹ cr)', ...['FY25', 'FY26'].map(f => n0(yr(f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹, Screener basis)', ...['FY25', 'FY26'].map(f => n0(yr(f).ebitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...['FY25', 'FY26'].map(f => `**${n0(yr(f).screenerEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
    ], source: 'Company presentations (volumes, capacity), Screener.in; GAM estimates. FY27E capacity = 54.7 MTPA + Belgaum 3 MTPA (~Q4FY27); FY28E adds Pune 3 and Kadapa 6 MTPA (~Q3FY28).' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹100', `±₹${perT(100)} cr`, `±₹${perSh(100)}`],
      ['Volume ±1 MT (at ~₹1,050/t)', `±₹${n0(105)} cr`, `±₹${n0(105 * MULT.base / shares)}`],
      ['Price ±1% (~₹50/t) with costs unchanged', `±₹${perT(50)} cr`, `±₹${perSh(50)}`],
      ['Incentives ±₹50 cr a year', '±₹50 cr', `±₹${n0(50 * MULT.base / shares)}`],
      ['Multiple ±1x', '–', `±₹${n0(1 * (bld[1].ebitda + bld[2].ebitda) / 2 / shares)}`],
    ], source: 'GAM Research' } },
    { callout: `**Our view:** our ₹${n0(bld[1].ept)}/t for FY28E assumes fuel normalises after the West Asia shock, the ₹50-100/t a year cost take-out continues, and the central plants move from start-up losses to ~₹400/t; against that, incentives fall, Belgaum, Pune and Kadapa start up, and the East gets 10-11 MTPA of new supply a year. The street sits at ~₹970-1,210 for FY28E. Each ₹100/t is worth ~₹${perSh(100)} a share.` },
  ],
};

const central = {
  id: 'central', nav: 'Central India and other assets', kicker: 'Acquisition and investments', title: `The central India plants: cheap capacity in a better market, with losses first; IEX and Dalmia Sugar are worth ~₹${n0(STAKES.reduce((s, x) => s + x.mv * 0.8, 0) / shares)} a share`,
  blocks: [
    { p: `**The deal.** On 21-May-2026 Dalmia Cement (Bharat) signed a business transfer agreement with Jaiprakash Associates (now owned by the Adani Group after its insolvency) and Adani Infra for the Rewa integrated plant (Madhya Pradesh: 3.3 MTPA clinker, 1.1 MTPA cement, 62 MW power), the Churk and Chunar grinding units and the Sadwa blending unit (Uttar Pradesh): 5.2 MTPA of cement and 99 MW of thermal power, 100+ MT of limestone, at an enterprise value of ₹2,850 cr, completed 29-May-2026 and funded by debt and internal accruals. That is ~₹5,500 a tonne of capacity, "close to replacement cost" (management). Stamp duty and deal costs of ₹182 cr were expensed in Q1FY27 (provisional).` },
    { p: `**The catch.** The plants were shut for a long time and are older; Dalmia expects ~₹550 cr of catch-up and efficiency capex (an 18 MW waste-heat plant at Rewa among it), "a couple of quarters" to EBITDA break-even and 7-8 quarters to reach its average EBITDA per tonne (Q1FY27 call). Chunar despatched its first cement 22 days after closing; Rewa clinker started trial runs in Jul-2026; HDFC Securities (28-Sep-2026) reports management targets of 40% utilisation in Q4FY27 and 60% in FY28. We model ~0.8 MT in FY27E at a loss, ~3.1 MT in FY28E at ~₹400/t and ~3.6 MT in FY29E at ~₹600/t, inside the consolidated per-tonne figures. Bhilai Jaypee (2.2 MTPA grinding, 1.1 MTPA clinker; letter of intent 28-Jul-2026) awaits NCLT approval and is not in our numbers.` },
    { exhibit: { type: 'table', title: 'Assets outside the EBITDA multiple and how we treat them', head: ['Asset', 'What we know', 'How we value it'], wide: [1, 2], rows: [
      ...STAKES.map(s => [`${s.label} (listed, FVOCI)`, `${n1(s.shares)} cr shares; ₹${n0(s.book)} cr at Mar-26 fair value; ₹${n0(s.mv)} cr at the 30-Sep-2026 close (₹${n1(s.px)})`, `Market less 20% = ₹${n0(s.mv * 0.8)} cr (₹${n0(s.mv * 0.8 / shares)} a share); book already inside net debt, so the adjustment is ${s.adj.base < 0 ? "−" : "+"}₹${n0(Math.abs(s.adj.base))} cr`]),
      ['Debt mutual funds and bonds', '₹3,971 cr at Mar-26 (AR note 9); ~₹3,450 cr ex-IEX treasury at Jun-26 (company figures)', 'Inside net debt at book'],
      ['Incentive receivables from states', '₹839 cr (Mar-26), ₹822 cr (Jun-26); collections slow around elections', 'Working capital; not valued separately'],
      ['Minorities (Dalmia Cement (North East) 95.4%)', `₹${n0(NCI)} cr at Mar-26 book`, 'Deducted at book'],
      ['Arbitration award against JAL (clinker agreement)', 'Award in Dalmia\'s favour (FY23), challenged by JAL in the Delhi High Court; not booked', 'Not valued'],
    ], source: 'AR FY26 notes 9, 36, 47; Q1FY27 earnings release p.30; Q1FY27 call; NSE closes 30-Sep-2026' } },
    { callout: `**So what:** the central plants buy Dalmia a place in a better-priced region at a low price per tonne, but they add ~₹3,000 cr of net debt before they add profit. The listed stakes are worth ₹${n0(STAKES.reduce((s, x) => s + x.mv * 0.8, 0))} cr after our 20% discount (~₹${n0(STAKES.reduce((s, x) => s + x.mv * 0.8, 0) / shares)} a share), ₹${n0(-STAKES.reduce((s, x) => s + x.adj.base, 0))} cr less than their Mar-26 book because IEX fell to ₹107 by 30-Sep.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real cost and carbon edge, a strong North-East position, no pricing power',
  blocks: [
    { verdicts: [
      ['Cost position', 'Strong', 'Total cost ₹3,790/t in Q4FY26, the lowest in five years; 82% blended cement; 48% renewable power; >₹150/t of fuel inflation avoided in Q1FY27 (company).', 'Protects margins when prices fall; does not lift them when prices are flat.'],
      ['Regional position', 'Moderate', 'Large in the South (17.0 MTPA) and the North-East (largest clinker-backed producer, AR); largest in the East (21.6 MTPA) where supply is heaviest; new in Central and West.', 'Diversifying, but half the capacity is in the weakest-priced regions.'],
      ['Brand and channel', 'Moderate', 'Trade 66-68%; premium 25% of trade; ~49,700 channel partners; new Weather365 premium brand (company).', 'Helps mix; competitors do the same.'],
      ['Pricing power', 'Weak', 'Revenue per tonne −7% in FY25 and +4% in FY26 (our basis); East prices the lowest in India; volume +2% a year in FY25-26 while the industry grew 6-8%.', 'A price-taker.'],
      ['Capital allocation', 'Moderate', 'Buys distressed plants cheaply; sold refractories and half of IEX; but ROCE 6-10% (Screener) and the 75 MTPA target slipped a year.', 'Cheap growth that has not yet earned its cost of capital.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 presentations and calls' },
    { callout: `**Honest verdict:** Dalmia has no wide moat. It is one of the lowest-cost and lowest-carbon producers in India, which keeps it profitable in a price war, but cement is a regional commodity and Dalmia's biggest market is the most over-supplied. A moat would show up as returns well above the cost of capital; Dalmia's ROCE has been single-digit (Screener) and 12% on its own "core cement" measure.` },
  ],
};

module.exports = { economics, central, moat };
