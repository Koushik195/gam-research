// IGIL report, part 4b: scenarios, DCF detail (with an unrounded sensitivity grid computed from the engine's own cash flows) and
// peers (tail of the valuation chapter), risks and honest summary, glossary, statement notes. As of 30-Sep-2026.
const X = require('./IGIL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, n0, n1, n2, pc1, price, MX, epsSep28, peMult, rating, buyBelow, sellAbove, P, OWN, PG, shortName, Q1, BUILD, fwdNow, C, ASJ, SQ, medTp, RB } = X;
const pg = s => (PG[s]?.yoy == null ? '–' : pc1(PG[s].yoy));
const allF = [...MX.FW.rows, ...MX.FJEW.rows, ...MX.FCAP.rows, ...MX.FRAT.rows];
const peerRow = s => { const p = P[s], r = allF.find(x => x.s === s); const ok = p.revenue > 0; return [shortName(s) + (ok ? '' : ' (Dec year-end; FY figures n.a.)'), n0(p.mcapCr), ok ? n0(p.revenue) : '–', ok ? n1(p.ebitdaMargin) + '%' : '–', pg(s), n1(p.pe), r ? pc1(r.move) : '–', n1(p.evEbitda), ok ? n1(p.roe) + '%' : '–']; };
// Unrounded DCF grid from the engine's own cash flows (same formula as src/forecast.js)
const roll = Math.pow(1 + V.ke / 100, (ASJ.dcf.rollForwardMonths ?? 6) / 12), last = V.rows.at(-1), NY = V.rows.length;
const dcfAt = (w, g) => { const pv = V.rows.reduce((s, r, k) => s + r.fcff / Math.pow(1 + w / 100, k + 0.5), 0), tv = last.fcff * (1 + g / 100) / ((w - g) / 100) / Math.pow(1 + w / 100, NY);
  return (pv + tv + V.netCash) / F.shares * roll; };
const WS = [-1, -0.5, 0, 0.5, 1].map(x => V.wacc + x), GS = [-1, -0.5, 0, 0.5, 1].map(x => V.terminalGrowth + x);
if (Math.abs(dcfAt(V.wacc, V.terminalGrowth) - V.perShare * roll) > 0.01) throw new Error('IGIL DCF grid does not reproduce the engine');
const t = 1 - ASJ.taxRate[1] / 100, eps1pt = 0.01 * F.sales[1] * t / F.shares, epsG = 0.01 * F.sales[1] * (F.ebitdaMargin[1] / 100) * t / F.shares;
const lgdRev = F.sales[1] * BUILD[1].lgdShare / 100, cut10 = 0.10 * lgdRev * t / F.shares;

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${ASJ.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${ASJ.scenarios.bull.marginDelta} pts a year vs base; multiple ${MX.MULT.pe.bull}x (IGI's 75th-percentile forward P/E since Jun-2025 × the sector factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +${F.salesGrowth.map(n1).join('% / +')}% (FY27-29E); EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}%; ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${ASJ.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${ASJ.scenarios.bear.marginDelta} pts a year vs base; multiple ${MX.MULT.pe.bear}x (25th percentile × factor).`],
  ], source: `GAM Research. The bull case does not reach the street's median (₹${n1(medTp)}): that needs a multiple near IGI's own post-listing median with no sector de-rating.` } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Plus: net cash at Mar-27E (no borrowings)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', `${n1(V.perShare)}`],
    { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n1(V.perShare * roll)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${n1(V.ke)}% (rf ${ASJ.dcf.rf}%, beta ${ASJ.dcf.beta}, ERP ${ASJ.dcf.erp}%), terminal growth ${V.terminalGrowth}%; EBITDA margin fades to ${ASJ.dcf.fadeMarginTo}%, gross-block additions to ${ASJ.dcf.fadeCapexPctTo}% of revenue, growth to ${ASJ.dcf.fadeGrowthTo}% by FY42E.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹ per share, unrounded): cost of capital down the side, terminal growth across', head: ['Ke \\ g', ...GS.map(g => `${n1(g)}%`)], rows: WS.map(w => [`${n1(w)}%`, ...GS.map(g => n1(dcfAt(w, g)))]), source: 'GAM Research; computed in IGIL.part4b.js from the engine\'s FCFF (src/forecast.js formula).' } },
  { exhibit: { type: 'table', title: 'Listed peers (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'Last FY revenue (₹ cr)', 'EBITDA margin', 'Revenue YoY, Jun-26 qtr', 'P/E (trailing)', 'P/E move vs own median since 20-Jun-25', 'EV/EBITDA', 'ROE'], rows: [
    ['**IGI (FY26)**', n0(OWN.mcapCr), n0(OWN.revenue), n1(OWN.ebitdaMargin) + '%', pg('IGIL'), n1(OWN.pe), '–', n1(OWN.evEbitda), n1(OWN.roe) + '%'],
    ...[...MX.SET, ...MX.CAP, ...MX.RAT].filter(s => P[s]).map(peerRow),
  ], source: 'Screener.in, trailing multiples at the NSE close on 30-Sep-2026 (consolidated). The first seven are the base factor set; capital-market franchises and rating agencies are sensitivity sets. IGI: our calculation on the last four quarters (market value on the model\'s 43.20 cr shares, FY26 profit ÷ EPS); EV uses net cash of ₹658 cr at Mar-2026 (cash and deposits as in our model; no borrowings).' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a superb business at a fair price; ${rating} at ${n1(fwdNow)}x FY28E`,
  blocks: [
    { callout: `**What you are buying:** the leading certifier of lab-grown diamonds and, in its CEO's words, one of only two laboratories of repute, growing revenue ${Q1.revenueYoY}% in Q1FY27 with a ~60% EBITDA margin, no debt, ~₹800 cr of cash, ~₹${n0(F.fcf[0])}-${n0(F.fcf[2])} cr of free cash a year in FY27-29E on our numbers, and EPS we expect to compound ~${n0(X.epsCagrFwd)}% a year to FY29E.` },
    { callout: `**What you are paying:** ${n1(OWN.pe)}x trailing earnings, ${n1(fwdNow)}x our FY28E and ${n1(price / epsSep28)}x Sep-28E. The stock traded at up to ${n1(MX.IPO.max)}x forward earnings in its IPO months and has since lost more than half of that as consumer and fee-franchise stocks de-rated. Our ${peMult}x applies that de-rating to IGI's own post-listing median. The street (₹466-489) and our DCF (₹${n0(X.mv('dcf').value)}) say the business deserves more; the market says not until the lab-grown fee question and the Blackstone overhang are settled.` },
    { callout: `**What would change our mind:** price per report rising without AGL's help, lab-grown jewellery becoming a large second leg, a clean Blackstone sell-down, or a price below ~₹${buyBelow} (BUY). On the downside: a fee cut demanded by large growers, or a price above ~₹${sellAbove} (SELL).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [1, 2], rows: [
      ['Growers double output as planned and report volumes keep +15-20%', 'Medium', 'Reports issued per quarter; lab-grown loose revenue'],
      ['Lab-grown jewellery certification becomes standard at retailers', 'Medium', `Lab-grown jewellery revenue (+${Q1.growth.LGDJewellery}% in Q1FY27)`],
      ['A Blackstone block sale absorbed by long-only funds', 'Medium-high', 'Shareholding pattern; free float and index inclusion'],
      ['Consumer and fee-franchise stocks re-rate', 'Unknown', 'Our sector factor is re-measured at each update'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [1, 2], rows: [
      ['Large growers force another lab-grown fee cut', 'Medium', `A 10% cut on lab-grown revenue ≈ ₹${n2(cut10)} of FY28E EPS (~${n0(cut10 / F.eps[1] * 100)}%); bear case {{scen.bear.tp|inr}}`],
      ['Lab-grown volumes stall (grower losses, US tariffs)', 'Medium', `Each 1 pt of FY28E revenue growth ≈ ₹${n2(epsG)} of EPS`],
      ['Customer concentration (top 8-10 growers = 40-50% of revenue)', 'Medium', 'Losing one large grower to a rival lab would cost several points of revenue'],
      ['Margin slips (commissions, brand spend, wage costs)', 'Low-medium', `Each 1 pt of FY28E margin ≈ ₹${n2(eps1pt)} of EPS (~₹${n1(eps1pt * peMult)} a share at ${peMult}x)`],
      ['Blackstone sells in large blocks', 'High (timing unknown)', 'Short-term price pressure'],
      ['Natural diamonds stay weak', 'Medium', `Natural loose and jewellery ~${n0((RB.base.nd + RB.base.ndj) / X.BASE_TOT * 100)}% of FY26 revenue`],
      ['A rival laboratory gains trust in lab-grown', 'Low-medium', 'Share loss in the fastest-growing category'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${buyBelow}** and sellers above ~₹${sellAbove} on today's numbers.`,
      `**Biggest swing factors:** the multiple (each 1x on Sep-28E EPS ≈ ₹${n1(epsSep28)} a share) and the lab-grown fee (a 10% cut ≈ ₹${n2(cut10)} of FY28E EPS).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth, Q1FY27', v: `+${Q1.revenueYoY}%`, d: `reports +${Q1.reportsYoY}%, price +${Q1.arpYoY}%` },
      { k: 'EBITDA margin, Q1FY27', v: `${Q1.ebitdaMarginPct}%`, d: `India standalone ${Q1.standalone.ebitdaMarginPct}%` },
      { k: 'Lab-grown share of revenue', v: `${n0((SQ.at(-1).lgd + SQ.at(-1).lgdj) / SQ.at(-1).rev * 100)}%`, d: 'loose + jewellery, Q1FY27' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(price / epsSep28)}x`, d: `own median since Jun-25 ${n1(MX.HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Certification / grading report', 'A laboratory\'s written opinion on a stone or piece of jewellery: weight, colour, clarity, cut, and whether it is natural or lab-grown.'],
      ['4Cs', 'Carat (weight), colour, clarity and cut: the four grades that set a diamond\'s price.'],
      ['Lab-grown diamond (LGD)', 'A diamond made in a reactor (CVD or HPHT), physically identical to a mined one.'],
      ['In-factory grading', 'IGI staff and equipment inside a grower\'s or cutter\'s premises, grading stones as they are produced.'],
      ['Price per report (ARP)', 'Revenue from certification ÷ reports issued; moves with list prices and with the mix of stone types.'],
      ['AGL', 'American Gemological Laboratories, a New York coloured-gemstone laboratory bought by IGI in Feb-2026.'],
      ['Common-control acquisition', 'A purchase from an entity under the same owner; booked at book value, with no goodwill.'],
      ['15-month year', 'IGI\'s 2025-26 accounts cover Jan-2025 to Mar-2026 after it moved its year-end from December to March.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = ½ FY28E + ½ FY29E, the 12-month-forward earnings in Sep-2027.'],
      ['Sector factor', 'The median move of the seven consumer/jewellery peers\' trailing P/E from their own median over the same window to 30-Sep-2026; applied to IGI\'s own median.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@Dec23': 'Calendar 2023, before the IPO (Screener consolidated figures).',
  'roe@Dec23': 'Negative equity at Dec-2023 (pre-IPO restructuring): ROE not meaningful.',
  'sales@Dec24': 'Lab-grown fees cut ~25% in Apr-May 2024; volume growth offset it.',
  'eps@Dec24': 'Reported basic EPS; IPO on 20-Dec-2024.',
  'sales@FY26': 'Twelve months Apr-2025 to Mar-2026 (sum of four quarters); the audited period is 15 months.',
  'eps@FY26': `₹${n2(A.eps[b])} = ₹${n0(A.pat[b])} cr ÷ 43.22 cr shares; 15-month basic EPS ₹16.46.`,
  'sales@Q4FY26': 'AGL consolidated from 10-Feb-2026; Jan-Mar is the seasonally strongest quarter.',
  'sales@Q1FY27': `+${Q1.revenueYoY}%: reports +${Q1.reportsYoY}%, price per report +${Q1.arpYoY}% (~3 pts from AGL).`,
  'opm@Q1FY27': 'IPL sponsorship and brand spend (just under ₹5 cr) front-loaded in the quarter.',
  'sales@FY27E': `GAM: category build, +${n1(F.salesGrowth[0])}% (guidance ~15% + ~2 pts AGL).`,
  'otherIncome@FY27E': `GAM: ${ASJ.otherIncomeBuild.yieldPct}% on average gross cash.`,
  'ebitdaMargin@FY28E': 'GAM: margin rises ~50 bp a year on operating leverage; no price rise.',
};

module.exports = { valuationTail, risks, glossary, statementNotes };
