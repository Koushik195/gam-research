// NTPC report, part 2: what the group is (standalone, subsidiaries, JVs; capacity by fuel; where profit comes from),
// history, and the industry with the listed power peers. Regulated model, growth pipeline and operations are in part2b;
// NGEL and the new businesses in part2c (re-exported here).
const X = require('./NTPC.ctx');
const { n0, n1, n2, rup, CAP, OPS, BR, C, P, pbNow, shortName, price, mcap, SET } = X;
const op = CAP.opJun26Gw, uc = CAP.underConstructionGw, f26 = BR.FY26;
const subsNet = f26.subs + f26.subDiv, jvNet = f26.jvs + f26.jvDiv;
const peerRows = ['NTPC', ...SET].map(s => { const p = P[s], pb = pbNow[s]; return [s === 'NTPC' ? '**NTPC**' : shortName(s), n0(s === 'NTPC' ? mcap : p.mcapCr), n0(p.revenue), `${n1(p.ebitdaMargin)}%`, `${n1(p.roe)}%`, n1(p.pe), n1(p.evEbitda), n2(pb.cur)]; });

const business = {
  id: 'business', nav: 'What it does', kicker: 'Business', title: `What NTPC is: India's largest generator, ${n1(op.total)} GW across the parent, its subsidiaries and joint ventures; three-quarters coal`,
  blocks: [
    { p: `NTPC makes about a quarter of India's electricity from ~17% of its capacity. At Jun-2026 the group ran ${n1(op.total)} GW: **coal ${n1(op.coal)} GW**, gas ${n1(op.gas)} GW (mostly idle: gas plants ran at ${OPS.gasPlfPct.FY26}% PLF in FY26), hydro ${n1(op.hydro)} GW plus ${n1(op.psp)} GW of pumped storage, solar ${n1(op.solar)} GW and wind ${n1(op.wind)} GW. The parent (NTPC Ltd, "standalone") owns ${n1(CAP.byOwnerGw.standalone)} GW, almost all coal; subsidiaries ${n1(CAP.byOwnerGw.subsidiaries)} GW (THDC and NEEPCO hydro, NTPC Green Energy's solar and wind, PVUNL and BRBCL coal); 50:50 joint ventures with state utilities, SAIL and others ${n1(CAP.byOwnerGw.jvs)} GW. Another ${n1(uc.total)} GW is being built (coal ${n1(uc.coal)} GW, hydro and pumped storage ${n1(uc.hydroPsp)} GW, renewables ${n1(uc.re)} GW).` },
    { p: 'Almost all of the thermal and hydro capacity sells power to state distribution companies under 25-year agreements at tariffs set by the Central Electricity Regulatory Commission (CERC) on a cost-plus basis: NTPC recovers its fuel cost and earns a fixed return on the equity it has invested. Renewables (NGEL) sell at fixed tariffs won in auctions. Smaller lines: power trading (NVVN), consultancy, and coal from its own mines (NTPC Mining).' },
    { pair: [
      { type: 'hbar', title: `Operating capacity by fuel, Jun-2026: coal ${Math.round(op.coal / op.total * 100)}%`, unit: 'GW', x: ['Coal', 'Gas', 'Hydro', 'Pumped storage', 'Solar', 'Wind'], series: [{ name: 'Jun-2026', values: [op.coal, op.gas, op.hydro, op.psp, op.solar, op.wind], fmt: 'n1' }], labels: 'all', source: 'Analysts Meet presentation (27-Jul-2026)' },
      { type: 'hbar', title: `Under construction, ${n1(uc.total)} GW: almost half is renewables`, unit: 'GW', x: ['Coal', 'Hydro and pumped storage', 'Renewables'], series: [{ name: 'Jun-2026', values: [uc.coal, uc.hydroPsp, uc.re], fmt: 'n1' }], labels: 'all', source: 'Q1FY27 operational & financial snapshot' },
    ] },
    { exhibit: { type: 'table', title: 'Where FY26 profit came from (₹ crore; company profit bridge)', head: ['Part', 'FY25', 'FY26', 'Q1FY27', 'Share of FY26 group profit'], rows: [
      ['NTPC standalone PAT (incl. dividends from subsidiaries and JVs)', n0(BR.FY25.standalone), n0(f26.standalone), n0(BR.Q1FY27.standalone), `${Math.round(f26.standalone / f26.group * 100)}%`],
      ['  of which one-offs (reported less the company\'s adjusted PAT)', n0(BR.FY25.standalone - C.standalone.adjPat.FY25), n0(f26.standalone - C.standalone.adjPat.FY26), n0(BR.Q1FY27.standalone - C.standalone.adjPat.Q1FY27), ''],
      ['Subsidiaries\' profit (100%)', n0(BR.FY25.subs), n0(f26.subs), n0(BR.Q1FY27.subs), `${Math.round(f26.subs / f26.group * 100)}%`],
      ['Share of JV profit', n0(BR.FY25.jvs), n0(f26.jvs), n0(BR.Q1FY27.jvs), `${Math.round(f26.jvs / f26.group * 100)}%`],
      ['Less dividends from subsidiaries and JVs (counted twice otherwise)', n0(BR.FY25.subDiv + BR.FY25.jvDiv), n0(f26.subDiv + f26.jvDiv), n0(BR.Q1FY27.subDiv + BR.Q1FY27.jvDiv), ''],
      ['Impairment reversal and other', n0(BR.FY25.impairment + BR.FY25.other), n0(f26.impairment + f26.other), n0(BR.Q1FY27.impairment + BR.Q1FY27.other), ''],
      { hl: true, cells: ['**Group profit (before minorities)**', `**${n0(BR.FY25.group)}**`, `**${n0(f26.group)}**`, `**${n0(BR.Q1FY27.group)}**`, '**100%**'] },
    ], source: 'Q4FY26 and Q1FY27 operational & financial snapshots; GAM Research. Minorities were ₹493 cr in FY26 and ₹175 cr in Q1FY27.' } },
    { callout: `**Why this matters for the valuation:** about four-fifths of group profit is the parent's regulated coal fleet; subsidiaries and JVs add ~${Math.round((subsNet + jvNet) / f26.group * 100)}% net of the dividends they pay up. The one part the market prices separately is NTPC Green Energy, listed since Nov-2024: NTPC's 89% was worth ₹${n0(X.B0.ngelMkt)} cr at the 30-Sep close, ${Math.round(X.B0.ngelMkt / mcap * 100)}% of NTPC's own market value, against ~2% of group profit.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: fifty years from a government coal builder to a listed group that wants to be 60% non-fossil by 2037',
  blocks: [
    { exhibit: { type: 'table', title: 'Key dates', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['1975', 'Incorporated by the Government of India to build large coal plants (Singrauli first)', 'Pit-head coal at scale is still the core'],
      ['2004', 'Listed (IPO); GoI kept ~90%', 'Stake later cut by sales and ETFs to 51.1%'],
      ['2010s', 'Became a Maharatna; regulated equity grew with 800 MW supercritical units; acquired stakes in state plants', 'Cost-plus tariffs made growth = regulated equity'],
      ['2014-20', 'Took over THDC (74.5%) and NEEPCO (100%) from GoI (Mar-2020); first captive coal from Pakri Barwadih (FY17)', 'Hydro and fuel security added'],
      ['FY22-24', 'Renewables pushed into NTPC Green Energy (incorporated Apr-2022); power demand surged after Covid', 'Coal PLF rose to ~77% in FY25'],
      ['Jul-2023 to Sep-2024', `Power and PSU stocks re-rated: NTPC from ~₹189 (Jun-2023 weekly close) to a ₹437 peak (27-Sep-2024)`, 'Forward P/B rose from under 1x to ~2x'],
      ['Nov-2024', 'NGEL IPO: ₹10,000 cr fresh issue at ₹108; NTPC keeps 89.01%', 'A listed stake inside NTPC'],
      ['FY26', `Record 9.6 GW added (incl. Sinnar 1,350 MW bought with Mahagenco, Feb-2026); mines moved to NTPC Mining; switched to the new tax regime`, 'Reported PAT +15%; adjusted +8%'],
      ['Jul-2026', 'Analysts Meet: 150 GW by FY32 and 250 GW by FY37; ₹16.86 lakh cr capex plan; nuclear EPC tender', 'Capex roughly doubles from FY28'],
      ['30-Sep-2026', `Close ₹${n0(price)}`, `${Math.round((1 - price / 436.9) * 100)}% below the Sep-2024 peak; near the 52-week low (₹319.9)`],
    ].map(r => r.map(rup)), source: 'Company filings and annual reports; Screener.in prices' } },
    { callout: '**What the history says:** NTPC has grown in steps whenever the government needed capacity, and its returns are set by the regulator, not the market. The 2023-24 re-rating priced NTPC as a growth story (renewables, nuclear, storage); since the Sep-2024 peak the stock has lost about a quarter as earnings grew 6-8% a year and renewable additions lagged plans.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & peers', kicker: 'Industry', title: 'Industry: demand set to grow ~6-7% a year, solar taking the day, coal still carrying the evening peak',
  blocks: [
    { p: `India used ~1,708 billion units of electricity in FY26; peak demand reached 245 GW in FY26 and a record 271 GW in May-2026; NITI Aayog projects 8,100 billion units by FY50, ~6.7% a year (Analysts Meet). Half of installed capacity has been non-fossil since Jun-2025, but solar works only in the day: coal plants now ramp down at noon and up for the evening. That is why NTPC's coal PLF fell from ${OPS.coalPlfPct.FY25}% in FY25 to ${OPS.coalPlfPct.FY26}% in FY26 even as demand grew, and why regulators are discussing lower technical minimums (55% to 40%) and battery storage at thermal stations. For a regulated generator, lower PLF costs incentives, not the fixed charge, as long as the plant is available.` },
    { exhibit: { type: 'table', title: 'Listed power peers, the sector-factor set (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'ROE', 'P/E (x)', 'EV/EBITDA (x)', 'P/B (x, exact book)'], rows: peerRows, source: 'asof-peers (Screener.in, NSE close 30-Sep-2026); P/B = close ÷ latest published book value per share. Excluded from the set as distorted (PLAYBOOK §7c): Adani Power, Reliance Power, JP Power, Adani Green, Adani Energy Solutions; NTPC Green and ACME Solar lack five years of history.' } },
    { callout: `**Where NTPC sits:** the cheapest large regulated name on earnings (P/E ${n1(P.NTPC.pe)}x vs Power Grid ${n1(P.POWERGRID.pe)}x and NHPC ${n1(P.NHPC.pe)}x) and on book (${n2(pbNow.NTPC.cur)}x vs ${n2(pbNow.POWERGRID.cur)}x and ${n2(pbNow.NHPC.cur)}x). Power Grid earns a similar regulated return with no fuel or PLF risk; NHPC is priced for its hydro pipeline. Private names (Tata Power, JSW Energy, Torrent) trade at 2.8-3.3x book on faster growth and merchant or retail exposure.` },
  ],
};

module.exports = { business, history, industry, ...require('./NTPC.part2b'), ...require('./NTPC.part2c') };
