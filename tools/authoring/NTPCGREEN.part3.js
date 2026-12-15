// NTPC Green report, part 3: operations (CUF, generation, realisation, margin, receivables, leverage, capitalisation
// lag), growth (capacity vs guidance, capex per MW, funding, execution record) and the moat.
const X = require('./NTPCGREEN.ctx');
const { C, D, SA, QS, Q1, F, A, bld, CB, n0, n1, n2, CC } = X;
const yr = f => SA.find(a => a.fy === f), G25 = yr('FY25'), G26 = yr('FY26'), Q1P = QS.find(q => q.q === 'Q1FY26'), O = C.ops, FN = C.financeNote;
const ia = f => A.labels.indexOf(f), nd26 = A.borrowings[ia('FY26')] - A.cash[ia('FY26')] - A.investments[ia('FY26')] + CC[2026];
const runRate = Q1.ebitdaScr * 4, nd29 = -F.treasury[2];

const operations = {
  id: 'operations', nav: 'Operations', kicker: 'Operations', title: 'Generation doubled to 14.6 BU in FY26, but CUF slipped to 22.5% and 39% of the consolidated fleet was commissioned in the last week',
  blocks: [
    { p: `Group generation (including Ayana at 100%) rose from ${n0(G25.groupMu)} MU in FY25 to ${n0(G26.groupMu)} MU in FY26 (+112%) and ${n0(Q1.groupMu)} MU in Q1FY27 (+65% YoY; solar ${n0(Q1.solarMu)} MU, wind ${n0(Q1.windMu)} MU). Per MW, output fell: group CUF was ${G25.cufGroup}% in FY25 and ${G26.cufGroup}% in FY26, because of weaker sun and wind, grid curtailment (${n0(G26.curtailMu)} MU lost in FY26, ~₹90 cr of EBITDA; another ${G26.trasMu} MU of backing-down was compensated) and plants that ran only part of the year. In Q1FY27 solar CUF was ${Q1.cufSolar}% (${Q1P.cufSolar}% a year earlier) and wind ${Q1.cufWind}% (${Q1P.cufWind}%). Realisation is not disclosed: NGEL's older standalone fleet earned ₹${G26.standaloneRevPerKwh}/kWh in FY26; we estimate the consolidated blend at ~₹2.66 in Q1FY27 as Khavda and Bhadla (₹2.5-2.7 auctions) start earning.` },
    { exhibit: { type: 'table', title: 'Operating scorecard', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Group capacity incl. JVs, period end (MW)', n0(G25.groupMw), n0(G26.groupMw), 'n.d.', n0(Q1.groupMw)],
      ['Consolidated capacity, period end (MW)', 'n.d.', n0(G26.consMw), 'n.d.', `~${n0(Q1.consMw)}`],
      ['Group generation (MU)', n0(G25.groupMu), n0(G26.groupMu), n0(Q1P.groupMu), n0(Q1.groupMu)],
      ['Group CUF (%)', n1(G25.cufGroup), n1(G26.cufGroup), `${Q1P.cufGroup}`, `${Q1.cufGroup}`],
      ['Revenue (₹ cr, consolidated)', n0(G25.sales), n0(G26.sales), n0(Q1P.sales), n0(Q1.sales)],
      ['Operating EBITDA (₹ cr, Screener)', n0(G25.ebitdaScr), n0(G26.ebitdaScr), n0(Q1P.ebitdaScr), n0(Q1.ebitdaScr)],
      ['EBITDA margin (%)', n1(G25.ebitdaScr / G25.sales * 100), n1(G26.ebitdaScr / G26.sales * 100), n1(Q1P.ebitdaScr / Q1P.sales * 100), n1(Q1.ebitdaScr / Q1.sales * 100)],
      ['Debtor days (Screener)', '85', '78', '–', '–'],
      ['Finance cost capitalised into projects', `${n0(FN.fy25Capitalised)} of ${n0(FN.fy25Gross)} cr`, `${n0(FN.capitalised)} of ${n0(FN.gross)} cr (${FN.capitalisedPct}%)`, '–', '–'],
    ], source: 'AR FY26; Q1FY27 results; NTPC Q1FY27 operational feedback; Screener.in. Consolidated generation and project tariffs are not disclosed.' } },
    { p: `**Receivables and leverage.** Collections are clean: 100% of FY26 billing was realised and debtor days fell from 131 (FY24) to 78 (FY26) on Screener's basis (CRISIL ~91 days including unbilled revenue). Leverage is the problem: net debt including capital creditors was ₹${n0(nd26)} cr at Mar-26, ${n1(nd26 / G26.ebitdaScr)}x FY26 EBITDA and ${n1(nd26 / runRate)}x the Q1FY27 run-rate (₹${n0(runRate)} cr a year). In our model it is ₹${n0(nd29)} cr by FY29E, ${n1(nd29 / F.ebitda[2])}x FY29E EBITDA, because each year's debt funds plants that earn only the next year. **Capitalisation lag:** in FY26 NGEL capitalised ${FN.capitalisedPct}% of its interest into work in progress (₹${n0(FN.capitalised)} cr); as projects reach COD that interest moves to the P&L, which is why finance cost rose to ₹322 cr in Q1FY27 from ₹193 cr a year earlier.` },
    { callout: '**So what:** the plants work and the buyers pay. The P&L, though, is still catching up with the balance sheet: CWIP was ₹14,193 cr at Mar-26 and a third of capacity started earning only in FY27. FY27 is the first year the FY26 build shows up in full, which is why we expect EBITDA +54% and profit only +28%.' },
  ],
};

const guide = C.guidance;
const growth = {
  id: 'growth', nav: 'Growth plan & execution', kicker: 'Growth', title: '60 GW by FY32 needs ~8-11 GW a year; NGEL\'s best year so far was 4.2 GW. We model 5-6 GW a year incl. JVs',
  blocks: [
    { p: `The plan: ${guide.target}. For FY27 management guided ${guide.fy27.guidedGw}; ${guide.fy27.note}. FY28-29 plans are ~8 GW a year (${guide.fy28.guidedGw}; ${guide.fy29.guidedGw}). Capex is guided at ₹${n0(guide.capex.fy27)} / ${n0(guide.capex.fy28)} / ${n0(guide.capex.fy29)} cr for FY27-29 (${guide.capex.mix}). The record is weaker than the plan: FY26 was guided at ${guide.fy26.guidedGw}; the group delivered ${n0(guide.fy26.deliveredGroupMw)} MW (NTPC counts ${n0(guide.fy26.ntpcCountMw)} MW), 2,760 MW of it on 25-31 Mar-2026. ${guide.pipelineCut}.` },
    { exhibit: { type: 'table', title: 'Guidance against delivery', head: ['', 'Guided (group)', 'Delivered / GAM (group)', 'GAM consolidated'], rows: [
      ['FY25', 'n.d.', `${n0(G25.addGroupMw)} MW`, '–'],
      ['FY26', '6 GW at listing, then ~5 GW', `${n0(G26.addGroupMw)} MW (2,760 MW in the last week)`, '~3,700 MW'],
      ['FY27E', '7-8 GW (~1.9 GW via JVs)', `${n0(bld[0].add + CB.jvAddMw[0])} MW (Q1: 595 MW)`, `${n0(bld[0].add)} MW`],
      ['FY28E', '~8 GW', `${n0(bld[1].add + CB.jvAddMw[1])} MW`, `${n0(bld[1].add)} MW`],
      ['FY29E', '~8.4 GW', `${n0(bld[2].add + CB.jvAddMw[2])} MW`, `${n0(bld[2].add)} MW`],
      { hl: true, cells: ['**Group capacity, Mar-29E**', '**~34 GW on plan**', `**~${n1(bld[2].grp / 1000)} GW**`, `**${n0(bld[2].end)} MW**`] },
    ], source: 'NTPC Q4FY26 call (23-May-2026) and Analysts\' Meet (27-Jul-2026); AR FY26; GAM estimates' } },
    { exhibit: { type: 'table', title: 'Our consolidated capacity build', head: ['', 'FY26A', ...F.years], rows: [
      ['Capacity added (MW)', '~3,700', ...bld.map(r => n0(r.add))], ['Operating capacity, year end (MW)', n0(G26.consMw), ...bld.map(r => n0(r.end))],
      ['Average operating capacity (MW; additions weighted by time earned)', 'n.d.', ...bld.map(r => `${n0(r.avg)} (${Math.round(r.tw * 100)}%)`)],
      ['MU per average MW (CUF %)', 'n.d.', ...bld.map(r => `${n2(r.mpm)} (${n1(r.cuf)}%)`)], ['Generation sold (MU)', 'n.d.', ...bld.map(r => n0(r.mu))], ['Realisation (₹/kWh)', 'n.d.', ...bld.map(r => n2(r.rpk))],
      ['Power revenue (₹ cr)', n0(G26.energySales), ...bld.map(r => n0(r.pRev))], ['Other operating revenue (grants, consultancy)', '109', ...bld.map(r => n0(r.oth))],
      { hl: true, cells: ['**Revenue (₹ cr)**', `**${n0(G26.sales)}**`, ...F.sales.map(v => `**${n0(v)}**`)] },
      { hl: true, cells: ['**Operating EBITDA, Screener basis (₹ cr)**', `**${n0(G26.ebitdaScr)}**`, ...F.ebitda.map(v => `**${n0(v)}**`)] },
      ['Capex (₹ cr)', '15,266', ...F.capex.map(n0)],
    ], source: 'AR FY26; Screener.in; GAM estimates. Revenue check: Q1FY27 ₹1,107 cr leaves ₹1,079 cr a quarter for Q2-Q4 FY27E.' } },
    { p: `**Capex per MW.** FY26 capex of ₹15,266 cr (Screener) bought ~3,700 MW of consolidated capacity with CWIP roughly flat (₹13,983 cr → ₹14,193 cr), and capital creditors rose ₹1,517 cr: ~₹4.1-4.5 cr per MW all-in, mostly solar. Wind (4,904 MW of NREL's pipeline) costs ~₹7-8 cr per MW and storage ~₹1 cr per MWh (CMD, Jul-2026). ICICI Securities put capex at ~10x EBITDA on the operating fleet. **Funding:** the IPO's ₹9,946 cr net was spent by Sep-2025 (₹7,500 cr repaid NREL's loans); since then it is debt (₹5,000 cr of bonds approved for FY27; CRISIL AAA, 2-Jun-2026) and internal accruals of ~₹2,500 cr a year. ${guide.ntpcSupport}.` },
    { callout: `**Our view:** we assume ${bld.map(b => n1(b.add / 1000)).join(' / ')} GW of consolidated additions (group ~${bld.map((b, i) => n1((b.add + CB.jvAddMw[i]) / 1000)).join(' / ')} GW), better than FY26 but well below the plan, because connectivity (57% firm for FY27) and PPAs (66% tied for FY29) are not in NGEL's hands. Each extra GW a year above our path adds ~₹500 cr of EBITDA a year later but also ~₹4,500 cr of debt; at NGEL's returns it does little for the share price.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'The cheapest money in Indian renewables; no pricing power and an execution record still to build',
  blocks: [
    { p: D.moat },
    { verdicts: [
      ['Cost of capital', 'Strong', 'AAA/Stable (one notch from NTPC support); unsecured loans at 6.24-8.25%; 7.01% ten-year NCDs', 'Wins bids at returns private developers cannot accept'],
      ['Parent and land', 'Strong', 'NTPC as promoter and intermediary procurer; state JVs (RRVUNL, UPRVUNL, MAHAGENCO, CSPGCL, NREDCAP) for land and offtake', 'A pipeline of 30 GW without bidding for all of it'],
      ['Scale', 'Medium', '10.7 GW incl. JVs vs Adani Green\'s 20 GW; 16 GW under construction', 'Catching up, not leading'],
      ['Execution', 'Weak so far', 'Missed FY26 guidance (6 → 5 → 4.2 GW), last-week commissioning; 0.6 GW in Q1FY27 vs 7-8 GW for the year', 'The variable that decides EBITDA in FY28-29'],
      ['Pricing', 'None', 'Tariffs set in competitive auctions; storage and peak power pay more but need capital', 'Returns depend on cost and execution, not price'],
    ], head: ['Advantage', 'Verdict', 'Evidence', 'So what'], title: 'Competitive scorecard', source: 'CRISIL 2-Jun-2026; AR FY26; NTPC Q4FY26 call and Analysts\' Meet; GAM Research' },
  ],
};

module.exports = { operations, growth, moat };
