// SAIL report, part 3: steel economics (volume × price × EBITDA per tonne), mines, JVs and special plants, moat.
const X = require('./SAIL.ctx');
const { C, F, SA, QS, Q1, bld, EPT, eptAvg, MULT, shares, n0, n1, q26 } = X;
const yrs = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple

const steel = {
  id: 'steel', nav: 'Steel economics', kicker: 'The core business', title: `EBITDA per tonne is the whole story: ₹4,962-13,187 over FY20-26, ₹${n0(Q1.ebitdaPerT)} in Q1FY27; we use ₹8,300 / 7,700 / 7,800`,
  blocks: [
    { p: `We forecast SAIL as one steel business: sales volume × revenue per tonne gives revenue; volume × EBITDA per tonne (Screener's operating profit, before other income) gives EBITDA. Volume is capacity-bound until FY30: ${n1(bld[0].vol)} MT in FY27E (Q1 4.16 MT; guidance 22-22.5 MT), ${n1(bld[1].vol)} MT and ${n1(bld[2].vol)} MT in FY28-29E from debottlenecking and the Durgapur TMT mill. EBITDA per tonne is set by the market: it averaged ₹${n0(eptAvg(yrs))} over FY20-26 including the FY22 peak (₹${n0(EPT.FY22)}) and ₹${n0(eptAvg(['FY23', 'FY24', 'FY25', 'FY26']))} over FY23-26. Q1FY27 printed ₹${n0(Q1.ebitdaPerT)} (company basis incl. other income ₹10,464): NSR up ~₹5,000/t QoQ to ₹57,100 against imported coal up ₹3,100/t, with iron-ore sales adding ~₹150 cr.` },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: we assume less than Q1FY27, more than the FY23-26 average', unit: '₹ per tonne sold (Screener basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company sales volumes; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA per tonne: ₹4,454 (Q3FY26) to ₹9,976 (Q1FY27)', unit: '₹ per tonne (Screener basis)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in; company volumes (Q2-Q3FY26 derived from Emkay, 25-Jul-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'The steel build (checked against the model)', head: ['', 'FY24', 'FY25', 'FY26', ...F.years], rows: [
      ['Sales volume (MT)', ...['FY24', 'FY25', 'FY26'].map(f => n1(SA.find(a => a.fy === f).salesMt)), ...bld.map(r => n1(r.vol))],
      ['Revenue per tonne (₹)', ...['FY24', 'FY25', 'FY26'].map(f => n0(SA.find(a => a.fy === f).revPerT)), ...bld.map(r => n0(r.nsr))],
      ['Revenue (₹ cr)', ...['FY24', 'FY25', 'FY26'].map(f => n0(SA.find(a => a.fy === f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹, Screener basis)', ...['FY24', 'FY25', 'FY26'].map(f => n0(SA.find(a => a.fy === f).ebitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...['FY24', 'FY25', 'FY26'].map(f => `**${n0(SA.find(a => a.fy === f).screenerEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
      ['Memo: company EBITDA incl. other income (₹ cr)', ...['FY24', 'FY25', 'FY26'].map(f => n0(SA.find(a => a.fy === f).repEbitda)), '–', '–', '–'],
    ], source: 'Company (AR FY26, presentations), Screener.in; GAM estimates. Revenue per tonne includes iron-ore, by-product and other operating revenue.' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹1,000', `±₹${perT(1000)} cr`, `±₹${perSh(1000)}`],
      ['Volume ±1 MT (at ~₹7,750/t)', `±₹${n0(775)} cr`, `±₹${n0(775 * MULT.base / shares)}`],
      ['NSR ±₹1,000/t with costs unchanged', `±₹${perT(1000)} cr`, `±₹${perSh(1000)}`],
      ['Coking coal ±US$10/t (~0.7 t per tonne of steel, ~₹95/US$)', `∓₹${perT(665)} cr`, `∓₹${perSh(665)}`],
      ['Pay revision ±₹1,000 cr a year of wages', '∓₹1,000 cr', `∓₹${n0(1000 * MULT.base / shares)}`],
    ], source: 'GAM Research. Coking coal ~0.7 t per tonne of steel (industry rule of thumb); SAIL imports ~85% of its coking coal.' } },
    { callout: `**Our view:** our ₹7,700-7,800/t for FY28-29E sits inside the street's range (Emkay ₹7,343, Motilal Oswal ₹7,544, BOB ₹7,680, ICICI ₹9,118 for FY28E; India Ratings ~₹8,500). The debate is whether Q1FY27's ₹${n0(Q1.ebitdaPerT)} is the new normal. History says no: SAIL has earned more than ₹8,600/t in only one year of the last seven (FY22). Each ₹1,000/t is worth ~₹${perSh(1000)} a share.` },
  ],
};

const other = {
  id: 'mines-other', nav: 'Mines, JVs and special plants', kicker: 'Beyond the core', title: 'Captive mines are the hidden asset; JVs are small; the special-steel plants lose money',
  blocks: [
    { p: `**Mines.** SAIL holds iron-ore leases in Odisha (Bolani, Barsua, Kalta), Jharkhand (Kiriburu, Meghahatuburu, Gua, Chiria) and Chhattisgarh (Dalli-Rajhara, Rowghat). It mined 38 MT in FY26, targets 56 MT in FY27 and ~100 MTPA by 2031. Beyond its own needs it now sells: 1.1 MT in Q1FY27 (0.31 MT a year earlier) for ₹574 cr of revenue and ~₹150 cr more EBITDA; ~3.5 MT in FY26; up to 8 MT targeted for FY27, with 32 MT of sub-grade fines in stock (3 MT auctioned). Chiria (~1.4 bn tonnes of ore) is held up by forest and mining-plan issues (AR FY26). Logistics (rakes) limit sales. Iron-ore sales are inside our revenue per tonne; we do not value the fines stock separately (no market price for 32 MT of 56-60% Fe fines).` },
    { p: `**Joint ventures and investments (₹${n0(q26.inv)} cr at book, inside our net debt).** NTPC-SAIL Power Company (50%; power for SAIL plants), Bokaro Power Supply (50%), mjunction (50%; e-commerce and coal sourcing), International Coal Ventures (47.82%; coal assets in Mozambique) and smaller JVs. Their profit share was ~₹140 cr in FY26 (consolidated less standalone profit). Non-controlling interests are nil.` },
    { exhibit: { type: 'table', title: 'Assets outside the steel EBITDA', head: ['Asset', 'What it is', 'How we value it'], wide: [1, 2], rows: [
      ['JVs (NSPCL, Bokaro Power, mjunction, ICVL, others)', 'Power, services, coal', 'At book (₹4,339 cr) inside net debt'],
      ['Sub-grade fines (32 MT in stock)', '56-60% Fe fines and tailings', 'Not valued; any sale is upside (3 MT at auction in FY27)'],
      ['Iron-ore reserves beyond own needs (Chiria etc.)', 'Leases for decades', 'In the multiple; no separate value (no clear right to sell at scale)'],
      ['Special-steel plants (ASP, Salem, VISP)', 'Alloy and stainless steel', 'Loss-making; inside EBITDA; disinvestment withdrawn for VISP and ASP'],
    ], source: 'AR FY26 (investments note, board\'s report, note 47.11); Q1FY27 call; GAM Research' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: captive ore and scale are real; cost and pricing power are not',
  blocks: [
    { verdicts: [
      ['Raw materials', 'Strong', 'Iron ore 100% captive (38 MT in FY26) with decades of reserves; now selling surplus ore.', 'A structural cost edge on its largest raw material by weight.'],
      ['Scale and reach', 'Moderate', '~21 MTPA, five plants across India, a national dealer network; sole supplier of rails.', 'Can sell 20 MT a year; growth needs new capacity.'],
      ['Cost position', 'Weak', 'Old plants, ~49,750 staff (~₹5,700/t of employee cost), ~85% imported coking coal; BF productivity 2.09 t/m³/day.', 'The ore edge is spent on labour and efficiency gaps.'],
      ['Pricing power', 'None', 'Flats follow import parity; longs follow secondary mills; rail prices are set by the Railways and lag costs.', 'Returns rise and fall with the cycle.'],
      ['Capital access', 'Strong', 'Government ownership; IND AA+ (Sep-2026); cost of debt 6.2%.', 'Cheap debt for the expansion; equity raise possible.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q1FY27 presentation and call; India Ratings (Sep-2026)' },
    { callout: '**Honest verdict:** there is no moat that shows up in returns. ROCE was 6-8% in FY23-FY26 and 24% only in the FY22 boom (Screener). Captive ore keeps SAIL profitable at the bottom of the cycle; it does not make it a compounder. Investors are buying a state-run cyclical with a large capex programme.' },
  ],
};

module.exports = { steel, other, moat };
