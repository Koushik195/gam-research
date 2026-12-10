// IKS report, part 4b: scenarios, DCF detail and peers (tail of the valuation chapter), risks and honest summary, glossary,
// statement notes (explain every big change). As of 30-Sep-2026.
const X = require('./IKS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, n0, n1, n2, pc1, price, MX, epsSep28, peMult, rating, buyBelow, sellAbove, PEERS, HCP, OWN, PG, shortName, Q1, legUsdGrowth, ASJ, fwdNow } = X;
const pg = s => (PG[s]?.yoy == null ? '–' : pc1(PG[s].yoy));
const peerRow = p => { const r = [...MX.FW.rows, ...MX.FHC.rows].find(x => x.s === p.symbol); return [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', pg(p.symbol), n1(p.pe), r ? pc1(r.move) : '–', n1(p.evEbitda), n1(p.roe) + '%']; };

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2 pts and EBITDA margin +1.2 pts a year vs base; multiple ${MX.MULT.pe.bull}x (IKS's 75th-percentile forward P/E since Jun-2025 × the sector factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Legacy US$ +${legUsdGrowth.map(n1).join('% / +')}% (FY27-29E); TruBridge US$217 m / 300 m / 312 m; EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}%; ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3 pts and EBITDA margin −1.5 pts a year vs base; multiple ${MX.MULT.pe.bear}x (25th percentile × factor).`],
  ], source: 'GAM Research. The bull multiple is close to the base because IKS\'s forward P/E clustered at 29-34x before Feb-2026 and fell to ~22-26x after.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt at Mar-27E (Screener basis, incl. leases; Abridge and the associate counted as investments)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward six months, rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. Ke 12.5% (rf 6.5%, beta 1.0, ERP 6%), terminal growth 5%; EBITDA margin fades from 32.7% (FY29E) to 32%, capex to 3% of revenue. The FY28E working capital includes ~₹215 cr from TruBridge\'s first full year (conservative).' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed peers (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'Last FY revenue (₹ cr)', 'EBITDA margin', 'Revenue YoY, Jun-26 qtr', 'P/E (trailing)', 'P/E move vs own median since 19-Jun-25', 'EV/EBITDA', 'ROE'], rows: [
    ['**IKS Health (FY26)**', n0(OWN.mcapCr), n0(OWN.revenue), n1(OWN.ebitdaMargin) + '%', pg('IKS'), n1(OWN.pe), '–', n1(OWN.evEbitda), n1(OWN.roe) + '%'],
    ...PEERS.map(peerRow), ...HCP.map(peerRow),
  ], source: 'Screener.in, trailing multiples at the NSE close on 30-Sep-2026 (consolidated; FY26 to March). IKS: our calculation on the last four quarters, market value on 17.157 cr shares; its multiples are before TruBridge\'s debt and earnings.' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a superb operator taking a bigger risk than the price allows for; ${rating} at ${n1(fwdNow)}x FY28E`,
  blocks: [
    { callout: `**What you are buying:** a founder-led US healthcare outsourcer that has grown dollar revenue in the mid-teens with ~35% margins and 30%+ ROE, now doubling in size by buying TruBridge, a cheap but slow rural-hospital software and billing business, with debt. If IKS repeats what it did with Aquity, EPS compounds ~${n0(X.epsCagrFwd)}% a year to FY29E and the deal looks smart.` },
    { callout: `**What you are paying:** ${n1(price / X.trailEps)}x trailing earnings, ${n1(fwdNow)}x our FY28E and ${n1(price / epsSep28)}x Sep-28E. That is roughly IKS's own post-sell-off multiple, while the IT sector has de-rated ~22% from its mid-2025 levels. The street's ₹2,075-2,110 targets need IKS to keep a 32-34x multiple; we see no reason it should be exempt from the sector's re-pricing, especially now it carries leverage and a lower-quality acquired business.` },
    { callout: '**What would change our mind:** two or three quarters showing TruBridge revenue steady at ~US$75 m with margin rising toward 25%+; legacy growth holding at 12%+ with the client base broadening (revenue outside the top ten growing again); net debt falling at least ₹1,000 cr a year; or a price below ~₹' + n0(buyBelow) + '.' },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['TruBridge margin to 25%+ within a year (G&A cuts, offshoring)', 'Medium-high', 'Q2-Q4 FY27 results; segment disclosure if given'],
      ['Cross-sell of IKS coding and revenue-cycle services into TruBridge hospitals', 'Medium', 'New contract announcements; TruBridge revenue growth from FY28'],
      ['Legacy growth back to 15% (large health-system wins like Advocate)', 'Medium', 'Quarterly US$ growth; top-10 vs rest'],
      ['Faster deleveraging (loan margin steps down to SOFR + 175 bp)', 'Medium', 'Net debt each quarter'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Medicaid cuts (OBBBA, from late 2026) squeeze rural hospitals; TruBridge revenue keeps falling', 'Medium', 'Each US$15 m of lost TruBridge revenue at a 25% margin ≈ ₹1.6 of EPS'],
      ['A top-5 client re-tenders or insources (top 5 = 42% of revenue)', 'Low-medium', 'A 30% cut at one top-5 client costs ~2-3% of legacy revenue'],
      ['AI makes documentation and coding cheap software features', 'Medium over 3-5 years', 'Revenue per task falls; bear case {{scen.bear.tp|inr}}'],
      ['Integration stumbles at ~3x leverage', 'Low-medium', 'Covenant headroom narrows; equity raise would break the "no dilution" promise'],
      ['Rupee strength or hedge losses', 'Medium', 'Each ₹1/US$ ≈ 1% of legacy revenue; hedges delay the effect'],
      ['Goodwill impairment (TruBridge and Aquity, ~₹6,500-7,000 cr of goodwill and intangibles after the deal)', 'Low-medium', 'Non-cash, but would signal the deal failed'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**Biggest swing factor:** the TruBridge margin. Each 1 pt of TruBridge margin in FY28-29E is ~₹${n1(0.01 * 2988 * 0.76 / F.shares)} of Sep-28E EPS (~₹${n0(0.01 * 2988 * 0.76 / F.shares * peMult)} a share at ${peMult}x); each 1 pt of legacy US$ growth ~₹${n1(0.01 * 4606 * 0.36 * 0.76 / F.shares)} of EPS.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Legacy US$ growth, Q1FY27', v: `+${n1(Q1.usdYoYPct)}%`, d: 'aspiration 12%+ CC' },
      { k: 'Top-5 client share', v: `${n1(Q1.top5Pct)}%`, d: `${n1(Q1.top5Q1Fy26Pct)}% a year earlier` },
      { k: 'TruBridge run-rate', v: 'US$300 m', d: 'reset from ~US$340 m; EBITDA ~US$68 m' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(price / epsSep28)}x`, d: `own median since Jun-25 ${n1(MX.HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['RCM (revenue-cycle management)', 'Everything between a patient visit and the provider being paid: coding, billing, claims, denials, collections.'],
      ['Medical coding', 'Translating a visit into standard billing codes; mistakes mean denied or reduced payment.'],
      ['Scribe / ambient AI scribe', 'A person (often remote) or AI tool that writes up the doctor\'s note from the visit.'],
      ['EHR', 'Electronic health record software (Epic, Oracle Health, TruBridge); where clinical and billing work happens.'],
      ['Physician enterprise', 'A large group of doctors practising together; IKS\'s core client type.'],
      ['Medicaid / Medicare', 'US public health insurance for low-income people (state-run, federally funded) / for people 65+ (federal).'],
      ['OBBBA', 'The One Big Beautiful Bill Act (signed 4-Jul-2025), the US budget law that cuts Medicaid and funds a US$50 bn rural health programme.'],
      ['Value-based care (VBC)', 'Payment models that reward providers for outcomes and cost, not visits.'],
      ['MSO', 'Management services organisation: runs the business side of physician practices (IKS owns 48% of WWMG MSO).'],
      ['FVOCI', 'An investment carried at fair value with gains and losses in other comprehensive income, not profit (IKS\'s Abridge stake).'],
      ['Purchase-price amortisation', 'Writing down the customer relationships and software identified in an acquisition; a non-cash charge in D&A.'],
      ['SOFR', 'The US overnight lending benchmark; IKS\'s loans are priced at SOFR plus a margin.'],
      ['Offer for sale (OFS)', 'An IPO in which existing owners sell shares; the company receives no money.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = ½ FY28E + ½ FY29E, the 12-month-forward earnings in Sep-2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own median over the same window to 30-Sep-2026; applied to IKS\'s own median (PLAYBOOK §4/§7c).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': 'FY21 +6.4 pts to 37.1% on a small base (revenue ₹553 cr); the drivers are not broken out in our sources.',
  'sales@FY22': 'FY22 +38%, organic.',
  'pat@FY22': 'FY22 +41%: revenue +38% at a 39% margin.',
  'sales@FY23': 'FY23 +35%: organic, before Aquity.',
  'pat@FY23': 'FY23 +31%.',
  'sales@FY24': 'FY24 +76%: Aquity consolidated from October 2023 (about half a year).',
  'ebitdaMargin@FY24': 'FY24 −9.4 pts to 28.7%: lower-margin Aquity (combined margin ~24% pro forma at close) and a weak Q4FY24 (Screener EBITDA ₹126 cr).',
  'sales@FY25': 'FY25 +47%: first full year of Aquity plus organic growth.',
  'pat@FY25': 'FY25 +31%: includes a ₹17.6 cr earn-out reversal in other income.',
  'ebitdaMargin@FY26': 'FY26 +5.0 pts to 33.9%: Aquity integrated, automation, and ₹62.7 cr of currency gains (about 2 pts of margin).',
  'pat@FY26': 'FY26 +49%: margin recovery, lower interest after Aquity debt repayment and a 20.3% tax rate.',
  'opm@Q4FY24': 'Q4FY24: EBITDA ₹126 cr (20%), a one-quarter dip in the first months after Aquity; the cause is not broken out in our sources.',
  'otherIncome@Q3FY25': 'Q3FY25 ₹27 cr vs ₹3-6 cr in other quarters; FY25 included a ₹17.6 cr earn-out reversal (the quarter is not confirmed in our sources).',
  'opm@Q1FY27': 'Q1FY27 32% (company 33.0%): ~₹20 cr of TruBridge deal costs and FX gains of only ₹1.2 cr (₹35 cr in Q4).',
  'sales@FY27E': 'GAM: legacy US$404 m at ~₹92.6 effective + TruBridge US$217 m (10-Jul to Mar) at ₹95.8.',
  'ebitdaMargin@FY27E': 'GAM: −4.4 pts to 29.5%: TruBridge at ~22.5% and ₹40 cr of deal costs.',
  'pat@FY27E': 'GAM: +27%, flattered by ~₹48 cr because the engine depreciates the July acquisition from mid-year (D&A ₹257 cr vs ~₹320 cr).',
  'capex@FY27E': 'GAM: includes TruBridge\'s enterprise value (US$557 m) net of acquired working capital, and a ₹143 cr upfront client payment.',
  'pat@FY28E': 'GAM: +27%: first full year of TruBridge, synergies start, interest falls with repayment.',
  'pat@FY29E': 'GAM: +28%: TruBridge margin 28%, interest down to ₹241 cr.',
};

module.exports = { valuationTail, risks, glossary, statementNotes };
