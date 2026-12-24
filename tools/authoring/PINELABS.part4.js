// Pine Labs report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./PINELABS.ctx');
const { C, D, F, A, AS, n0, n1, pc1, b, FY26, Q1, BS, G, sa, sq, adjM, adjE } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const q4 = sq('Q4FY26'), q1y = sq('Q1FY26'), q1 = sq('Q1FY27');
const GV = C.governance;
const cagr = (a, z, n) => ((z / a) ** (1 / n) - 1) * 100;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%, at the bottom of the 21-23.5% guide; contribution margin down ${n1(Q1.cmPctQ1FY26 - Q1.cmPct)} points`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue', n0(q1y.revenue), n0(q4.revenue), n0(q1.revenue), yoy(q1.revenue, q1y.revenue)],
      ['Contribution margin (company)', n0(q1y.cm), n0(q4.cm), n0(q1.cm), yoy(q1.cm, q1y.cm)],
      ['Adjusted EBITDA (company)', n0(q1y.adjEbitda), n0(q4.adjEbitda), n0(q1.adjEbitda), yoy(q1.adjEbitda, q1y.adjEbitda)],
      ['Adjusted EBITDA margin', n1(q1y.adjEbitda / q1y.revenue * 100) + '%', n1(q4.adjEbitda / q4.revenue * 100) + '%', n1(q1.adjEbitda / q1.revenue * 100) + '%', `${Math.round((q1.adjEbitda / q1.revenue - q1y.adjEbitda / q1y.revenue) * 10000)} bp`],
      ['EBITDA (Screener, after ESOP charge)', n0(q1y.ebitda), n0(q4.ebitda), n0(q1.ebitda), yoy(q1.ebitda, q1y.ebitda)],
      { hl: true, cells: ['**Net profit**', `**${n0(Q1.patQ1FY26)}**`, `**${n0(q4.pat)}**`, `**${n1(Q1.pat)}**`, `**${yoy(Q1.pat, Q1.patQ1FY26)}**`] },
      ['Total GTV (₹ \'000 cr)', n0(q1y.gtv), n0(q4.gtv), n0(q1.gtv), yoy(q1.gtv, q1y.gtv)],
      ['Digital checkout points (lakh)', n1(q1y.dcp), n1(q4.dcp), n1(q1.dcp), yoy(q1.dcp, q1y.dcp)],
    ], source: 'Q1FY27 investor presentation (28-Jul-2026) pp.10-24; Screener.in consolidated quarterly results' } },
    { bullets: [
      rs(`**Revenue:** ${G.revenue}`),
      rs(`**Margin:** ${G.margin}`),
      rs(`**Tax:** ${G.tax} Q1FY27's effective rate was ${Q1.etr}%.`),
      rs(`**Cash:** ${G.nwc} Operating cash flow was ₹${Q1.ocfExEarly} cr before early settlement to merchants and ₹${Q1.ocfInclEarly} cr after it.`),
      rs(`**Oil-marketing-company terminals:** ${G.omc}`),
    ] },
    { callout: `**Why it matters:** the street's FY28E targets need adjusted EBITDA margins of 25-30%. Q1FY27 went the other way (${Q1.adjMargin}% vs ${Q1.adjMarginQ1FY26}%), as investment in Malaysia, the UAE and ~500 new salespeople coincided with a lower-margin IAP mix. Management guides only that FY27 will not be below FY26. We model {{F.ebitdaMargin.0|pct}} reported (${n1(adjM[0])}% adjusted).` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: a young profit, an audit-trail remark and a large ESOP add-back',
  blocks: [
    { bullets: [
      `**Profit is one year old.** Pine Labs lost ₹${n0(-sa('FY24').pat)} cr in FY24 and ₹${n0(-sa('FY25').pat)} cr in FY25; FY26 net profit of ₹${n0(FY26.pat)} cr is the first full profit year, and ₹${n0(A.otherIncome[b])} cr of other income (mostly interest on IPO money) exceeded it.`,
      `**"Adjusted" EBITDA adds back a real cost.** The ESOP charge was ₹${n0(FY26.esop)} cr in FY26 (${n1(FY26.esop / FY26.revenue * 100)}% of revenue) and there are 5.84 cr options outstanding at an average exercise price of ₹119, well below the share price. Our multiples and model use reported EBITDA, which includes the charge.`,
      `**Cash is mostly not the company's own.** Of ₹${n0(BS.cashTotal)} cr of cash and bank balances at Mar-26, ₹${n0(BS.earmarked)} cr is held for prepaid-card holders and settlement (matched by ₹${n0(BS.prepaidLiab)} cr of prepaid-instrument liabilities). We count only own net treasury of ₹${n0(BS.ownTreasury)} cr.`,
      `**Cash conversion depends on settlement timing.** FY26 operating cash flow was ₹${n0(FY26.cfoCo)} cr (₹${n0(FY26.cfoExEarly)} cr before early settlement); in Q1FY27 it was ₹${Q1.ocfInclEarly} cr including early settlement.`,
      rs(`**Audit trail.** ${GV[4].item}`),
      `**Perimeter change.** The Singapore parent merged into the Indian company in Jun-2025; we start the history at FY23 (restated in the prospectus) and drop FY20-22 from Screener because they cover a different perimeter.`,
    ] },
    { callout: `**Accounting flag: AMBER** (matches the cover). Unmodified audit opinion from B S R & Co. for FY26. AMBER because of the audit-trail remark covering most of FY26, the prospectus-period adverse opinions on internal controls (gap: full RHP not read), and because profit is still smaller than interest income.` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: rs(`Pine Labs has no promoter. Domestic institutions owned ${OH.categories.dii}% (mutual funds ${OH.categories.mf}%), foreign portfolio investors ${OH.categories.fii}% and "public and others" ${OH.categories.public}% in Jun-2026. ${OH.trend}`) },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding categories: Mar-2026 vs Jun-2026', head: ['Category', 'Mar-26', 'Jun-26'], rows: [['Foreign portfolio investors', OH.categoriesMar26.fii + '%', OH.categories.fii + '%'], ['Domestic institutions', OH.categoriesMar26.dii + '%', OH.categories.dii + '%'], ['of which mutual funds', OH.categoriesMar26.mf + '%', OH.categories.mf + '%'], ['Public and others (incl. venture investors)', OH.categoriesMar26.public + '%', OH.categories.public + '%']], source: 'BSE shareholding patterns via Screener.in and Trendlyne; AR FY26 note 17(d)' } },
  { callout: '**Our read:** the overhang has been moving from venture funds to domestic mutual funds since the lock-in ended. Our valuation window (14-May to 30-Sep-2026) is the period of that block selling, which may have held the multiple down. The Sep-2026 pattern was not out by our as-of date.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A professional board with no controlling holder, but an RBI penalty, an audit-trail remark and heavy stock pay',
  blocks: [
    { p: rs(`${C.management.ceo}. ${C.management.ed}. CFO: ${C.management.cfo}. Company secretary: ${C.management.cs}. Auditor: ${C.management.auditor}.`) },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Verdict', 'Evidence', 'So what'], wide: [2], rows: [
      ['Ownership and control', 'Good', rs(GV[0].item), 'No promoter group to favour; but no anchor holder either'],
      ['Regulatory compliance', 'Moderate', rs(`${GV[1].item} The RBI's words: "${GV[1].wording}".`), 'Small penalty, but the RBI licenses the payment-aggregator business'],
      ['Audit and accounts', 'Moderate', rs(GV[4].item), 'Opinion clean; controls still maturing'],
      ['Tax disputes', 'Moderate', rs(`${GV[2].item} The company's words: "${GV[2].wording}".`), `₹${n0(BS.contingent)} cr is ~${Math.round(BS.contingent / BS.ownTreasury * 100)}% of own net treasury`],
      ['Management pay and dilution', 'Weak', rs(`${C.management.pay}. ${GV[3].item}`), 'Stock pay is a real cost; option overhang ~5% of shares'],
      ['Management continuity', 'Moderate', rs(GV[5].item), 'Two CFO changes around the IPO'],
    ], source: 'AR FY26 (notes 17, 43, 44; auditor\'s report; remuneration annexure); RBI press release 27-Mar-2026; abridged prospectus (Nov-2025)' } },
    { callout: '**Governance flag: AMBER** (matches the cover). Nothing we read suggests misreporting. AMBER because of the RBI penalty in a licensed business, the IT-controls remark on the audit trail, and stock pay that was larger than net profit in FY26.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; margins below every broker that publishes one',
  blocks: [
    { p: `Revenue follows the segment build: {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. Reported EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (FY26 ${n1(sa('FY26').marginPct)}%); adjusted ${adjM.map(n1).join('% / ')}%. Treasury yield ${AS.treasuryYield.join('% / ')}% on own treasury only; tax ${AS.taxRate.join('% / ')}% (guidance); no dividend. PAT ₹{{F.pat.0|num}} / {{F.pat.1|num}} / {{F.pat.2|num}} cr.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (after ESOP)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Cash from operations', ref: 'fin.cfo' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the brokers: FY26-28E growth and FY28E adjusted EBITDA margin', head: ['', 'Revenue CAGR FY26-28E', 'FY28E adjusted EBITDA margin', 'Date'], rows: [
      ['**GAM**', `**${n1(cagr(FY26.revenue, F.sales[1], 2))}%**`, `**${n1(adjM[1])}%**`, '30-Sep-2026'],
      ['Motilal Oswal', '24%', '28.7%', '21-Sep-2026'],
      ['Citi', '18.5%', '30%', 'before 29-Jul-2026'],
      ['Jefferies (initiation)', '23% (FY25-28E)', '27%', '23-Dec-2025'],
      ['Morgan Stanley (initiation)', '19% (FY28E revenue ₹3,810 cr)', '25%', '23-Dec-2025'],
    ], source: 'Broker views as reported in the press and aggregator pages (see Street views); GAM estimates. No dated consensus EPS on or before 30-Sep-2026 was found.' } },
    { callout: `Our revenue is in the street's range; our margin is not. Our FY28E adjusted EBITDA (₹${n0(adjE[1])} cr) assumes a ~3-point rise a year from FY27E, while the brokers above assume 25-30% by FY28. If Pine Labs reaches MOSL's 28.7%, FY28E adjusted EBITDA would be ~₹${n0(F.sales[1] * 0.287)} cr, ${Math.round((F.sales[1] * 0.287 / adjE[1] - 1) * 100)}% above ours: that gap explains most of the distance between our target and the street's.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
