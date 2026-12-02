// Jindal Stainless report, part 3: stainless economics (volume × price × EBITDA per tonne), Indonesia and subsidiaries, moat.
const X = require('./JSL.ctx');
const { C, F, SA, QS, Q1, bld, EPT, eptAvg, MULT, shares, n0, n1, q26 } = X;
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple
const yv = f => SA.find(a => a.fy === f);

const steel = {
  id: 'steel', nav: 'Stainless economics', kicker: 'The core business', title: `EBITDA per tonne is the story: ₹18,800-21,400 in FY23-26, ₹${n0(Q1.ebitdaPerT)} in Q1FY27; we use ₹21,500 / 21,000 / 21,000`,
  blocks: [
    { p: `We forecast JSL as one stainless business: sales volume × revenue per tonne gives revenue; volume × EBITDA per tonne (Screener's operating profit, before other income) gives EBITDA. Volume: ${n1(bld[0].vol)} MT in FY27E (+${n0((bld[0].vol / 2.566 - 1) * 100)}%; guidance 7-9% before Q1's 7.3% fall), ${n1(bld[1].vol)} MT in FY28E as cold rolling reaches 2.67 MTPA and Indonesian slabs flow, ${n1(bld[2].vol)} MT in FY29E (the company targets 3.5 MT). EBITDA per tonne averaged ₹${n0(eptAvg(['FY23', 'FY24', 'FY25', 'FY26']))} over FY23-26 (₹${n0(EPT.FY22)} in the FY22 boom); Q1FY27 printed ₹${n0(Q1.ebitdaPerT)} on revenue per tonne of ₹${n0(Q1.revPerT)} as nickel and stainless prices rose, against the H1 guidance of ₹18,000-20,000.` },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: we assume less than Q1FY27, a little more than the FY23-26 average', unit: '₹ per tonne sold (Screener basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company sales volumes; GAM estimates FY27-29E. FY21 JSL alone.' },
      { type: 'column', title: 'Quarterly EBITDA per tonne: ₹16,100 (Q4FY25) to ₹22,900 (Q1FY27)', unit: '₹ per tonne (Screener basis)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in; company volumes (Q1-Q3FY25 derived from Motilal Oswal, 4-Aug-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'The stainless build (checked against the model)', head: ['', 'FY24', 'FY25', 'FY26', ...F.years], rows: [
      ['Sales volume (MT)', ...['FY24', 'FY25', 'FY26'].map(f => yv(f).salesMt.toFixed(2)), ...bld.map(r => r.vol.toFixed(2))],
      ['Revenue per tonne (₹)', ...['FY24', 'FY25', 'FY26'].map(f => n0(yv(f).revPerT)), ...bld.map(r => n0(r.nsr))],
      ['Revenue (₹ cr)', ...['FY24', 'FY25', 'FY26'].map(f => n0(yv(f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹, Screener basis)', ...['FY24', 'FY25', 'FY26'].map(f => n0(yv(f).ebitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...['FY24', 'FY25', 'FY26'].map(f => `**${n0(yv(f).screenerEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
      ['Memo: company EBITDA (₹ cr)', ...['FY24', 'FY25', 'FY26'].map(f => n0(yv(f).repEbitda)), '–', '–', '–'],
    ], source: 'Company (presentations, AR FY26), ICICI Direct (5-Aug-2026) volume history, Screener.in; GAM estimates. Revenue per tonne includes subsidiaries, exports and other operating revenue.' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹1,000', `±₹${perT(1000)} cr`, `±₹${perSh(1000)}`],
      ['Volume ±0.1 MT (at ₹21,000/t)', `±₹${n0(210)} cr`, `±₹${n0(210 * MULT.base / shares)}`],
      ['Anti-dumping duty lifts spreads ₹2,000/t', `+₹${perT(2000)} cr`, `+₹${perSh(2000)}`],
      ['Multiple ±0.5x', `–`, `±₹${n0(0.5 * X.ebSep / shares)}`],
    ], source: 'GAM Research' } },
    { callout: `**Our view:** our ₹21,000/t for FY28-29E sits below the street (Motilal Oswal ₹21,000-22,000, PL ₹23,277, ICICI Direct ₹24,514 for FY28E on the company's basis, which runs ~₹300-800/t above Screener's) and above guidance (₹18,000-20,000). JSL has earned more than ₹21,500/t (Screener basis) in only one full year, the FY22 boom. Each ₹1,000/t is worth ~₹${perSh(1000)} a share.` },
  ],
};

const other = {
  id: 'indonesia-subs', nav: 'Indonesia & subsidiaries', kicker: 'Beyond the core', title: 'Indonesia buys nickel security; the Indian subsidiaries add rolling capacity',
  blocks: [
    { p: `**Indonesia.** Indonesia makes most of the world's nickel pig iron (NPI), the cheap nickel unit behind low-cost stainless. JSL owns 49% of two businesses at the Indonesia Morowali Industrial Park (IMIP), run day to day by its local partner: **PT Cosan Metal Industry** (0.2 MTPA NPI smelter, bought for US$64 mn in 2023), whose EBITDA ran at ~US$3,000 per tonne of nickel in Q4FY26 against US$500-1,500 guided; and **PT Glory Metal** (1.2 MTPA melt shop, commissioned in FY26). JSL took board control of PT Glory Metal from 1-Jul-2025 (consolidated as a subsidiary) and gave it back from 1-Jul-2026 (now an associate); its right to take slabs or hot-rolled coil to India is unchanged. Indonesian ore policy (benchmark prices, export bans) can swing both. Associates and other investments are ₹${n0(q26.inv)} cr at book (Mar-26), inside our net debt.` },
    { p: '**Indian subsidiaries.** Jindal United Steel (3.2 MTPA hot strip mill) rolls JSL\'s slabs; Chromeni (0.6 MTPA cold rolling at Mundra) ran at 80-85% and kept running through the gas shortage on piped gas; JSL Super Steel (ex-Rathi, long products) at ~70%; Rabirun (pipes) adds cold rolling in FY28; Jindal Stainless Steelway opened a fabrication unit at Patalganga (~₹125 cr). All were EBITDA-positive in FY26 (Q4FY26 call). None is disclosed separately each quarter.' },
    { exhibit: { type: 'table', title: 'Assets outside the core EBITDA line', head: ['Asset', 'What it is', 'How we value it'], wide: [1, 2], rows: [
      ['PT Cosan Metal Industry (49%)', 'NPI smelter, Indonesia', 'At book inside investments; profit share in other income'],
      ['PT Glory Metal Indonesia (49%, associate from 1-Jul-2026)', '1.2 MTPA melt shop', 'At book; slabs bought by JSL; profit share in other income (ramp-up)'],
      ['Renewable-power SPVs (26-36%)', 'Captive solar/wind hybrid power', 'At book'],
      ['Maharashtra greenfield (land acquisition)', 'Eventual 4 MTPA coastal plant', 'Not valued: no cost or timetable by 30-Sep-2026'],
    ], source: 'AR FY26 (group structure, note 5A); Q4FY26 and Q1FY27 calls; GAM Research' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale, range and reach are real; pricing power is not',
  blocks: [
    { verdicts: [
      ['Scale and market position', 'Strong', '2.57 MT sold against Indian consumption of 5.16 MT (FY26); 4.2 MTPA melt; the largest Indian producer with a full flat range.', 'First call for large buyers (railways, autos, appliances).'],
      ['Product range and grades', 'Moderate', '120+ grades incl. duplex and specials (nuclear, defence, coin blanks); Q1FY27 mix 47% 300 series.', 'Better margins on specials; most volume is commodity.'],
      ['Cost position', 'Moderate', 'Scrap-based EAFs, captive hot strip mill, ferrochrome; Indonesian NPI. Exposed to imported fuel (Q1FY27).', 'Competitive in India; Indonesian mills are cheaper.'],
      ['Pricing power', 'Weak', 'Prices follow import parity (China, Indonesia, Vietnam); guidance needs anti-dumping duty to rise.', 'Spread set by the global cycle and trade policy.'],
      ['Balance sheet', 'Strong', 'Net debt ~0.5x EBITDA; AA/Positive; expansions funded from cash.', 'Can invest through a downturn.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q1FY27 presentation and call; GAM' },
    { callout: '**Honest verdict:** JSL has a scale moat inside India, which shows in returns (ROCE 18-22% since FY23) and in its ability to keep growing volume. It does not have pricing power: its spread is set by Chinese and Indonesian export prices, and the anti-dumping case is the company asking the state for the protection it cannot create itself.' },
  ],
};

module.exports = { steel, other, moat };
