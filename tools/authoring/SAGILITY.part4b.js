// SAGILITY report, part 4b: scenarios, DCF detail (with an unrounded sensitivity grid: the engine's grid rounds to ₹10, too coarse
// for a ₹43 stock — IDEA precedent) and peers (tail of the valuation chapter), risks and honest summary, glossary, statement
// notes (explain every big change). As of 30-Sep-2026.
const X = require('./SAGILITY.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, n0, n1, n2, pc1, price, MX, epsSep28, peMult, rating, buyBelow, sellAbove, PEERS, HCP, OWN, PG, shortName, Q1, UB, BUILD, fwdNow, C, ASJ } = X;
const pg = s => (PG[s]?.yoy == null ? '–' : pc1(PG[s].yoy));
const peerRow = p => { const r = [...MX.FW.rows, ...MX.FHC.rows].find(x => x.s === p.symbol); return [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', pg(p.symbol), n1(p.pe), r ? pc1(r.move) : '–', n1(p.evEbitda), n1(p.roe) + '%']; };
// Unrounded DCF grid from the engine's own cash flows (same formula as src/forecast.js, without the ₹10 rounding)
const roll = Math.pow(1 + V.ke / 100, (ASJ.dcf.rollForwardMonths ?? 6) / 12), last = V.rows.at(-1), NY = V.rows.length;
const dcfAt = (w, g) => { const pv = V.rows.reduce((s, r, k) => s + r.fcff / Math.pow(1 + w / 100, k + 0.5), 0), tv = last.fcff * (1 + g / 100) / ((w - g) / 100) / Math.pow(1 + w / 100, NY);
  return (pv + tv + V.netCash) / F.shares * roll; };
const WS = [-1, -0.5, 0, 0.5, 1].map(x => V.wacc + x), GS = [-1, -0.5, 0, 0.5, 1].map(x => V.terminalGrowth + x);
if (Math.abs(dcfAt(V.wacc, V.terminalGrowth) - V.perShare * roll) > 0.01) throw new Error('SAGILITY DCF grid does not reproduce the engine');
const t28 = 0.745, eps1pt = 0.01 * BUILD[1].sales * t28 / F.shares, epsG = 0.01 * BUILD[1].sales * (F.ebitdaMargin[1] / 100) * t28 / F.shares;

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2 pts and EBITDA margin +1.0 pt a year vs base; multiple ${MX.MULT.pe.bull}x (Sagility's 75th-percentile forward P/E since May-2025 × the sector factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `US$ +${BUILD.map(r => n1(r.usdGrowth)).join('% / +')}% (FY27-29E); EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}%; ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3 pts and EBITDA margin −1.5 pts a year vs base; multiple ${MX.MULT.pe.bear}x (25th percentile × factor).`],
  ], source: 'GAM Research. The bear case is wide (−30%) because a lower multiple and lower earnings compound; the bull case needs both growth and a re-rating.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Plus: net cash at Mar-27E (Screener basis, leases counted as debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', `${n1(V.perShare)}`],
    { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n1(V.perShare * roll)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. Ke 12.5% (rf 6.5%, beta 1.0, ERP 6%), terminal growth 5%; EBITDA margin fades from 23.7% (FY29E) to 22%, gross-block additions to 3.5% of revenue, growth to 6% by FY42E. Shown unrounded: the engine rounds DCF values to ₹10.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹ per share, unrounded): cost of capital down the side, terminal growth across', head: ['Ke \\ g', ...GS.map(g => `${n1(g)}%`)], rows: WS.map(w => [`${n1(w)}%`, ...GS.map(g => n1(dcfAt(w, g)))]), source: 'GAM Research; computed in SAGILITY.part4b.js from the engine\'s FCFF (src/forecast.js formula) without the ₹10 rounding.' } },
  { exhibit: { type: 'table', title: 'Listed peers (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'Last FY revenue (₹ cr)', 'EBITDA margin', 'Revenue YoY, Jun-26 qtr', 'P/E (trailing)', 'P/E move vs own median since 12-May-25', 'EV/EBITDA', 'ROE'], rows: [
    ['**Sagility (FY26)**', n0(OWN.mcapCr), n0(OWN.revenue), n1(OWN.ebitdaMargin) + '%', pg('SAGILITY'), n1(OWN.pe), '–', n1(OWN.evEbitda), n1(OWN.roe) + '%'],
    ...PEERS.map(peerRow), ...HCP.map(peerRow),
  ], source: 'Screener.in, trailing multiples at the NSE close on 30-Sep-2026 (consolidated; FY26 to March). Sagility: our calculation on the last four quarters, market value on 468.13 cr shares. IKS Health\'s multiples are before its July-2026 TruBridge acquisition.' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good business at a fair price, with a seller overhead; ${rating} at ${n1(fwdNow)}x FY28E`,
  blocks: [
    { callout: `**What you are buying:** a focused, profitable outsourcer to US health insurers, growing ~12-15% a year in constant currency with a steady ~24% adjusted margin, debt-free from Jan-2027 and generating ₹${n0(F.fcf[0])}-${n0(F.fcf[2])} cr of free cash a year in FY27-29E on our numbers (after CareSeed and lease-asset additions). EPS should compound ~${n0(X.epsCagrFwd)}% a year to FY29E.` },
    { callout: `**What you are paying:** ${n1(price / X.trailEps)}x trailing earnings, ${n1(fwdNow)}x our FY28E and ${n1(price / epsSep28)}x Sep-28E — roughly Sagility's own median multiple after the same de-rating the whole IT sector has suffered since mid-2025. The street's ₹50-58 targets use 18-20x; that is Sagility's own pre-sell-off multiple, applied as if the sector had not re-priced and as if no more promoter blocks were coming.` },
    { callout: `**What would change our mind:** evidence that AI is a net win (managed-service deals with committed savings, revenue per client rising while headcount falls), top-3 concentration falling below 55% without growth slowing, the promoter exit completed, or a price below ~₹${buyBelow}. On the downside, a lost or re-priced top-3 client, or a price above ~₹${sellAbove} without better numbers.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [1, 2], rows: [
      ['Managed-service / outcome deals that lift margin per contract', 'Medium', 'Deal announcements; adjusted margin above 25%'],
      ['Mid-market and clinical cross-sell keeps organic CC growth at 13%+', 'Medium', 'Steady-state QoQ growth; active clients; ACV wins'],
      ['Promoter exit done in one clean step (large block or strategic sale)', 'Medium', 'Shareholding; exchange filings'],
      ['Higher payouts or buybacks from the cash pile', 'Medium-high', 'Dividend policy after the bonds are repaid (Jan-2027)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [1, 2], rows: [
      ['A top-3 client (each >10% of revenue) re-tenders, insources or cuts volumes', 'Low-medium', 'A 25% cut at one ~20% client ≈ 5% of revenue and ~7% of EPS'],
      ['AI price deflation above 200 bp a year', 'Medium', `Each 1 pt of FY28E US$ growth ≈ ₹${n2(epsG)} of EPS; bear case {{scen.bear.tp|inr}}`],
      ['US policy: Medicaid cuts and Medicare Advantage squeeze hit client budgets', 'Medium', 'Harder renewals; seasonal enrolment work shrinks'],
      ['Promoter selldowns at a discount', 'High', 'Caps the multiple; short-term price pressure'],
      ['Wage inflation and attrition in Bengaluru/Hyderabad (~65-70% of staff)', 'Medium', `Each 1 pt of margin ≈ ₹${n2(eps1pt)} of FY28E EPS`],
      ['Rupee strength / hedge losses', 'Medium', 'Each ₹1/US$ ≈ 1% of revenue; FY27 hedge losses already in our numbers'],
      ['Goodwill impairment (₹6,405 cr)', 'Low', 'Non-cash, but would signal a structural client loss'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${buyBelow}** and sellers above ~₹${sellAbove} on today's numbers.`,
      `**Biggest swing factors:** the multiple (each 1x on Sep-28E EPS ≈ ₹${n1(epsSep28)} a share) and the margin (each 1 pt in FY28-29E ≈ ₹${n2(eps1pt)} of EPS, ~₹${n1(eps1pt * peMult)} a share at ${peMult}x).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Organic CC growth, Q1FY27', v: `+${n1(Q1.organicCcYoYPct)}%`, d: 'guide: low double digit for FY27' },
      { k: 'Adjusted EBITDA margin', v: `${n1(Q1.adjEbitdaPct)}%`, d: 'guide 24-25% after minimum wages' },
      { k: 'Top-3 client share', v: `${n1(C.profile.concentration.top3[4])}%`, d: `${n1(C.profile.concentration.top3[0])}% in FY23` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(price / epsSep28)}x`, d: `own median since May-25 ${n1(MX.HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Payer / provider', 'A health insurer (or pharmacy benefit manager) that pays for care / a hospital or doctor group that delivers it.'],
      ['Claims adjudication', 'Deciding whether and how much an insurer pays on a medical claim.'],
      ['Prior authorisation / utilisation management', 'Insurer approval required before some treatments; clinicians review the requests.'],
      ['Payment integrity', 'Checking claims against contracts and rules to stop or recover overpayments.'],
      ['HEDIS / star ratings', 'US quality measures that drive bonuses for Medicare Advantage plans; CareSeed reports them.'],
      ['RCM (revenue-cycle management)', 'Coding, billing, claims, denials and collections for providers.'],
      ['Open enrolment / AEP', 'The Oct-Dec window when Americans choose health and Medicare plans; drives Sagility\'s seasonal Q3-Q4 revenue.'],
      ['Medicaid / Medicare Advantage / ACA', 'US public insurance for low-income people / private plans for people 65+ paid by Medicare / the individual-insurance exchanges.'],
      ['OBBBA', 'The One Big Beautiful Bill Act (signed 4-Jul-2025), the US budget law that cuts Medicaid funding and adds work requirements.'],
      ['Carve-out', 'A business separated from its parent; here HGS\'s healthcare unit, bought by BPEA in 2021-22.'],
      ['Adjusted EBITDA / adjusted PAT', 'Company measures before earn-outs, share-based pay, FX and other income (EBITDA), and also before acquired-intangible amortisation and exceptionals (PAT).'],
      ['SAR', 'Stock appreciation right: a cash or share bonus tied to the share price; Sagility\'s are funded by the promoter.'],
      ['Earn-out', 'Part of an acquisition price paid later if targets are met; expensed in the P&L.'],
      ['Offer for sale (OFS) / block deal', 'Existing owners selling shares on the exchange; the company receives no money.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = ½ FY28E + ½ FY29E, the 12-month-forward earnings in Sep-2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own median over the same window to 30-Sep-2026; applied to Sagility\'s own median (PLAYBOOK §4/§7c).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY24': 'Organic growth plus DCI (from Apr-2023).',
  'ebitdaMargin@FY24': 'Employee costs rose from 59.1% to 61.8% of revenue on capacity ramp-ups and scope expansions (Emkay).',
  'dep@FY25': 'The carve-out\'s customer-contract intangibles (₹630 cr over ~2.2 years) were fully amortised by FY24 (Emkay).',
  'pat@FY24': 'Lower interest as acquisition debt was repaid.',
  'pat@FY25': 'Lower amortisation and interest (bonds and bank debt repaid), despite ₹113 cr of share-based pay (awards modified in the IPO year).',
  'sales@FY26': 'BroadPath\'s first full year (from 29-Jan-2025), a weaker rupee and ~US$50 m of seasonal work; organic CC +15.0%.',
  'pat@FY26': 'EBITDA +35%, a ₹70 cr FX gain, lower interest; after a ₹33 cr labour-code exceptional item.',
  'sales@Q1FY26': 'BroadPath (from Feb-2025) not in the base quarter, organic growth and a weaker rupee.',
  'sales@Q2FY26': 'BroadPath, organic growth (steady-state US$189.4 m) and a weaker rupee.',
  'sales@Q3FY26': 'First large open-enrolment season (US$25.2 m of seasonal revenue), plus BroadPath and organic growth.',
  'sales@Q4FY26': 'Seasonal work (US$24.8 m) and a weaker rupee; BroadPath in both quarters from Feb.',
  'sales@Q1FY27': '+15.2% in constant currency (+14.9% organic); the rupee added ~12 pts.',
  'opm@Q1FY27': 'Screener puts the ₹28 cr FX loss in expenses; adjusted margin 24.0%.',
  'otherIncome@Q3FY26': 'Screener nets the ₹33 cr labour-code exceptional item (Nov-2025) against other income.',
  'sales@FY27E': `GAM: US$${n0(BUILD[0].usd)} m (+${n1(BUILD[0].usdGrowth)}%) at ~₹${n1(BUILD[0].fx)}; CareSeed from 11-Jun-2026.`,
  'otherIncome@FY27E': 'GAM: hedge losses (~₹113 cr) and the ₹15 cr Q1 exceptional item exceed interest income.',
  'capex@FY27E': 'GAM: cash capex ₹265 cr + right-of-use additions ~₹100 cr + CareSeed ₹136 cr (engine has no acquisition line).',
  'pat@FY28E': 'GAM: no bond interest, FX loss mostly gone, interest on a growing cash pile.',
  'ebitdaMargin@FY28E': 'GAM: after a new-ESOS cost of ~₹35 cr (our estimate).',
};

module.exports = { valuationTail, risks, glossary, statementNotes };
