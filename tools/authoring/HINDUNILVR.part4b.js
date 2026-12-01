// HUL report, part 4b: management & governance, our forecasts vs the street (with the other-income build).
const X = require('./HINDUNILVR.ctx');
const { C, F, AS, n0, n1, SEGS, SNAME, oiTreas, openCash, oi26, treas26, yieldAdj26, yieldOpen26, yieldGross, ttmOi, netCash26, TR, CONS, mosl, jm, bob, idir, pl, YRS, segShare } = X;
const MG = C.management;

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: a well-run MNC subsidiary with a new CEO and CFO; minorities pay the parent 3.2% of turnover and do not set strategy',
  blocks: [
    { p: `HUL is led by Priya Nair, MD & CEO since 1-Aug-2025 (five-year term), who succeeded Rohit Jawa, and Niranjan Gupta, Executive Director Finance & CFO since 1-Nov-2025 (CFO-designate from Sep-2025), who succeeded Ritesh Tiwari. Both are Unilever appointments. The chair is Nitin Paranjpe (non-executive, non-independent). Independent directors include Ashu Suyash (Audit Committee chair), Ranjay Gulati, Neelam Dhawan, Tarun Bajaj and Bobby Parikh (from Dec-2025); the board met ten times in FY26; all five board committees are chaired by independent directors. The new team reorganised HUL into a unified India structure with a Chief Marketing Officer, an India R&D unit and a dedicated quick-commerce organisation. HUL holds quarterly calls, publishes transcripts and decks and reports PAT before exceptional items, USG and UVG every quarter.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'Evidence'], wide: [2], rows: [
      ['Control and board', 'AMBER', '61.9% parent; independent directors chair all committees; non-independent chair from Unilever'],
      ['Related parties and fees', 'AMBER', 'Royalty + central services raised to 3.45% of turnover (2023) by the board; agreement renews in Jan-2028'],
      ['Portfolio decisions', 'AMBER', 'Ice-cream demerger followed Unilever\'s global separation; done 1:1 to all shareholders (fair to minorities), but the timing and scope were set by the parent'],
      ['Disclosure and communication', 'GREEN', 'Quarterly USG/UVG, segment revenue and margins, PAT bei; investor day with a stated growth algorithm'],
      ['Capital allocation', 'AMBER', '~90-95% payouts for years; FY26 acquisitions (₹3,489 cr) richly priced; capex step-up to 3% of turnover'],
      ['Accounts and audit', 'GREEN', 'Walker Chandiok & Co LLP; unmodified opinion; exceptional items disclosed in detail'],
      ['Management stability', 'AMBER', 'CEO changed in Aug-2025 (Rohit Jawa to Priya Nair) and CFO in Nov-2025 (Ritesh Tiwari to Niranjan Gupta); strategy reset under the new team'],
      ['Pay', 'AMBER', `${MG.payRatio}`],
    ], source: 'AR FY26 (Board report, corporate governance report, remuneration annexure, notes 35, 46); Q4FY26 call' } },
    { callout: '**Overall: AMBER-GREEN.** HUL is among the best-governed MNC subsidiaries in India: transparent, conservative accounts, high payouts and a fair 1:1 demerger. Minorities are passengers on strategy and fees: Unilever decides which brands HUL gets, what it pays for them and what is separated or sold. The 2023 fee increase shows how the parent\'s take can rise through the licence agreements; the Jan-2028 renewal is the next test.' },
  ],
};

const SF = [['Motilal Oswal (6-Sep-26)', mosl], ['JM Financial (28-Jul-26)', jm], ['BOB Capital (28-Jul-26)', bob], ['ICICI Direct (29-Jul-26)', idir], ['PL (28-Jul-26, standalone)', pl]];
const eps = (s, y) => (s?.eps?.[y] != null ? n1(s.eps[y]) : '–');
const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}, ${Math.abs(Math.round((F.eps[0] / CONS.FY27E - 1) * 100))}% / ${Math.abs(Math.round((F.eps[1] / CONS.FY28E - 1) * 100))}% below consensus for FY27-28E: similar revenue, slightly lower margins and other income`,
  blocks: [
    { p: `We forecast revenue of ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr for FY27-29E (+{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}), EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} on revenue (about 0.2pp higher on the company's turnover basis, inside the 22-24% band) and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}}. EPS growth on FY26's ₹43.9 before one-offs is ${n1((F.eps[0] / 43.86 - 1) * 100)}% / {{F.epsGrowth.1|pct}} / {{F.epsGrowth.2|pct}} (on reported FY26 EPS of ₹64.0 the FY27 figure is −27%, because of the demerger gain). Our revenue is in line with JM Financial and BOB Capital; our EPS is ~${Math.abs(Math.round((F.eps[1] / CONS.FY28E - 1) * 100))}% below Bloomberg consensus for FY28E (₹${CONS.FY28E}) and ~${Math.abs(Math.round((F.eps[1] / mosl.eps.FY28E - 1) * 100))}% below Motilal Oswal (₹${mosl.eps.FY28E}), mainly because we model lower other income (net cash fell by ₹3,900 cr in FY26) and do not assume the margin moves to the top of the band.` },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['', 'FY27E', 'FY28E', 'FY29E'], rows: [
      { hl: true, cells: ['**GAM**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**'] },
      ['Bloomberg consensus (via BOBCAPS, Jul-2026)', n1(CONS.FY27E), n1(CONS.FY28E), '–'],
      ...SF.map(([nm, s]) => [nm, eps(s, 'FY27E'), eps(s, 'FY28E'), eps(s, 'FY29E')]),
    ], source: 'Broker notes as cited in deep.json; PL is standalone; GAM' } },
    { exhibit: { type: 'column', title: 'FY28E EPS: GAM at the low end of the street', unit: 'FY28E EPS (₹)', x: ['GAM', 'Consensus', ...SF.filter(([, s]) => s?.eps?.FY28E).map(([nm]) => nm.split(' (')[0])], series: [{ name: 'FY28E EPS', values: [Math.round(F.eps[1] * 10) / 10, CONS.FY28E, ...SF.filter(([, s]) => s?.eps?.FY28E).map(([, s]) => s.eps.FY28E)], fmt: 'n1' }], labels: 'all', highlight: 'GAM', source: 'Broker notes; GAM' } },
    { exhibit: { type: 'table', title: 'Our main assumptions and why', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ...SEGS.filter(s => s.key !== 'ot').map(s => [`${SNAME[s.key]} growth / EBITDA margin`, ...s.growth.map((g2, i) => `${g2}% / ${s.marginPct[i]}%`), s._why.split('. ')[0] + '.']),
      ['Revenue growth (sum of segments)', '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}', 'Checked in HINDUNILVR.ctx.js'],
      ['EBITDA margin (revenue basis)', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', 'Inside the 22-24% band (turnover basis); H1FY27 at the low end'],
      ['Capex (₹ cr)', ...AS.capex.map(n0), 'From ~2% to ~3% of turnover (investor day); ₹2,000 cr liquids programme'],
      ['Tax rate incl. minorities', ...AS.taxRate.map(t => t + '%'), 'Q1FY27 26.3% + ~0.2% minorities'],
      ['Payout', ...AS.payout.map(t => t + '%'), 'FY23-26: 90-97% of EPS before one-offs; more capex and deals'],
    ], source: 'GAM Research (assumptions.json)' } },
    { exhibit: { type: 'table', title: 'Other income: built from its parts (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Opening net cash (treasury less leases)', n0(TR.mar25.net), ...openCash.map(n0), `FY27E: Mar-26 company basis (₹${n0(TR.mar26.gross)} cr less ₹${n0(TR.mar26.leases)} cr of leases); then the model's year-end net cash after dividends`],
      ['Treasury yield on opening net cash', `${n1(yieldOpen26)}% (${n1(yieldAdj26)}% after Minimalist)`, ...AS.treasuryYield.map(x => x.toFixed(1) + '%'), `Gross-balance yield ${n1(yieldGross.FY25)}% (FY25), ${n1(yieldGross.FY26)}% (FY26); repo 5.25%. Above money-market rates because leases are netted and cash builds within each year before July and November dividends`],
      ['Treasury income (deposits, CP/CDs, liquid funds)', n0(treas26), ...oiTreas.map(n0), 'Yield × opening net cash'],
      ['Interest on tax refunds and other', n0(oi26.otherInterest + oi26.writeBack + oi26.misc), ...AS.otherIncome.map(n0), '₹7 cr (FY24), ₹124 cr (FY25), ₹182 cr (FY26) + write-backs; we use ₹100 cr'],
      ['Memo: exceptional items (shown separately, not in the total; not forecast)', '(235)', '0', '0', '0', 'Portfolio gains and losses, restructuring, tax settlements'],
      { hl: true, cells: ['**Total other income (model)**', `**${n0(oi26.total)}**`, ...F.otherIncome.map(v => `**${n0(v)}**`), `Twelve months to Jun-26: ₹${n0(ttmOi)} cr; FY27E lower because opening net cash is ₹${n0(TR.mar25.net - netCash26)} cr below a year earlier`] },
    ], source: 'AR FY25-26 consolidated notes (cash, deposits, investments, other income note 28); Screener.in quarterly schedules; RBI (5-Aug-2026); GAM (checked in HINDUNILVR.ctx.js)' } },
  ],
};

module.exports = { governance, forecasts };
