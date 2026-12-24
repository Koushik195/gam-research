// CMPDI report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./CMPDI.ctx');
const { C, D, A, ROOT, n0, n1, rup, b, Q1, FY26, LINES, LAB, yr } = X;
const P = C.profile, SEG = FY26.segments, CL = C.clients, DR = C.drilling27;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['CMPDI', 'ENGINERSIN', 'RITES', 'IRCON', 'RVNL', 'NBCC', 'COALINDIA'];
const pct = (p, r) => `${n1(p / r * 100)}%`;
const what = {
  pd: 'Mine plans and project reports for new and expanding mines, engineering design, project-management consultancy, e-auction and other services to Coal India and the Ministry of Coal',
  ex: 'Drilling (own rigs and outsourced), geophysical logging, 2D/3D seismic surveys and geological reports that prove coal and mineral reserves; largely paid for by Coal India and the Ministry of Coal\'s exploration scheme',
  geo: 'Satellite and drone surveys, land-use and reclamation monitoring, volumetric measurement of coal stocks and overburden removal',
  env: 'Environmental impact assessments, environment-management plans, air and water monitoring, laboratory testing and mine-closure plans',
};

const business = {
  id: 'business', nav: 'What CMPDI does', kicker: 'The business', title: 'Coal India\'s planning arm: four services, one dominant client group',
  blocks: [
    { p: `CMPDI (Central Mine Planning & Design Institute) was set up in 1975 to plan Coal India's mines. It is a public-sector company under the Ministry of Coal, ${rup(P.status.split(';')[1].trim())}, with headquarters in Ranchi, seven regional institutes (Asansol, Dhanbad, Ranchi, Nagpur, Bilaspur, Singrauli, Bhubaneswar) with accredited laboratories and ${n0(P.employees.dec25)} employees at December 2025 (${n0(P.employees.mar23)} at March 2023). It explores coal and mineral blocks, writes the geological reports that prove reserves, plans and designs mines, and monitors their environment until closure. CRISIL puts its share of India's mining-consultancy market at 61% in FY25. It earned ₹${n0(A.sales[b])} cr of revenue in FY26 and ₹${n0(A.pat[b])} cr of profit.` },
    { p: `**Why the mix matters.** In FY26, before the back pay, exploration earned ${pct(yr('FY26').exProfitX, SEG.ex.rev)} of its revenue as segment profit, planning & design ${pct(yr('FY26').pdProfitX, SEG.pd.rev)}, geomatics ${pct(yr('FY26').geoProfitX, SEG.geo.rev)} and environment ${pct(yr('FY26').envProfitX, SEG.env.rev)}. Exploration is ${Math.round(SEG.ex.rev / A.sales[b] * 100)}% of revenue but only ${Math.round(yr('FY26').exProfitX / (SEG.total + FY26.oneOff.payRevisionArrears) * 100)}% of segment profit; geomatics and environment, ${Math.round((SEG.geo.rev + SEG.env.rev) / A.sales[b] * 100)}% of revenue, make ${Math.round((yr('FY26').geoProfitX + yr('FY26').envProfitX) / (SEG.total + FY26.oneOff.payRevisionArrears) * 100)}% of it. The split depends on how CMPDI allocates shared costs, so we read it as direction, not precision.` },
    { exhibit: { type: 'table', title: 'The four service lines (₹ crore)', head: ['Service line', 'FY25 revenue', 'FY26 revenue', 'FY26 segment profit', 'Margin', 'Before back pay', 'What it is'], wide: [6], rows: [
      ...LINES.map(k => [LAB[k], n0(SEG[k].revPrev), n0(SEG[k].rev), n1(SEG[k].profit), pct(SEG[k].profit, SEG[k].rev), pct(yr('FY26')[k + 'ProfitX'], SEG[k].rev), what[k]]),
      { hl: true, cells: ['**Total**', `**${n0(FY26.revenuePrev)}**`, `**${n0(A.sales[b])}**`, `**${n0(SEG.total)}**`, `**${pct(SEG.total, A.sales[b])}**`, `**${pct(SEG.total + FY26.oneOff.payRevisionArrears, A.sales[b])}**`, 'Before other income (₹81 cr) and tax'] },
    ], source: 'CMPDI FY26 results presentation (21-Apr-2026), p.5 and p.10-13; back pay by line from the same deck' } },
    { exhibit: { type: 'table', title: 'Company facts', head: ['', 'Detail'], wide: [1], rows: [
      ['Shares', rup(P.sharesText)], ['Owners', rup(`Coal India Ltd 85.00% (promoter); the President of India (Ministry of Coal) is also named as promoter. Public 15% since the March-2026 IPO`)],
      ['Employees', `${n0(P.employees.dec25)} at December 2025 (${n0(P.employees.executivesDec25)} executives); ${n0(P.employees.mar25)} at March 2025`],
      ['How work is won', rup(CL.nomination)], ['Clients', `${CL.clientCount['Mar-23']} (Mar-23) to ${CL.clientCount['Dec-25']} (Dec-25); top ten = ${CL.top10Share['9MFY26']}% of revenue (9MFY26)`],
      ['Capital employed', `Net worth ₹${n0(FY26.balance.netWorth)} cr; cash and deposits ₹${n0(FY26.balance.cash + FY26.balance.deposits)} cr; no borrowings`],
    ], source: 'CMPDI RHP (12-Mar-2026); AR FY26; Q1FY27 presentation' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Fifty years inside Coal India, a 15% sale in March 2026, and a listing below the issue price',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ...C.corporateActions.map(r => r.map(rup)),
      ['Jul-Sep 2026', `Stock rises to ₹${n0(X.hiPx[1])} (${X.sd(X.hiPx[0])}), then falls`, `₹${n1(X.price)} on ${X.ASOF_TXT}: ${Math.round((X.price / C.ipo.issuePrice - 1) * 100)}% above the ₹${C.ipo.issuePrice} issue price, ${Math.round((1 - X.price / X.hiPx[1]) * 100)}% below the July high`],
    ], source: 'CMPDI RHP and AR FY26; exchange filings; Screener.in prices' } },
    { callout: `**Corporate actions and per-share data:** the IPO was an offer for sale by Coal India: no new shares, no money to CMPDI, and the share count stayed at ${n1(C.profile.shares)} crore (face value ₹2; the shares were split from ₹1,000 face value before the IPO, and Screener's EPS history is restated on the 71.40 crore count, as the annual report does). Coal India received about ₹1,842 cr. There are no bonus issues, buybacks or acquisitions to adjust for. Our data adjustments are in CMPDI.patch.js: Screener's tax-rate row is moved back one column and its dividend-payout row is replaced with declared dividends.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Mining consultancy is a ₹3,400 cr market; CMPDI\'s part of it moves with Coal India\'s plans',
  blocks: [
    { p: `CRISIL (in the RHP) puts India's mining-consultancy market at ₹3,425 cr in FY25, growing 4.8% a year to ₹4,327 cr by FY30: a small market that CMPDI dominates. Its revenue is set less by the market than by two budgets: Coal India's (66-67% of revenue in FY25-9MFY26) and the Ministry of Coal's exploration scheme (35-37%, partly overlapping, since much of that exploration is in Coal India's blocks). Coal India produced 768 MT in FY26 against 781 MT in FY25, and 4.5% less in April-August 2026; it aims for 815 MT in FY27 and 1,000 MT by FY30 and keeps capex near ₹16,500 cr. Commercial and captive mines, auctioned to private and state companies, are the growing source of non-Coal-India work; mine closure and critical minerals are new ones.` },
    { exhibit: { type: 'table', title: 'Forces acting on CMPDI\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for CMPDI'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter revenue growth: CMPDI, government consultants and Coal India', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'CMPDI', source: 'Screener.in (CMPDI standalone; others consolidated)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: CMPDI earns more than any government consultant', unit: 'EBITDA margin, FY26 (%)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => s === 'CMPDI' ? Math.round(A.ebitdaMargin[b] * 10) / 10 : X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'CMPDI', source: 'Screener.in (FY26)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the money reaches CMPDI by nomination; the risk is that the money slows',
  blocks: [
    { verdicts: [
      ['Coal India\'s new and expanded mines', 'Yes', `Planning & design revenue ₹${n0(FY26.segments.pd.revPrev)} cr (FY25) to ₹${n0(FY26.segments.pd.rev)} cr (FY26); +26% in Q1FY27`, 'Nominated work; volume depends on how many projects Coal India starts while output falls'],
      ['Government-funded exploration', 'Yes', `Exploration ₹${n0(yr('FY23').ex)} cr (FY23) to ₹${n0(FY26.segments.ex.rev)} cr (FY26); scheme funding ₹${n0(CL.cssFunding.FY25[0])} cr in FY25`, 'A budget line: rises and falls with the Ministry\'s allocation'],
      ['Commercial and captive coal mines', 'Partly', `Non-Coal-India revenue ${n1(100 - CL.cilShare.FY23)}% (FY23) to ${n1(100 - CL.cilShare['9MFY26'])}% (9MFY26), mostly other government bodies`, 'Private miners can choose their consultant; CMPDI has no proven edge on price'],
      ['Mine closure', 'Early', `Environment revenue +${n1((FY26.segments.env.rev / FY26.segments.env.revPrev - 1) * 100)}% in FY26, +24% in Q1FY27`, 'High-margin work; the ₹40,000 cr programme is mostly spent by mine owners, not consultants'],
      ['Critical minerals', 'Not yet', 'One rare-earth exploration licence (Rajasthan, ₹24.88 cr over five years); MoUs with MECL and NML', 'Real option, no revenue of note'],
      ['Drilling volumes', 'Yes', `11.505 lakh m in FY26 (+14%); FY27 target ${DR.targetLakhM} lakh m, ${DR.achievedPct}% of target achieved to August`, `Outsourced drilling (${DR.outsourced} of ${DR.targetLakhM} lakh m) earns less than CMPDI's own rigs`],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'RHP; FY26 and Q1FY27 presentations; CMPDI disclosures; GAM Research' },
    { callout: `**Our reading:** CMPDI does not have to win its work: Coal India and the Ministry give it. So the tailwind reaches it fully, and so would a headwind. With Coal India producing less coal than a year earlier, the risk is not competition but a slower flow of new projects; exploration, funded by the government to build India's reserve base, is the steadier part.` },
  ],
};

module.exports = { business, history, industry, tailwind };
