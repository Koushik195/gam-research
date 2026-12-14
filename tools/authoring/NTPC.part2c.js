// NTPC report, part 2c: NTPC Green Energy (the listed 89% subsidiary) and the new businesses (nuclear, pumped storage,
// batteries, hydrogen). What they are worth inside the SOTP and why we discount the stake.
const X = require('./NTPC.ctx');
const { n0, n1, n2, NG, OPS, K, C, B0, R, SH, price, mcap, ASJ, CAP } = X;
const NB = ASJ.ngelBuild, ngMcap = NB.shares * NB.price, ngPb = ngMcap / NB.bookMar26, ngPe = ngMcap / NG.patFY26;
const ngQ = X.SQ.filter(q => q.ngelPatCr != null);

const ngel = {
  id: 'ngel', nav: 'NTPC Green', kicker: 'Listed subsidiary', title: `NTPC Green Energy: ${Math.round(B0.ngel / price * 100)}% of NTPC's price for ~2% of its profit; we take it at market less 20%`,
  blocks: [
    { p: `NTPC Green Energy (NGEL) holds the group's solar and wind business. It listed on 27-Nov-2024 after a ₹10,000 cr fresh issue at ₹108; NTPC still owns ${NG.ntpcPct}% (750 cr of ${NB.shares} cr shares). In FY26 it earned ₹${n0(NG.revenueFY26)} cr of revenue, ₹${n0(NG.ebitdaFY26)} cr of EBITDA (an 87% margin, typical of contracted solar) and ₹${n0(NG.patFY26)} cr of profit; generation doubled to ${OPS.ngelGenBu.FY26} BU. Q1FY27 profit was ₹${NG.patQ1FY27} cr (+${Math.round((NG.patQ1FY27 / NG.patQ1FY26 - 1) * 100)}%). The plan is ~8 GW a year funded 80:20 debt:equity (capex ₹${n0(K.ngelCapex.FY27)} / ${n0(K.ngelCapex.FY28)} / ${n0(K.ngelCapex.FY29)} cr for FY27-29), but transmission has held back delivery (${NG.re2027}).` },
    { pair: [
      { type: 'column', title: 'NGEL quarterly profit: lumpy, growing from a small base', unit: '₹ crore (100%)', x: ngQ.map(q => q.q), series: [{ name: 'NGEL PAT', values: ngQ.map(q => q.ngelPatCr) }], labels: 'all', source: 'NGEL results (Screener.in)' },
      { type: 'hbar', title: `Price ÷ book, 30-Sep-2026: NGEL ${n1(ngPb)}x (${Math.round(ngPe)}x FY26 profit), NTPC's core ~${n2(X.coreImplied)}x`, unit: 'x', x: ['NGEL', 'NTPC (consolidated)', 'NTPC core (implied)'], series: [{ name: 'P/B', values: [Math.round(ngPb * 100) / 100, Math.round(X.pbNow.NTPC.cur * 100) / 100, Math.round(X.coreImplied * 100) / 100], fmt: 'n2' }], labels: 'all', source: `NGEL on Mar-26 book (market value ₹${n0(ngMcap)} cr at ₹${NB.price}); NTPC on latest published book; NTPC core = price less NGEL as in our SOTP, on Sep-28E core book. GAM Research` },
    ] },
    { exhibit: { type: 'table', title: 'The NGEL stake inside our SOTP (₹ per NTPC share)', head: ['', 'Value', 'How'], rows: [
      ['NGEL market value (100%)', `₹${n0(ngMcap)} cr`, `${NB.shares} cr shares × ₹${NB.price} (30-Sep-2026 close)`],
      [`NTPC's ${NB.stakePct}%`, `₹${n0(B0.ngelMkt)} cr`, '750 cr shares'],
      ['Less 20% holding-company discount', `₹${n0(B0.ngelMkt * 0.8)} cr`, 'House rule for listed stakes; the street uses 20-25%'],
      { hl: true, cells: ['**Per NTPC share**', `**₹${n1(B0.ngel)}**`, `**${Math.round(B0.ngel / V_tp() * 100)}% of our target; ${Math.round(B0.ngelMkt / mcap * 100)}% of NTPC's market value before the discount**`] },
      [`NTPC's share of NGEL book (taken out of the core)`, `₹${n1(B0.ngelBv)}`, `Average of Mar-28E and Mar-29E: Mar-26 ₹${n0(NB.bookMar26)} cr plus our profit, no new equity`],
    ], source: 'GAM Research (NTPC.val.js); NGEL shareholding and Screener.in' } },
    { callout: `**Why at market at all, when the market pays ${n1(ngPb)}x book for a business earning ~3% on equity?** Because the rule is the rule: a listed stake is valued at what it can be sold for, less a discount for being locked inside a parent. We flag the risk instead: at NTPC's own core multiple on NGEL's book, the stake would be worth ₹${n1(B0.mult * B0.ngelBv)} a share, not ₹${n1(B0.ngel)}, and our target would fall to ₹${n0(X.NGROWS[2].v)} (sensitivity table in the valuation section). NGEL's price has fallen from the ₹108 IPO price to ₹${NB.price}; a further fall moves our target ~₹${n1(B0.ngel / 10)} for every 10%.` },
  ],
};

const nb = C.newBusinesses;
const newbiz = {
  id: 'newbiz', nav: 'Nuclear and storage', kicker: 'Options', title: 'Nuclear, pumped storage and batteries: real plans, small numbers before FY32, not in our forecasts',
  blocks: [
    { exhibit: { type: 'table', title: 'The new businesses as of 30-Sep-2026', head: ['Business', 'What exists', 'When it matters', 'In our numbers?'], wide: [1], rows: [
      ['Nuclear', nb.nuclear, `First unit Nov-2032; targets ${CAP.targets.nuclearFy32Gw} GW by FY32, ${CAP.targets.nuclearFy37Gw} GW by FY37, ${CAP.targets.nuclearFy47Gw} GW by FY47`, 'Capex only (inside the group plan); no profit before FY32'],
      ['Pumped storage', nb.psp, `${CAP.targets.pspFy33Gw} GW by FY33`, 'Tehri PSP in the base (THDC)'],
      ['Batteries (BESS)', nb.bess, 'From FY27-28', 'Not separately'],
      ['Green hydrogen', nb.hydrogen, 'After FY30', 'No'],
    ].map(r => r.map(X.rup)), source: 'Analysts Meet (Jul-2026); AR FY26; company releases' } },
    { p: 'Two of these change the story more than the numbers. **Nuclear** is a regulated business too (tariffs set on cost), and a 2.8 GW project at ~₹20-25 crore per MW would add regulated equity roughly equal to one year of today\'s standalone additions; but the first unit is six years away and nuclear timelines in India have usually slipped. **Batteries at thermal stations** under regulated returns (CERC, Mar-2026) are the more immediate lever: they let coal plants keep earning while solar takes the afternoon.' },
    { callout: '**How we treat them:** inside the core multiple, with no separate value. The street\'s higher multiples (1.9-2.3x the power business) partly pay for these options today; we would rather see the first nuclear pour and NGEL\'s delivery before paying for them.' },
  ],
};
function V_tp() { return X.V.tp; }

module.exports = { ngel, newbiz };
