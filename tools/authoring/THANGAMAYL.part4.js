// Thangamayil Jewellery report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./THANGAMAYL.ctx');
const { C, D, F, A, AS, n0, n1, pc1, b, FY26, Q1, BS, CF, bob, sa, sq } = X;
const G = C.guidance, GV = C.governance;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const [q1a, q4, q1] = [sq('Q1FY26'), sq('Q4FY26'), sq('Q1FY27')];
const m = q => n1(q.ebitda / q.revenue * 100) + '%';

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%, profit +${Math.round((Q1.pat / Q1.patQ1FY26 - 1) * 100)}%, but grams +${Math.round((Q1.goldKg / Q1.goldKgQ1FY26 - 1) * 100)}% and a weak start to Q2`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue', n0(Q1.revenueQ1FY26), n0(Q1.revenueQ4FY26), n0(Q1.revenue), yoy(Q1.revenue, Q1.revenueQ1FY26)],
      ['Gold sold (kg)', n0(Q1.goldKgQ1FY26), n0(Q1.goldKgQ4FY26), n0(Q1.goldKg), yoy(Q1.goldKg, Q1.goldKgQ1FY26)],
      ['Realisation (₹ per gram)', n0(Q1.realisationQ1FY26), n0(q4.realisation), n0(Q1.realisationPerGram), yoy(Q1.realisationPerGram, Q1.realisationQ1FY26)],
      ['Gross margin (BOBCAPS)', Q1.grossMarginQ1FY26Pct + '%', Q1.grossMarginQ4FY26Pct + '%', Q1.grossMarginPct + '%', `${Math.round((Q1.grossMarginPct - Q1.grossMarginQ1FY26Pct) * 100)} bp`],
      ['EBITDA (Screener basis)', n0(q1a.ebitda), n0(q4.ebitda), n0(q1.ebitda), yoy(q1.ebitda, q1a.ebitda)],
      ['EBITDA margin', m(q1a), m(q4), m(q1), ''],
      ['Inventory gains (BOBCAPS)', '–', String(Q1.inventoryGainQ4FY26Cr), String(Q1.inventoryGainCr), ''],
      { hl: true, cells: ['**Net profit**', `**${n1(Q1.patQ1FY26)}**`, `**${n1(Q1.patQ4FY26)}**`, `**${n1(Q1.pat)}**`, `**${yoy(Q1.pat, Q1.patQ1FY26)}**`] },
      ['Same-store sales growth (value)', q1a.sssgPct + '%', Q1.sssgQ4FY26Pct + '%', Q1.sssgPct + '%', ''],
    ], source: 'Results 29-Jul-2026 (Business Today); BOBCAPS Q1FY27 review (29-Jul-2026) and company update (21-Sep-2026); Screener.in quarterly results. Gross margin conflict: BOBCAPS 9.3%, another summary 9.81%; we use BOBCAPS.' } },
    { bullets: [
      `**Growth was price:** SSSG ${Q1.sssgPct}% in value with grams +${n1((Q1.goldKg / Q1.goldKgQ1FY26 - 1) * 100)}%; studded ${Q1.studdedSharePct}% of sales. Revenue fell ${n1((1 - Q1.revenue / Q1.revenueQ4FY26) * 100)}% from Q4FY26 as the duty rise (13-May-2026) cut grams.`,
      `**Margin:** gross margin ${Q1.grossMarginPct}% vs ${Q1.grossMarginQ1FY26Pct}%; EBITDA margin ${Q1.adjEbitdaMarginPct}% before ₹${Q1.inventoryGainCr} cr of inventory gains (BOBCAPS).`,
      rs(`**Outlook:** ${Q1.outlook}`),
      rs(`**Medium term:** ${G.growth}`),
      rs(`**Stores:** ${G.stores}`),
    ] },
    { callout: '**Why it matters:** the stock fell ~27% in the three sessions after the results (Business Today) on the Q2 commentary; BOBCAPS moved to BUY on 21-Sep-2026 after July\'s gold correction brought customers back. Q2 and Q3 grams, not revenue, are the test: revenue will grow on price alone into the FY26 base until about Q3FY27.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audit and positive cash, but FY26 profit carries gold-price gains we cannot size',
  blocks: [
    { bullets: [
      `**Gold-price gains sit inside gross profit.** They are not exceptional items: when gold rises, the unhedged stock and the lag between buying and selling lift margins. FY26 gross margin ${FY26.grossMarginPct}% (FY25 ${FY26.grossMarginFY25Pct}%); BOBCAPS puts the gains at ₹${Q1.inventoryGainQ4FY26Cr} cr in Q4FY26 and ₹${Q1.inventoryGainCr} cr in Q1FY27. The full-year FY26 figure is not disclosed (gap), so we cannot show an underlying FY26 EPS.`,
      `**Company EBITDA vs Screener.** The company reports FY26 EBITDA of ₹${n0(FY26.ebitdaCo)} cr (${n1(FY26.ebitdaCo / FY26.revenue * 100)}%), Screener ₹${n0(sa('FY26').ebitda)} cr (${n1(sa('FY26').marginPct)}%): the company includes other operating income. We use Screener throughout.`,
      `**Cash flow swings with gold and schemes.** Operating cash flow was −₹${n0(-CF.FY25.cfo)} cr in FY25 (stock build before the rights issue money) and +₹${n0(CF.FY26.cfo)} cr in FY26, when customer advances rose ₹${n0(BS.customerAdvances - BS.customerAdvancesMar25)} cr. Capex ₹${n1(CF.FY26.capex)} cr; dividends ₹${n1(CF.FY26.dividends)} cr.`,
      `**Finance cost is mostly working capital.** FY26 ₹${n1(FY26.financeCost)} cr: working-capital loans ₹${n1(FY26.fcBreak.workingCapitalLoans)} cr, gold metal loans ₹${n1(FY26.fcBreak.goldMetalLoan)} cr, deposits ₹${n1(FY26.fcBreak.fixedDeposits)} cr, leases ₹${n1(FY26.fcBreak.leases)} cr, bank charges ₹${n1(FY26.fcBreak.bankCharges)} cr.`,
      rs(`**Legal:** ${GV.legal}`),
    ] },
    { callout: `**Accounting flag: AMBER.** Unqualified audit, positive cash in FY26 and an A+ rating. AMBER because a material but undisclosed part of FY26 profit came from the gold price, because cash flow depends on scheme advances, and because of the open customs matter (no provision).` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The three brothers and their companies own ${OH.categories.promoters}% (Jun-2026). Domestic institutions own ${OH.categories.dii}%, foreign investors ${OH.categories.fii}% and the public ${OH.categories.public}%. ${rs(OH.trend)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Top ten holders (31-Mar-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.namedMar26.map(([k, v]) => [k, v.toFixed(2) + '%']), source: 'AR FY26 p. 138; Jun-2026 categories from the BSE shareholding pattern via Screener.in' } },
  { callout: '**Our read:** control is concentrated in three brothers with nearly equal stakes, all executive directors. The Sep-2024 fall in the promoter category is not explained by any filing we found, so we do not call it a sale. Small-cap funds (SBI, DSP, HSBC, Canara Robeco) are the main outside holders.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Clean audit and an A+ rating, but a three-brother board that also lends to the company',
  blocks: [
    { p: rs(`${C.management.map(x => `${x.name}: ${x.role}`).join('; ')}. Auditor: ${GV.auditor}. Credit rating: ${GV.creditRating}.`) },
    { verdicts: [
      ['Audit and accounts', 'Strong', rs(GV.auditor) + '.', 'Low reporting risk; gold-price gains are the judgement area.'],
      ['Promoter control', 'Moderate', 'Three brothers are CMD and joint MDs with ~17.6-17.8% each; promoter group 61.6%.', 'Aligned through ownership; succession and decision-making are within one family.'],
      ['Related-party funding', 'Moderate', rs(GV.promoterLoans), 'Small in size, but promoters are lenders as well as owners.'],
      ['Pay and family on payroll', 'Moderate', rs(GV.pay), 'Modest pay for the size of profit.'],
      ['Legal and tax', 'Moderate', 'Customs coins matter (FY21) unprovided; income-tax demands on beaten-gold wastage remanded (note 34).', 'Small against net worth; the company says it expects to come out of the customs matter.'],
      ['Disclosure', 'Weak', 'No investor presentation or call transcript we could find for Q1FY27; grams and realisation come from a broker.', 'Investors depend on brokers for operating data.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (directors\' report, notes 34, 35, 40, corporate governance report); ICRA 29-Jun-2026' },
    { callout: '**Governance flag: AMBER** (matches the cover). Nothing in the audit worries us. AMBER for family control of board and management, promoter loans and guarantees, an unprovided customs matter and thin disclosure.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, 9-17% below BOBCAPS on lower margins',
  blocks: [
    { p: `Revenue from the grams x price build: {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin (Screener basis) {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}: smaller gold-price gains than FY26, offset in part by scale and mix. Depreciation ${AS.depRateOnGrossBlock}% of gross block; finance cost ₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr as working-capital borrowing grows with stock; other income ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr; tax ${AS.taxRate[0] ?? AS.taxRate}%; payout ${AS.payout[0] ?? AS.payout}%. Gold metal loans (₹${n0(BS.goldMetalLoan)} cr) are carried as working-capital funding. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' }, { name: 'Capex (cash)', ref: 'fin.capex' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs BOBCAPS (21-Sep-2026) and Bloomberg consensus', head: ['', 'GAM FY27E', 'BOBCAPS FY27E', 'GAM FY28E', 'BOBCAPS FY28E', 'GAM FY29E', 'BOBCAPS FY29E'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', n0(bob.revenue.FY27E), '{{F.sales.1|num}}', n0(bob.revenue.FY28E), '{{F.sales.2|num}}', n0(bob.revenue.FY29E)],
      ['EBITDA (₹ cr)', '{{F.ebitda.0|num}}', n0(bob.ebitda.FY27E), '{{F.ebitda.1|num}}', n0(bob.ebitda.FY28E), '{{F.ebitda.2|num}}', n0(bob.ebitda.FY29E)],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${n1(bob.eps.FY27E)}**`, '**{{F.eps.1|n1}}**', `**${n1(bob.eps.FY28E)}**`, '**{{F.eps.2|n1}}**', `**${n1(bob.eps.FY29E)}**`] },
      ['Bloomberg consensus EPS (₹)', '', n1(D.consensus.FY27E), '', n1(D.consensus.FY28E), '', '–'],
    ], source: 'BOBCAPS company update (21-Sep-2026), including the Bloomberg consensus it prints' } },
    { callout: `Our revenue is close to BOBCAPS's in FY27E and ~5-8% lower later; the bigger gap is margin: BOBCAPS has EBITDA of ₹${n0(bob.ebitda.FY29E)} cr in FY29E (${n1(bob.ebitda.FY29E / bob.revenue.FY29E * 100)}% of revenue) against our ₹{{F.ebitda.2|num}} cr. EPS compounds ~${Math.round(X.epsCagr)}% a year over FY26-29E on our numbers (BOBCAPS: 24%). Bloomberg consensus FY28E (₹${n1(D.consensus.FY28E)}) is ${Math.round((D.consensus.FY28E / F.eps[1] - 1) * 100)}% above ours.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
