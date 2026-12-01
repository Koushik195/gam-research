// Marico report, part 4: Q1FY27 and the outlook known by 30-Sep-2026, earnings quality (incl. the other-income build),
// ownership, management and governance scorecard, and our forecasts vs the street.
const X = require('./MARICO.ctx');
const { C, D, F, A, AS, n0, n1, rup, SQ, ST, streetEps, epsCagrFwd, OIN, oiTreas, openGross, oiAddBack, netTreasInc, YRS, ttmOi, RECUR, T26, segRev, segM, excMax, oneOff25 } = X;
const MG = C.management, OWN = D.ownership, Q1 = C.q1fy27, G = C.guidance, ACC = C.accounting;
const q = k => SQ.find(z => z.q === k);

const quarter = {
  id: 'quarter', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: 11% India volume growth and 25% profit growth, the best in seven years; costs turn up again in Q2',
  blocks: [
    { p: `Q1FY27 (reported 4-Aug-2026): revenue ₹${n0(Q1.revenue)} cr (+${Q1.growth}% on the restated base), India ₹${n0(Q1.india)} cr (+${Q1.indiaGrowth}%, underlying volume +${Q1.indiaVol}%, a 20-quarter high, excluding the acquisitions) and International ₹${n0(Q1.intl)} cr (+${Q1.intlGrowthInr}% in rupees, +${Q1.intlCcg}% in constant currency). Gross margin rose ${Q1.grossMarginChgBp}bp to ${Q1.grossMargin}% on cheaper copra and mix; advertising rose ${Q1.aAndPGrowth}% (8.3% of revenue); EBITDA rose ${Q1.ebitdaGrowth}% to ₹${Q1.ebitda} cr (${Q1.margin}% margin). Tax fell to ${Q1.taxPct}%, so profit before minorities rose 27% (₹${Q1.patBeforeMi} cr) and owners' profit 25% (₹${Q1.pat} cr). It beat PL's estimates by 8% at EBITDA and 7% at profit. Over 96% of the business gained or held market share; general and modern trade both grew double digits and quick commerce over 50%.` },
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 and Q4FY26 (₹ crore; FY26 restated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue', n0(q('Q1FY26').revenue), n0(q('Q4FY26').revenue), n0(q('Q1FY27').revenue), `+${Q1.growth}%`],
      ['  India', n0(Q1.q1fy26.india), n0(Q1.q4fy26.india), n0(Q1.india), `+${Q1.indiaGrowth}%`],
      ['  International', n0(Q1.q1fy26.intl), n0(Q1.q4fy26.intl), n0(Q1.intl), `+${Q1.intlGrowthInr}%`],
      ['Gross margin', `${q('Q1FY26').grossMarginPct}%`, `${q('Q4FY26').grossMarginPct}%`, `${q('Q1FY27').grossMarginPct}%`, '+30bp'],
      ['Advertising and promotion', n0(q('Q1FY26').aAndP), n0(q('Q4FY26').aAndP), n0(q('Q1FY27').aAndP), `+${Q1.aAndPGrowth}%`],
      ['EBITDA', n0(q('Q1FY26').ebitda), n0(q('Q4FY26').ebitda), n0(q('Q1FY27').ebitda), `+${Q1.ebitdaGrowth}%`],
      ['EBITDA margin', `${q('Q1FY26').ebitdaMarginPct}%`, `${q('Q4FY26').ebitdaMarginPct}%`, `${q('Q1FY27').ebitdaMarginPct}%`, '+40bp'],
      ['Minority interest', n0(q('Q1FY26').minority), n0(q('Q4FY26').minority), n0(q('Q1FY27').minority), ''],
      { hl: true, cells: ['**Net profit (owners)**', `**${q('Q1FY26').pat}**`, `**${q('Q4FY26').pat}**`, `**${q('Q1FY27').pat}**`, `**+${Q1.patGrowth}%**`] },
      ['India volume growth', `${q('Q1FY26').inVolPct}%`, `${q('Q4FY26').inVolPct}%`, `${q('Q1FY27').inVolPct}%`, ''],
    ], source: 'Q1FY27 information update, deck and results filing (4-Aug-2026); Screener.in; PL (4-Aug-2026)' } },
    { bullets: [
      `**FY27 guidance:** ${rup(G.fy27)}.`,
      `**Costs:** ${rup(G.costs)}.`,
      `**Tax:** ${rup(G.tax)}.`,
      '**Parachute:** one ~10% price cut (Q4FY26, loyalty packs only); no further cuts expected in the off-season; volume guidance back to mid-single digits.',
      '**New businesses:** almond oil to ₹100 cr+ ARR by FY28; Parachute shampoo ~₹100 cr in its first year; 4700BC and Cosmix "ahead of our initial assumptions".',
      `**Vision 2030:** ${rup(G.vision2030)}.`,
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean P&L and strong cash conversion, but two things to watch sit outside the P&L',
  blocks: [
    { p: `The P&L is clean. Cash from operations was 86-114% of EBITDA in FY24-26 (Screener), the auditor (B S R & Co.) gave clean opinions, and exceptional items are small (the largest in FY22-26 was ${n1(excMax)}% of a year's profit on Screener; the FY25 one-offs the company excludes from recurring profit were ~${n1(oneOff25)}%). Two items need watching. **First, the buy-out obligations:** ${rup(ACC.obligations).replace(/^Obligation/, "the obligation")}. Had those ₹1,650 cr gone through the P&L, FY25-26 profit would have been roughly halved; they are real costs of the acquisition strategy that EPS never shows. **Second, the revenue restatement:** ${rup(ACC.reclass).replace(/^From/, "from")}. It makes FY26 growth look ~1pp lower and margins ~0.2pp higher than first reported, and breaks comparability with FY25 and earlier, which were not restated. Smaller items: ₹405 cr of supplier-finance acceptances (up from ₹57 cr) flatter FY26 operating cash flow; minorities took 2.8% of profit in FY26 and 3.4% in Q1FY27, rising with each part-owned acquisition.` },
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'FY25', 'FY26', 'Q1FY27', 'How we treat it'], wide: [4], rows: [
      ['Remeasurement of buy-out obligations (through equity)', '990', '660', 'n.d.', 'Obligations (₹2,055 cr) treated as debt in net treasury and valuation'],
      ['Exceptional items after tax (Screener)', '15', '6', '0', 'Immaterial; base median on reported EPS'],
      ['One-offs in other income (company)', '~42 pre-tax', '–', '–', 'Recurring PAT ₹1,593 cr vs ₹1,629 cr reported'],
      ['A&P netted against revenue (restatement)', 'not restated', '133', 'in revenue', 'Model on the restated base (MARICO.patch.js)'],
      ['Minority interest', '29', '51', '22', 'Inside our tax rate (tax + minorities: 20.5% / 21.5% / 22%)'],
      ['Supplier-finance acceptances (balance)', '57', '405', 'n.d.', 'Left in working capital; CRISIL counts them as debt'],
    ], source: 'AR FY25-26 notes 12(b), 13(b), 20, 30; Q1FY27 deck slide 24; Screener.in (₹ crore)' } },
    { h: 'Other income: how we build it' },
    { p: `Other income is mostly treasury income. FY26: interest ₹${OIN.fy26.interest} cr plus mutual-fund gains ₹${OIN.fy26.fvtplGain} cr and ₹${OIN.fy26.saleOfInvestments} cr on sales of investments, ₹${OIN.fy26.treasuryIncome} cr on average cash and investments of ₹2,472 cr = 6.76%; FX gains (₹${OIN.fy26.fxGain} cr) and asset-sale gains (₹${OIN.fy26.ppeGain} cr) we leave out. We apply ${AS.treasuryYield.join('% / ')}% (repo 5.25% after the RBI's cuts) to opening gross cash and investments: ₹${n0(openGross[0])} cr for FY27E (Mar-26 ₹${n0(T26.total)} cr less ₹262 cr paid for Skinetiq on 2-Apr-2026), then ₹${openGross.slice(1).map(n0).join(' / ')} cr as the ₹1,108 cr current buy-out obligation is paid. Plus ~₹${RECUR} cr of recurring receipts. Because our engine carries the obligations inside net treasury (as debt) and applies the yield only to positive net treasury, the add-back in the model is ₹${oiAddBack.map(n0).join(' / ')} cr. Finance cost (₹${AS.interest[0]} cr a year on working-capital loans, leases and acceptances) is separate, so treasury adds ₹${netTreasInc.map(n0).join(' / ')} cr net.` },
    { exhibit: { type: 'table', title: 'Other-income build (₹ crore)', head: ['', 'FY26 (actual)', ...YRS], rows: [
      ['Opening gross cash and investments', '2,367', ...openGross.map(n0)],
      ['Treasury yield', '6.76% (on average)', ...AS.treasuryYield.map(y => `${y}%`)],
      ['Treasury income', String(OIN.fy26.treasuryIncome), ...oiTreas.map(n1)],
      ['Recurring other receipts (rental, other)', String(OIN.fy26.rental + OIN.fy26.others), ...YRS.map(() => String(RECUR))],
      ['FX and asset-sale gains', String(OIN.fy26.fxGain + OIN.fy26.ppeGain), ...YRS.map(() => '–')],
      { hl: true, cells: ['**Other income**', `**${OIN.fy26.total}**`, ...F.otherIncome.map(v => `**${n0(v)}**`)] },
      ['Less: finance cost', '53', ...F.interest.map(n0)],
      ['Net treasury contribution', '151', ...netTreasInc.map(n0)],
    ], source: `AR FY26 notes 6, 13, 20; GAM (MARICO.ctx.js checks the build against the engine). Twelve months to Jun-26: ₹${ttmOi} cr; Q1FY27 ₹48 cr` } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (the Mariwala family, its trusts and the family office Sharrp Ventures) held ${OWN.jun26.promoters}%, with no pledge reported. Foreign investors held ${OWN.jun26.fii}% (down from ${OWN.mar26.fii}% at Mar-26 and ~25.7% at Dec-23), Indian institutions ${OWN.jun26.dii}% (up from ~9.6%), and the public ${OWN.jun26.public}% across ${n0(OWN.jun26.shareholders)} holders. ${rup(OWN.named)} Named non-promoter holders above 1% are not in our sources.` },
  ...base.blocks,
] });

const SCORE = [
  ['Board independence', 'Seven independents of twelve (~58%); split chair and CEO; lead independent director; average tenure 11 years', 'GREEN'],
  ['CEO succession', 'Saugata Gupta re-appointed for only two years (to Mar-2028); no successor named; chairman past 75', 'AMBER'],
  ['Pay', 'CEO ₹47.2 cr in FY26 incl. ₹28.5 cr of exercised options (₹18.8 cr without; 130x the median employee); chairman ₹1.5 cr', 'AMBER'],
  ['Related parties', 'Negligible: Kaya Ltd ~₹2 cr, CSR foundation ₹9 cr; no royalty to the promoter', 'GREEN'],
  ['Capital allocation', 'Payout cut to 29% to buy D2C brands at 4x+ sales; ₹2,055 cr of buy-out obligations; remeasurements through equity', 'AMBER'],
  ['Disclosure', 'Detailed quarterly updates, brand-level volumes, market shares, ARRs; but no segment EBITDA and the restatement split is partial', 'GREEN'],
  ['Audit and accounting', 'B S R & Co. (statutory), Deloitte (internal); clean opinions; Crisil AAA', 'GREEN'],
];
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a well-run, well-disclosed company; the questions are succession and the price of acquisitions',
  blocks: [
    { p: `${rup(MG.ceo)} ${rup(MG.board)}` },
    { p: `${rup(MG.pay)} ${rup(C.relatedParty)}` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: SCORE, source: rup(MG.src) } },
    { callout: '**Our read:** governance is among the better in Indian FMCG: an independent board, split roles, negligible related-party dealings, transparent quarterly disclosure and a long-serving CEO who has delivered steady volume and share gains. The two flags are forward-looking: the two-year extension makes CEO succession an FY27-28 event, and the acquisition programme commits shareholders\' cash (and the dividend) to brands bought at full prices.' },
  ],
};

const SB = n => ST.find(s => s.broker.startsWith(n));
const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: `Our forecasts vs the street: EPS ~${n0(epsCagrFwd)}% a year, 6-13% below the brokers on margin, tax and other income`,
  blocks: [
    { p: `We forecast revenue of ₹${F.sales.map(n0).join(' / ')} cr (India ₹${segRev('in').map(n0).join(' / ')} cr; International ₹${segRev('intl').map(n0).join(' / ')} cr) and EPS of ₹${F.eps.map(n1).join(' / ')} for FY27-29E. Our FY28E EPS of ₹${n1(F.eps[1])} compares with ₹19.7 at PL and ₹21.0 at ICICI Securities and implied by Motilal Oswal's target (median ₹${n1(streetEps('FY28E'))}). The gap: (1) EBITDA margin ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')} vs the street's 18.3-18.8% for FY27E and 19.3-20.0% for FY28E; we follow management's mid-teens EBITDA CAGR to FY30 rather than a return to FY24's 21% margin; (2) other income falls as cash goes to Skinetiq and the Plix obligation; (3) our tax line includes minorities (~3% of profit). Our revenue is close to the street's.` },
    { exhibit: { type: 'table', title: 'GAM vs street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'GAM FY28E', 'GAM FY29E', 'PL FY28E', 'ICICI Sec FY28E', 'Motilal FY28E'], rows: [
      ['Revenue (₹ cr)', ...F.sales.map(n0), n0(SB('Prabhudas').sales.FY28E), n0(SB('ICICI').sales.FY28E), '~17,400*'],
      ['EBITDA (₹ cr)', ...F.ebitda.map(n0), n0(SB('Prabhudas').ebitda.FY28E), n0(SB('ICICI').ebitda.FY28E), '–'],
      ['EBITDA margin', ...F.ebitdaMargin.map(v => `${n1(v)}%`), '19.3%', '19.8%', '20.0%'],
      ['EPS (₹)', ...F.eps.map(n1), '19.7', '21.0', '21.0 (implied)'],
      ['EPS growth', ...F.epsGrowth.map(v => `${n1(v)}%`), '', '', ''],
    ], source: 'PL (4-Aug-2026), ICICI Securities (5-Aug-2026), Motilal Oswal (4-Aug-2026; *13% revenue CAGR FY26-28E on reported FY26; EPS implied by ₹1,050 at 50x Mar-28E)' } },
    { exhibit: { type: 'table', title: 'EPS by year: GAM vs street (₹)', head: ['', 'FY27E', 'FY28E', 'FY29E', 'Date'], rows: [
      { hl: true, cells: ['**GAM**', ...F.eps.map(v => `**${n1(v)}**`), '30-Sep-2026'] },
      ['Prabhudas Lilladher', '17.2', '19.7', '–', '4-Aug-2026'],
      ['ICICI Securities', '17.3', '21.0', '–', '5-Aug-2026'],
      ['Motilal Oswal (implied)', '–', '21.0', '–', '4-Aug-2026'],
      ['GAM vs broker median', ...['FY27E', 'FY28E', 'FY29E'].map((y, i) => { const m = streetEps(y); return m ? `${n1((F.eps[i] / m - 1) * 100)}%` : '–'; }), ''],
    ], source: 'Broker notes cited in deep.json; GAM. No consensus (Bloomberg/FactSet) in the sources read' } },
    { pair: [
      { type: 'column', title: 'EPS: GAM vs brokers, FY28E', unit: 'EPS (₹)', x: ['GAM', 'PL', 'ICICI Sec', 'Motilal (implied)'], series: [{ name: 'FY28E EPS', values: [F.eps[1], 19.7, 21.0, 21.0], fmt: 'n1' }], labels: 'all', highlight: 'GAM', source: 'Broker notes; GAM' },
      { type: 'column', title: 'EBITDA margin: GAM vs brokers, FY28E', unit: 'EBITDA margin (%)', x: ['GAM', 'PL', 'ICICI Sec', 'Motilal'], series: [{ name: 'FY28E margin', values: [F.ebitdaMargin[1], 19.3, 19.8, 20.0], fmt: 'pct' }], labels: 'all', highlight: 'GAM', source: 'Broker notes; GAM' },
    ] },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts, _u: { segM, Q1 } };
