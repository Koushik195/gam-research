// JSW Steel report, part 3: steel economics (volume × price × EBITDA per tonne), overseas and joint ventures, moat.
const X = require('./JSWSTEEL.ctx');
const { C, D, F, SA, SG, PF, Q1, bld, EPT, eptAvg, JV, JVADJ, MULT, shares, n0, n1 } = X;
const yrs = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const QS = SG.quarterly;
const perT = v => n0(v * bld[1].vol / 10); // ₹ cr of FY28E EBITDA per ₹v/t

const steel = {
  id: 'steel', nav: 'Steel economics', kicker: 'The core business', title: `EBITDA per tonne is the whole story: ₹8,000-21,500 over FY20-26, ₹${n0(Q1.adjEbitdaPerT)} in Q1FY27; we use ₹14,000 / 12,500 / 12,000`,
  blocks: [
    { p: `We forecast JSW as one steel business: sales volume × revenue per tonne gives revenue; volume × adjusted EBITDA per tonne gives EBITDA. Volume is the part JSW controls: 28.6 MT guided for FY27 (6.25 MT in Q1), then ${n1(bld[1].vol)} MT and ${n1(bld[2].vol)} MT as Vijayanagar BF-3 and Dolvi Phase-III fill. EBITDA per tonne is the part the market sets. It averaged ₹${n0(eptAvg(yrs))} over FY20-FY26 including the FY22 peak (₹${n0(EPT.FY22)}) and ₹${n0(eptAvg(['FY23', 'FY24', 'FY25', 'FY26']))} over FY23-FY26. Q1FY27 printed ₹${n0(Q1.adjEbitdaPerT)}: Q4FY26 price rises realised with a lag, HRC up 9% QoQ and a richer flat mix, against coking coal up US$17/t.` },
    { pair: [
      { type: 'column', title: 'Adjusted EBITDA per tonne: we assume less than Q1, more than the FY23-26 average', unit: '₹ per tonne sold (company adjusted basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.adjEbitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 ten-year summary; presentations; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA per tonne: ₹8,000-9,000 in FY25, ₹15,000 in Q1FY27', unit: '₹ per tonne (company adjusted)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.adjEbitdaPerT), fmt: 'num' }], labels: 'all', source: 'Company presentations, Q2FY26-Q1FY27 (Q1FY25 = H1FY25 less Q2FY25); Q1FY27 excludes BPSL' },
    ] },
    { exhibit: { type: 'table', title: 'The steel build (consolidated; checked against the model)', head: ['', 'FY25', 'FY26', 'FY26 PF', ...F.years], rows: [
      ['Sales volume (MT)', ...['FY25', 'FY26'].map(f => n1(SA.find(a => a.fy === f).salesMt)), n1(PF.salesMt), ...bld.map(r => n1(r.vol))],
      ['Revenue per tonne (₹)', ...['FY25', 'FY26'].map(f => n0(SA.find(a => a.fy === f).nsrPerT)), n0(PF.nsrPerT), ...bld.map(r => n0(r.nsr))],
      ['Revenue (₹ cr)', ...['FY25', 'FY26'].map(f => n0(SA.find(a => a.fy === f).sales)), n0(PF.sales), ...bld.map(r => n0(r.rev))],
      ['Adjusted EBITDA per tonne (₹)', ...['FY25', 'FY26'].map(f => n0(SA.find(a => a.fy === f).adjEbitdaPerT)), n0(PF.adjEbitdaPerT), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**Adjusted EBITDA (₹ cr)**', ...['FY25', 'FY26'].map(f => `**${n0(SA.find(a => a.fy === f).adjEbitda)}**`), `**${n0(PF.adjEbitda)}**`, ...bld.map(r => `**${n0(r.ebitda)}**`)] },
      ['Less: FX and other items → Screener EBITDA (₹ cr)', '−239', '−2,584', '–', ...F.unalloc.map(v => n0(v))],
      ['EBITDA, Screener basis (₹ cr)', n0(SA.find(a => a.fy === 'FY25').screenerEbitda), n0(SA.find(a => a.fy === 'FY26').screenerEbitda), '–', ...F.ebitda.map(v => n0(v))],
    ], source: 'Company (AR FY26, presentations), Screener.in; GAM estimates. FY26 includes BPSL to 26-Mar-2026; PF = pro forma without BPSL.' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'FY28E EBITDA', 'Value per share at ' + MULT.base + 'x'], rows: [
      ['EBITDA per tonne ±₹1,000', `±₹${perT(1000)} cr`, `±₹${n0(1000 * bld[1].vol / 10 * MULT.base / shares)}`],
      ['Volume ±1 MT (at ₹12,500/t)', `±₹${n0(1250)} cr`, `±₹${n0(1250 * MULT.base / shares)}`],
      ['HRC price ±₹1,000/t with costs unchanged', `±₹${perT(1000)} cr (pass-through)`, `±₹${n0(1000 * bld[1].vol / 10 * MULT.base / shares)}`],
      ['Coking coal ±US$10/t (~0.7 t per tonne; ~₹95/US$ at Mar-2026)', `∓₹${perT(665)} cr`, `∓₹${n0(665 * bld[1].vol / 10 * MULT.base / shares)}`],
    ], source: 'GAM Research. Coking coal: 0.7 t per tonne of steel (management, Q4FY26 call); rupee ~₹95/US$ at Mar-2026.' } },
    { callout: `**Our view:** at ₹12,000-12,500 per tonne in FY28-29E we sit ~11% below the street's FY28E EBITDA (~₹44,000 cr, i.e. ~₹14,000/t). The difference is not volume (we are close to guidance) but whether a safeguard-protected, multi-year-high price is the new normal. Each ₹1,000/t is worth ~₹${n0(1000 * bld[1].vol / 10 * MULT.base / shares)} a share.` },
  ],
};

const other = {
  id: 'overseas-jv', nav: 'Overseas and joint ventures', kicker: 'Beyond the core', title: `US and Italy now break even; the JFE joint venture is worth ~₹${n0(JV.ours / shares)} a share to JSW at JFE's price`,
  blocks: [
    { p: `**Overseas.** The Ohio EAF/slab plant and the Texas plate and pipe mill (US) and the Piombino rail mill (Italy) lost money for most of the last decade. In Q1FY27 the two US operations made EBITDA of US$16 mn (Ohio positive after its caster upgrade and a new vacuum degasser for API grades), and Italy EUR7 mn, with a EUR33 mn Italian-government grant agreed for the rail-mill modernisation. Consolidated adjusted EBITDA (₹9,373 cr) less India operations (₹9,096 cr) left ₹277 cr for overseas and eliminations in Q1. We do not model them separately: they are inside the consolidated per-tonne figure, and US volume is guided at 1.0 MT for FY27.` },
    { p: `**JSW JFE Steel (50%, via Piombino Steel).** The ex-BPSL plant at Sambalpur (4.5 MTPA) sold 0.86 MT in Q1FY27 (+11% YoY) and plans to reach 10 MTPA by 2030. JFE paid ₹${n0(JV.value)} cr for its 50%, valuing 100% of the equity at ₹${n0(JV.price100)} cr; the JV's Mar-26 balance sheet shows net assets of ₹${n0(JV.bookNet)} cr and ~₹25,000 cr of financial liabilities. JSW carries its stake at nil (the gain on the retained interest was eliminated), so the stake is invisible in book net debt and in consolidated EBITDA. We add JSW's 41.3% look-through (82.65% of Piombino × 50%) at JFE's price less a 20% holding discount: ₹${n0(JVADJ.base)} cr, ₹${n0(JVADJ.base / shares)} a share (bull ₹${n0(JVADJ.bull / shares)}, bear ₹${n0(JVADJ.bear / shares)} at book). For reference, Motilal Oswal adds ₹60 and Emkay ₹71.7 a share for the JVs.` },
    { exhibit: { type: 'table', title: 'Stakes outside the consolidated EBITDA', head: ['Stake', 'What it is', 'How we value it', '₹ cr (base)', '₹ / share'], wide: [1, 2], rows: [
      ['JSW JFE Steel (50% via Piombino)', '4.5 MTPA Sambalpur plant; 10 MTPA plan', 'JFE\'s ₹31,500 cr for 100% × 41.3% less 20%', n0(JVADJ.base), n1(JVADJ.base / shares)],
      ['JSW Energy (10.16 cr shares)', 'Listed power company (group)', '30-Sep-2026 close less 20%, minus book', n0(X.SP.find(p => /JSW Energy/.test(p.name))?.value || 0), n1((X.SP.find(p => /JSW Energy/.test(p.name))?.value || 0) / shares)],
      ['JSW JFE Electrical Steel (50%), JSW Paints (11.85%), Illawarra coal (30% economic), other JVs', 'CRGO, paints, coking coal', 'At book inside net debt (₹4,577 cr of JVs and associates)', 'in net debt', '–'],
      ['POSCO JV (50%)', '6 MTPA greenfield, ~2031', 'Not valued (no plant yet)', '–', '–'],
    ], source: 'AR FY26 notes 10, 11 and 48(a); Q1FY27 presentation; GAM Research' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale, cost and mix are real; pricing power is not',
  blocks: [
    { verdicts: [
      ['Scale', 'Strong', 'India\'s largest capacity (~32 MTPA ex-JVs, ~37.9 MTPA consolidated incl. the US); 61% value-added and special products; 2,337 branded stores and 25,000+ retail outlets.', 'Can grow faster than the market and fill new capacity.'],
      ['Cost position', 'Moderate', 'Large blast furnaces at coastal/ore-proximate sites; JVML\'s new hot-strip mill; captive iron ore ~30% and rising; but coking coal almost all imported.', 'Mid-to-low cost; not the lowest (no captive coal yet).'],
      ['Pricing power', 'None', 'HRC prices follow import parity: India turned net importer again in Q1FY27 despite the safeguard duty.', 'Returns rise and fall with the cycle.'],
      ['Technology and products', 'Moderate', 'JFE partnership (CRGO, auto grades), 67 grades approved in FY26, coated brands (JSW Colouron, Silveron).', 'Better mix than most Indian peers.'],
      ['Capital access', 'Strong', 'Moody\'s investment grade (Baa3, Jul-2026), ICRA/CARE AA+; JFE (15% shareholder) as partner.', 'Cheaper funding for the build-out.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q1FY27 presentation and call; rating actions (Jul-Sep 2026)' },
    { callout: '**Honest verdict:** JSW is one of the two best-run large steelmakers in India, and its volume growth is credible. But there is no moat in the sense that matters for valuation: it cannot hold prices above import parity, and it buys its coking coal at world prices. ROCE was 8% in FY23 and FY25 and 28% in FY22 (Screener). Investors are buying a well-managed cyclical, not a franchise.' },
  ],
};

module.exports = { steel, other, moat };
