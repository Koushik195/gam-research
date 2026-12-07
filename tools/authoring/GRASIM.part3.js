// Grasim report, part 3: fibre and chemicals, the new businesses (paints + B2B), the holdings, competitive advantage.
const X = require('./GRASIM.ctx');
const { F, SA, QS, n0, n1, C, D, NB, LISTED, listedMv, segE, segR, VAL, RH, RNOW, ratioMed, impliedDisc, mcap, price, SH } = X;
const m = (e, r) => n1(e / r * 100) + '%';
const yrs = SA.map(a => a.fy);

const fibre = {
  id: 'fibre', nav: 'Fibre & chemicals', kicker: 'Core businesses', title: 'Fibre and chemicals: ₹3,150 cr of EBITDA in FY26, ₹1,123 cr in Q1FY27 alone; a cycle, not a trend',
  blocks: [
    { p: `**Cellulosic fibres.** Revenue ₹${n0(SA[0].vsfRev)} cr (FY21, Covid) to ₹${n0(SA[5].vsfRev)} cr (FY26); EBITDA margin ${yrs.map((y, i) => `${y} ${m(SA[i].vsfEbitda, SA[i].vsfRev)}`).join(', ')}. FY23 was the trough (Chinese oversupply, high pulp). Q1FY27: revenue ₹4,530 cr (+12%), EBITDA ₹632 cr (14.0%), on better global prices, a weaker rupee and specialty fibres at 27% of volume (21% a year earlier), despite CSF volume −4% (shutdown) and CFY −7% (weak textile demand). China's operating rate was 92% and inventories 7 days at Jun-2026 (CCF): a tight market. Lyocell phase 1 (55K TPA) is under construction, phase 2 (110K TPA) awaits environmental clearance.` },
    { p: `**Chemicals.** Margin ${yrs.map((y, i) => `${y} ${m(SA[i].chemEbitda, SA[i].chemRev)}`).join(', ')}: FY22-23 rode a caustic price spike. Q1FY27: revenue ₹2,640 cr (+10%), EBITDA ₹491 cr (18.6%), led by chlorine derivatives and specialty (30% of revenue) while caustic volume fell 6% (captive power maintenance). The ECU fell to ₹35,911/t from ₹37,955 in Q4FY26. New: CPVC 50K TPA (commissioned Aug-2026), ECH 50K TPA (commissioning Q2FY27), chlorine integration to ~68% and renewable power to 45% by FY27 exit.` },
    { pair: [
      { type: 'line', title: 'Segment EBITDA margins: fibre 7-17%, chemicals 13-22%', unit: 'EBITDA margin (%)', x: [...yrs, ...F.years], series: [{ name: 'Cellulosic fibres', values: [...SA.map(a => a.vsfEbitda / a.vsfRev * 100), ...F.years.map((_, i) => segE('vsf')[i] / segR('vsf')[i] * 100)].map(v => Math.round(v * 10) / 10), fmt: 'pct' }, { name: 'Chemicals', values: [...SA.map(a => a.chemEbitda / a.chemRev * 100), ...F.years.map((_, i) => segE('chem')[i] / segR('chem')[i] * 100)].map(v => Math.round(v * 10) / 10), fmt: 'pct' }], labels: 'last', min: 0, max: 25, source: 'AR segment notes; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA: fibre doubled from Q1FY26 to Q1FY27', unit: '₹ crore', x: QS.map(q => q.q), series: [{ name: 'Cellulosic fibres', values: QS.map(q => q.vsfEbitda), fmt: 'num' }, { name: 'Chemicals', values: QS.map(q => q.chemEbitda), fmt: 'num' }], labels: 'all', source: 'Quarterly presentations' },
    ] },
    { callout: `**Our view:** we assume fibre margins of ${X.AS.segments[0].marginPct.join(' / ')}% and chemicals ${X.AS.segments[1].marginPct.join(' / ')}% for FY27-29E: above the FY24-26 average, below Q1FY27. Both are price-takers to China. A return to FY23 (fibre 6.8%) or FY24 (chemicals 12.8%) would take ~₹1,200 cr off Sep-28E EBITDA, ~₹120 a share at ${X.MULT.base}x: our bear case.` },
  ],
};

const newbiz = {
  id: 'newbiz', nav: 'Paints & B2B', kicker: 'New businesses', title: 'Birla Opus and Birla Pivot: ₹4,200 cr of revenue in Q1FY27, losses halved, break-even not yet',
  blocks: [
    { p: `**Birla Opus** launched in Feb-2024 with ~₹10,000 cr committed to six plants (1,332 MLPA, ~24% of industry capacity, all running since Oct-2025). By Mar-2026 it claimed >10% revenue share of organised decorative paints, #3 behind Asian Paints and Berger. Q1FY27 revenue ₹1,661 cr (+64% YoY, +17% QoQ) after an 8.8% cumulative price increase; 12,100 towns, 55,000+ dealers, 1,450 franchise stores. Management guides >50% growth in FY27 and ₹10,000 cr of revenue within three years of the sixth plant, the point at which it says the business turns profitable. It has never disclosed paints EBITDA.` },
    { p: `**Birla Pivot** (launched 2023) sells steel, cement, bitumen, pipes, metals and chemicals to contractors and MSMEs with embedded credit. Q1FY27 revenue ₹2,548 cr (+75%), annualised run-rate above ₹10,000 cr; gross margins improving; EBITDA break-even guided by the exit of FY27. It is a trading business (purchases of stock-in-trade ₹8,625 cr in FY26): revenue is large, margins will be thin (~1-2% at best).` },
    { p: `Combined EBITDA of the two (a residual that also carries corporate costs): ₹${n0(SA[5].nbEbitda)} cr in FY26, ₹${n0(QS[0].nbEbitda)} cr in Q1FY26, ₹${n0(QS[3].nbEbitda)} cr in Q4FY26 and ₹${n0(QS[4].nbEbitda)} cr in Q1FY27. MOSL estimates the paints + B2B loss at ~₹140 cr in Q1FY27 vs ~₹300 cr a quarter before (12-Aug-2026). We forecast revenue of ₹${NB.paints.map(n0).join(' / ')} cr (paints) and ₹${NB.b2b.map(n0).join(' / ')} cr (B2B) for FY27-29E and combined EBITDA of ₹${NB.ebitda.map(n0).join(' / ')} cr.` },
    { exhibit: { type: 'table', title: 'New businesses: our build (₹ crore)', head: ['', 'FY26 (our split)', ...F.years], rows: [
      ['Birla Opus revenue', n0(SA[5].paintsRev), ...NB.paints.map(n0)], ['Birla Pivot revenue', n0(SA[5].b2bRev), ...NB.b2b.map(n0)],
      { hl: true, cells: ['**Combined revenue**', `**${n0(SA[5].nbRev)}**`, ...segR('nb').map(v => `**${n0(v)}**`)] },
      ['Combined EBITDA (incl. corporate costs)', n0(SA[5].nbEbitda), ...segE('nb').map(n0)], ['EBITDA margin', m(SA[5].nbEbitda, SA[5].nbRev), ...F.years.map((_, i) => m(segE('nb')[i], segR('nb')[i]))],
    ], source: 'GAM Research; Q1FY27 deck and call. FY26 split backed out of Q1FY27 growth rates (see gaps).' } },
    { callout: `**Our view:** Opus has bought distribution and share quickly; whether it can earn a paint-company margin (Asian Paints ~18-20%) or settles as a price-cutter is unknown. We value it the way brokers do, on ${VAL.OPUS_X.base}x Sep-28E sales (₹${n0(VAL.sepPaints)} cr), less the PV of losses to break-even; the bear case is 1x, roughly the capital put in.` },
  ],
};

const holdings = {
  id: 'holdings', nav: 'The holdings', kicker: 'Holding company', title: `Listed stakes worth ₹${n0(listedMv)} cr, ${n1(listedMv / mcap * 100)}% of Grasim's market value`,
  blocks: [
    { exhibit: { type: 'table', title: `Listed stakes at the ${X.ASOF_TXT} close`, head: ['Company', 'Stake', 'Shares (cr)', 'Price (₹)', 'Market value (₹ cr)', '₹ per Grasim share', 'Book in Grasim (₹ cr)'], rows: [
      ...LISTED.map(s => [s.name, s.pct, n1(s.shares), n0(s.px), n0(s.mv), n0(s.mv / SH), n0(s.book)]),
      { hl: true, cells: ['**Total**', '', '', '', `**${n0(listedMv)}**`, `**${n0(listedMv / SH)}**`, `**${n0(LISTED.reduce((t, s) => t + s.book, 0))}**`] },
    ], source: 'AR FY26 standalone notes 2.4-2.5 (shares, book); ABCL incl. ~8.09 cr shares bought in Jun-2026 (book incl. the ₹2,880 cr paid); NSE closes 30-Sep-2026' } },
    { p: `UltraTech is the engine: GAM's own UltraTech report (HOLD, ₹11,140) values it close to its price, and it pays Grasim a growing dividend (₹77.50 a share for FY25, ₹240 for FY26 = ₹3,968 cr received Aug-2026). ABCL pays no dividend and asked Grasim for ₹2,880 cr in Jun-2026. Grasim's market value has averaged ${n1(ratioMed)}% of the value of its UltraTech and ABCL stakes at quarter-ends since Jun-2021 (range ${n1(Math.min(...RH.map(r => r.ratio)))}-${n1(Math.max(...RH.map(r => r.ratio)))}%); it was ${n1(RNOW.ratio)}% on ${X.ASOF_TXT}, so the market already gives Grasim more credit than usual. Against its full look-through value (stakes at market plus our values for the standalone businesses, less debt) the price was ${n1(impliedDisc)}% lower on 30-Sep-2026, against a ${n1(VAL.DMED)}% median since Jun-2021 (MOSL, on its own conventions: 41% in Jul-2026, 38% in Aug-2026; 46-48% long-run).` },
    { callout: '**Why the discount exists:** value reaches Grasim\'s shareholders only as dividends (₹10 a share), the group routes cash to where it needs it (ABCL, renewables, paints), and selling a stake would trigger tax. We derive the discount from Grasim\'s own history (PLAYBOOK §4) and show the per-stake alternatives brokers use in Valuation.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real in fibre scale and through UltraTech; unproven in paints and B2B',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Business', 'Source of advantage', 'Verdict'], wide: [1, 2], rows: D.moat, source: 'GAM Research' } },
    { callout: '**Honest verdict:** Grasim\'s own businesses have scale, not pricing power: fibre and caustic prices are set in China. The durable moat sits in UltraTech, which Grasim controls but whose cash it can only take as dividends. Paints is a bet that capacity, distribution and a group balance sheet can buy a lasting #3 position; the evidence so far is share, not profit.' },
  ],
};

module.exports = { fibre, newbiz, holdings, moat };
