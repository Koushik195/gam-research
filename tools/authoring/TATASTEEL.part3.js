// Tata Steel report, part 3: India, Europe (Netherlands and UK), competitive-advantage scorecard.
const X = require('./TATASTEEL.ctx');
const { C, D, F, SA, SQ, IB, bld, n0, n1, seg, MULT, NLMULT, shares, ukPath, UKADJ } = X;
const sa = f => SA.find(a => a.fy === f), yrs = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const NL = seg('nl'), UK = seg('uk');

const india = {
  id: 'india', nav: 'India', kicker: 'Segment: India', title: `India: ₹${n0(sa('FY26').indiaEbitda)} cr of EBITDA in FY26; we forecast ₹${n0(bld[0].ebitda)} / ${n0(bld[1].ebitda)} / ${n0(bld[2].ebitda)} cr in FY27-29E`,
  blocks: [
    { p: `India (Tata Steel Standalone, NINL and other Indian subsidiaries) delivered 22.5 Mt in FY26 (+8%) and earned ₹${n0(sa('FY26').indiaEbitda)} cr of EBITDA on the segment note (₹34,272 cr, ₹15,213 a tonne, for Standalone + NINL). In Q1FY27 deliveries were 5.17 Mt (maintenance at Meramandali and Kalinganagar) but EBITDA jumped to ₹19,162 a tonne as realisations rose ₹5,991 a tonne QoQ. Management guided Q2 realisations ~₹1,500 a tonne lower, coking coal ~US$5/t dearer and higher volumes. FY27 volume guidance is "at least 2 Mt" above FY26 (Kalinganagar's 5 MTPA Phase II for a full year, Ludhiana EAF ramping up).` },
    { exhibit: { type: 'table', title: 'India build: deliveries × revenue and EBITDA per tonne (checked against the model)', head: ['', 'FY26', ...F.years], rows: [
      ['Deliveries (Mt, Standalone + NINL)', n1(IB.base.delMt), ...bld.map(r => n1(r.vol))],
      ['Revenue per tonne (₹, segment external revenue)', n0(IB.base.revenue * 10 / IB.base.delMt), ...bld.map(r => n0(r.rpt))],
      ['Revenue (₹ cr)', n0(IB.base.revenue), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹, company India basis)', n0(IB.base.ebitdaPerT), ...bld.map(r => n0(r.ept))],
      ['Other Indian operations (₹ cr)', n0(IB.base.otherIndia), ...bld.map(r => n0(r.oth))],
      { hl: true, cells: ['**India EBITDA (₹ cr)**', `**${n0(IB.base.ebitda)}**`, ...bld.map(r => `**${n0(r.ebitda)}**`)] },
      ['EBITDA margin', n1(IB.base.ebitda / IB.base.revenue * 100) + '%', ...bld.map(r => n1(r.ebitda / r.rev * 100) + '%')],
    ], source: 'AR FY26 note 43; press releases; GAM estimates (assumptions.json indiaBuild; the build must match the engine\'s India segment within 0.5%)' } },
    { pair: [
      { type: 'column', title: 'Standalone EBITDA per tonne by quarter: ₹12,700-15,900, then ₹18,200 in Q1FY27', unit: '₹ per tonne (Tata Steel Standalone)', x: SQ.map(q => q.q), series: [{ name: '₹/t', values: SQ.map(q => q.saEbitdaPerT), fmt: 'num' }], labels: 'all', source: 'Quarterly results presentations' },
      { type: 'column', title: 'India EBITDA: ₹28,700-35,000 cr after the FY22 peak', unit: 'India segment EBITDA (₹ crore)', x: [...yrs, ...F.years], series: [{ name: 'India', values: [...yrs.map(f => sa(f).indiaEbitda), ...bld.map(r => r.ebitda)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR segment notes; GAM estimates' },
    ] },
    { callout: `**Our view:** ₹17,000 a tonne in FY27E (Q1 plus ~₹16,400 for the rest of the year) and ₹15,500 / 15,000 in FY28-29E, close to the FY24-FY26 average, as the safeguard duty steps down and industry capacity arrives, with the ₹7,140 cr FY27 cost programme and a richer mix as support. The street is at ₹15,400-19,400 for FY28E (MOSL standalone ₹15,426; PL ₹16,349; BOB ₹17,768; ICICI Direct ₹19,351). Each ₹1,000 a tonne is ~₹${n0(bld[1].vol * 100)} cr of FY28E EBITDA, or ~₹${n1(bld[1].vol * 100 * MULT.base / shares)} a share at ${MULT.base}x.` },
  ],
};

const europe = {
  id: 'europe', nav: 'Europe: Netherlands & UK', kicker: 'Segments: Netherlands and UK', title: 'Europe: a Dutch plant under regulatory siege and a UK rolling mill waiting for its furnace',
  blocks: [
    { p: `**Netherlands (IJmuiden).** A coastal integrated plant (~6.7 Mt of liquid steel in FY26) that earned €267m of EBITDA in FY26 (~€44/t), up from €90m in FY25, helped by cost cuts and EU trade protection. It is "effectively net debt free". But: (1) the Environment Agency and the Province told TSN on 23-Apr-2026 that they intend to revoke permits and close the coke and gas plants early; TSN has agreed to close them in a controlled way and is negotiating a date (talks centre on ~2028-29, versus the 2032-35 DRI-EAF plan), after which the blast furnaces would run on bought-in coke at a higher cost; (2) the Direct Sheet Plant (1.4 MTPA, ~20% of volume) was shut from early April over emissions, with a four-week trial restart from 5-Aug-2026; (3) the auditors flagged a material uncertainty on going concern; (4) the decarbonisation plan rests on a non-binding letter of intent (up to €2bn of public money). Q1FY27 EBITDA was €4m.` },
    { p: `**UK (Port Talbot).** The blast furnaces closed in 2024; the site rolls purchased substrate and slab from Kalinganagar. EBITDA was −£385m in FY25, −£217m in FY26 and −£27m in Q1FY27 as fixed costs fell by nearly half (from ~£1bn in FY24) and the new UK safeguard (from 1-Jul-2026: quotas −60%, tariff 50%) lifted prices by £70-80/t in Q2. Management targets breakeven in H2FY27, possibly a quarter late. The ~3 MTPA EAF (£1.25bn, £500m from the UK government) is "largely on schedule" on site, but the National Grid connection is ~12 months late, so steelmaking restarts later than planned. Management argues the system makes ~₹12,000 a tonne on slab sent from India to the UK.` },
    { exhibit: { type: 'table', title: 'Europe in numbers (₹ crore)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Netherlands EBITDA', '–', '–', '(£−368m)', n0(sa('FY25').nlEbitda), n0(sa('FY26').nlEbitda), n0(SQ.at(-1).nlEbitda), ...NL.adjEbitda.map(n0)],
      ['UK EBITDA', '–', '–', '(£−364m)', n0(sa('FY25').ukEbitda), n0(sa('FY26').ukEbitda), n0(SQ.at(-1).ukEbitda), ...UK.adjEbitda.map(n0)],
      { hl: true, cells: ['**Europe EBITDA**', ...yrs.map(f => `**${n0(sa(f).europeEbitda)}**`), `**${n0(SQ.at(-1).nlEbitda + SQ.at(-1).ukEbitda)}**`, ...NL.adjEbitda.map((v, i) => `**${n0(v + UK.adjEbitda[i])}**`)] },
      ['Netherlands deliveries (Mt)', '–', '–', '5.33', '6.25', '6.14', '1.40', '~5.8', '~6.1', '~6.1'],
      ['UK deliveries (Mt)', '–', '–', '2.80', '2.51', '2.21', '0.48', '', '', ''],
    ], source: 'AR segment notes (Europe was one segment to FY24; FY24 split from the Q4FY24 press release in GBP); quarterly presentations; GAM estimates' } },
    { pair: [
      { type: 'column', title: 'Netherlands EBITDA per tonne (₹): up to ~₹6,000 in FY26, ~nil in Q1FY27', unit: '₹ per tonne', x: SQ.map(q => q.q), series: [{ name: 'Netherlands', values: SQ.map(q => q.nlEbitdaPerT), fmt: 'num' }], labels: 'all', source: 'Quarterly results presentations' },
      { type: 'column', title: 'UK EBITDA per tonne (₹): loss down from −₹25,000 to −₹7,000', unit: '₹ per tonne', x: SQ.map(q => q.q), series: [{ name: 'UK', values: SQ.map(q => q.ukEbitdaPerT), fmt: 'num' }], labels: 'all', source: 'Quarterly results presentations' },
    ] },
    { callout: `**How we value it:** the street values Europe as one block at 4.0-5.5x EBITDA, 55-79% of its India multiple. We value the Netherlands at ${NLMULT.base}x Sep-28E EBITDA (₹${n0(X.nlSep)} cr; ${MULT.base}x × the street's median ratio), the UK at the present value of its losses until breakeven (−₹${n0(-UKADJ.base)} cr; −₹${n0(-UKADJ.bear)} cr in the bear case), with no value for post-EAF profits. We do not model Dutch closure costs or decarbonisation capex (no binding plan on 30-Sep-2026): that is the biggest unquantified risk in the stock.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real one in India (ore, brand, auto), none in Europe',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard (1 = none, 5 = strong)', head: ['Source', 'Evidence', 'Score'], wide: [1], rows: D.moat.map(([a, b, s]) => [a, b, '●'.repeat(s) + '○'.repeat(5 - s)]), source: 'Company presentations and calls; AR FY26; GAM' } },
    { callout: '**Verdict:** India has a narrow moat built on captive iron ore, the Tata brand in retail and an auto franchise: it shows in EBITDA per tonne at the top of the industry. But steel is a commodity, and the margin still moves with Chinese exports, coal and trade policy. Europe has no moat: it survives on trade protection and subsidies, and its biggest risks (Dutch regulators, UK power supply) are outside its control.' },
  ],
};

module.exports = { india, europe, moat };
