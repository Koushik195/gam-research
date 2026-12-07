// UltraTech report, part 3: cement economics (volume × revenue per tonne × EBITDA per tonne), acquired assets and other
// businesses, moat.
const X = require('./ULTRACEMCO.ctx');
const { F, SA, QS, Q1, bld, EPT, eptAvg, MULT, shares, n0, n1, STAR, NCI } = X;
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const yr = f => SA.find(a => a.fy === f);
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple

const cement = {
  id: 'cement', nav: 'Cement economics', kicker: 'The core business', title: `EBITDA per tonne is the story: ₹924-1,339 over FY21-26 (Screener basis), ₹${n0(Q1.ebitdaPerT)} in Q1FY27; we use ₹${bld.map(r => n0(r.ept)).join(' / ')}`,
  blocks: [
    { p: `We forecast UltraTech as one consolidated cement business: total sales volume (grey and white cement) × revenue per tonne gives revenue; volume × EBITDA per tonne (Screener's operating profit, before other income) gives EBITDA. Revenue per tonne includes white cement, putty, RMC and building products, so it is not a cement price. Volume follows capacity: ${n1(bld[0].vol)} MT in FY27E (+${n1((bld[0].vol / yr('FY26').salesMt - 1) * 100)}%; management targets double-digit growth), ${n1(bld[1].vol)} MT in FY28E and ${n1(bld[2].vol)} MT in FY29E as India capacity goes from 200 to ~235 MTPA. EBITDA per tonne averaged ₹${n0(eptAvg(yrs))} over FY21-26 (best ₹${n0(EPT.FY21)} in FY21, worst ₹${n0(EPT.FY25)} in FY25). Q1FY27 printed ₹${n0(Q1.ebitdaPerT)} on our basis despite the West Asia fuel shock.` },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: a ₹924-1,339 band; we assume a modest step up', unit: '₹ per tonne sold (Screener basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company consolidated sales volumes (AR MD&A; quarterly releases); GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA per tonne: seasonal, lowest in the monsoon quarter', unit: '₹ per tonne (Screener basis)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in; company volumes as cited in segments.json' },
    ] },
    { exhibit: { type: 'table', title: 'The cement build (checked against the model)', head: ['', 'FY24', 'FY25', 'FY26', ...F.years], rows: [
      ['Sales volume (MT, consolidated)', ...['FY24', 'FY25', 'FY26'].map(f => n1(yr(f).salesMt)), ...bld.map(r => n1(r.vol))],
      ['Revenue per tonne (₹)', ...['FY24', 'FY25', 'FY26'].map(f => n0(yr(f).revPerT)), ...bld.map(r => n0(r.nsr))],
      ['Revenue (₹ cr)', ...['FY24', 'FY25', 'FY26'].map(f => n0(yr(f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹, Screener basis)', ...['FY24', 'FY25', 'FY26'].map(f => n0(yr(f).ebitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...['FY24', 'FY25', 'FY26'].map(f => `**${n0(yr(f).screenerEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
      ['Memo: company EBITDA per tonne (₹)', ...['FY24', 'FY25', 'FY26'].map(f => n0(yr(f).repEbitdaPerT)), '–', '–', '–'],
    ], source: 'AR FY24 and FY26 (MD&A volumes; company EBITDA per tonne from the five-year highlights, on grey cement volume and incl. some other income), Screener.in; GAM estimates.' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹100', `±₹${perT(100)} cr`, `±₹${perSh(100)}`],
      ['Volume ±5 MT (at ~₹1,300/t)', `±₹${n0(5 * 1300 / 10)} cr`, `±₹${n0(5 * 1300 / 10 * MULT.base / shares)}`],
      ['Cement price ±1% (~₹55/t) with costs unchanged', `±₹${perT(55)} cr`, `±₹${perSh(55)}`],
      ['Fuel ±US$10/t (~0.11 t of fuel per tonne of cement, ~₹95/US$)', `∓₹${perT(105)} cr`, `∓₹${perSh(105)}`],
      ['Multiple ±1x', `–`, `±₹${n0(1 * (bld[1].ebitda + bld[2].ebitda) / 2 / shares)}`],
    ], source: 'GAM Research. Fuel use of ~0.11 t per tonne of cement is our rule of thumb (≈ 750 kcal/kg of clinker, clinker factor ~0.67, ~6,000 kcal/kg fuel); treat it as approximate.' } },
    { callout: `**Our view:** our ₹${n0(bld[1].ept)}/t for FY28E assumes the acquired plants close most of their gap (India Cements ₹603 in Q1FY27 vs a ₹1,000 target; Kesoram ~₹1,000) and fuel normalises after the West Asia shock, with flat real prices. Management's ₹1,400 for Q4FY28 is a quarter, not a year, and assumes "no war". Each ₹100/t is worth ~₹${perSh(100)} a share.` },
  ],
};

const other = {
  id: 'acquired-other', nav: 'Acquired plants & other assets', kicker: 'Beyond the core', title: 'India Cements and Kesoram are the earnings lever; Star Cement is a small listed stake; cables are a new bet',
  blocks: [
    { p: `**India Cements (74.99%).** 14.45 MTPA, mostly in the South. Under UltraTech it moved from losses (Screener operating loss of ₹350 cr in FY25) to an operating profit of ₹395 cr in FY26; EBITDA per tonne ₹386 (Q2FY26) → ₹603 (Q1FY27). It now makes cement for UltraTech under a tolling arrangement, so its own margin understates the plants' contribution. ~₹2,000 cr is being spent on waste-heat recovery, preheaters and coolers, and green power goes from ~3% to ~86% of its needs by FY28; management targets ₹1,000/t from Q4FY28 and may merge it into UltraTech after that. The 25.01% public holding is deducted at book (₹${n0(NCI)} cr; ~₹2,340 cr at the 30-Sep-2026 market price of India Cements).` },
    { p: `**Kesoram (10.75 MTPA).** Merged in Mar-2025; already near ₹1,000/t in Q4FY26 after rebranding; ₹400-500 cr of capex. **Overseas.** ~5.4 MTPA overseas (UAE, Sri Lanka); 6.06 MT sold in FY26; UAE EBITDA ₹267-278 cr a quarter in H2FY26. **Star Cement stake.** ${n0(STAR.shares * 1e7)} shares (~8.4% of Star Cement, a North-East maker), bought from its promoters in Dec-2024; held at fair value (₹${n0(STAR.book)} cr at Mar-26), worth ₹${n0(STAR.mv)} cr at the 30-Sep-2026 close. **Cables and wires.** ₹1,800 cr approved, launch Oct-Dec 2026; no guidance; we include no profit from it.` },
    { exhibit: { type: 'table', title: 'Assets outside the core EBITDA', head: ['Asset', 'What it is', 'How we value it'], wide: [1, 2], rows: [
      ['India Cements minorities (25.01%)', 'Public shareholders of a listed subsidiary', `Deducted at book (₹${n0(NCI)} cr)`],
      ['Star Cement (~8.4%)', 'Listed; not an associate', `Market less 20% (₹${n0(STAR.mv * 0.8)} cr), net of book inside net debt`],
      ['Liquid investments, renewable SPVs, UAE quoted shares', 'Treasury and captive-power equity', 'At book inside net debt'],
      ['Cables and wires', 'Start-up', 'Capex inside net debt; no EBITDA in our forecasts'],
      ['India Cements non-core land', 'To be sold (Q1FY27 call)', 'Not valued; any sale is upside'],
    ], source: 'AR FY26 notes 5 and 46; Q4FY26 and Q1FY27 calls; NSE close 30-Sep-2026' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale, reach and brand are real; returns say the moat is narrow',
  blocks: [
    { verdicts: [
      ['Scale and reach', 'Strong', '200 MTPA in India across every region, ~2,000 warehouses, ~1.5 lakh channel partners, 477 RMC plants; ~28-30% of the market.', 'Lower freight (lead distance 360 km) and first choice for large buyers.'],
      ['Brand', 'Moderate-Strong', 'Converted India Cements and Kesoram from B/C brands to UltraTech without losing share; brand volume +21.3% YoY in Q1FY27.', 'A price premium in retail, ~65% of sales.'],
      ['Cost position', 'Moderate', 'Green power 47% of the mix, WHRS, captive limestone for all planned capacity; but imported petcoke/coal exposure.', 'Low-cost at scale; energy cost still swings with imported fuel.'],
      ['Pricing power', 'Weak', 'Prices moved 0-5% in FY26; fragmentation limits price rises (management).', 'Margins follow fuel and regional supply.'],
      ['Capital access', 'Strong', 'AAA/Stable; net debt 0.9x EBITDA; US$950 mn of hedged foreign-currency debt.', 'Can buy distressed capacity when it comes up.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls' },
    { callout: '**Honest verdict:** UltraTech has the best franchise in Indian cement, and it shows in share gains and steady margins through the FY23 fuel shock and the FY25 price slump. It does not show in high returns: ROCE has been 11-15% (Screener), because the industry keeps adding capacity and UltraTech must keep buying and building to hold its share. A wide moat would show up as returns well above the cost of capital; this one is narrow.' },
  ],
};

module.exports = { cement, other, moat };
