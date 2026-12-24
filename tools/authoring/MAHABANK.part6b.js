// Bank of Maharashtra report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./MAHABANK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, fin, n0, n1, n2, pc, price, pbMult, bvSep28, trailPbNow, fwdPbNow, pe27, rating, buyBelow, sellAbove, mv, Q1, tpMed, SET, underwrite, PB21, raise } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: an excellent bank whose best returns are behind it, priced above its own history',
  blocks: [
    { callout: `**What you are buying:** the most profitable state-owned bank: CASA above 50%, NIM ~3.8%, cost-to-income 37%, net NPA ${Q1.nnpa}%, 98.6% coverage, ROE 23% in FY26 and 20%+ loan growth, with the minimum-public-shareholding sell-down done. Profit should still grow, but slowly (EPS {{F.epsGrowth.0|pct}} in FY27E, {{F.epsGrowth.1|pct}} in FY28E) as the tax rate normalises and margins ease.` },
    { callout: `**What you are paying:** ${n2(trailPbNow)}x trailing book and ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E EPS. On our house rule (own forward median ${n2(PB21.med)}x since 2021, PSU set ${pc(SET.move)}) that is worth {{dcf.tp|inr}}; on the post-break window ~₹${n0(underwrite)}; on intrinsic value (justified P/B, residual income) ₹${n0(mv('jpb').value)}-${n0(mv('ri').value)}. The street median is ₹${n1(tpMed)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['ROE holds near 20% after tax normalises (ROA ~1.6%+)', 'Medium', 'Effective tax rate and ROA in Q2-Q4FY27'],
      ['Deposits catch up with loans (CD ratio back below 85%) without NIM loss', 'Low-Medium', 'Deposit growth vs the 14-15% guidance; CASA ≥ 50%'],
      [`A price fall toward ~₹${n1(buyBelow)}`, '–', 'At that level our rule gives a BUY'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Agri / MSME stress (farm-loan waivers) lifts credit cost toward 1.6%', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['Deposit shortfall forces dearer bonds; NIM below the 3.75% floor', 'Medium', 'Funding cost; growth slows'],
      [`₹${n0(raise.cr)} cr QIP or another government sale`, 'High (raise)', `~${n1(raise.pctSh)}% more shares near the price; lower ROE; supply on a thin float`],
      ['ECL transition costs more than the COVID / ad-hoc buffers', 'Low-Medium', 'One-time hit to book; not in our numbers'],
      ['PSU-bank multiples fall back to their medians', 'Medium', `At ${n2(PB21.med)}x Sep-28E book: ~₹${n0(PB21.med * bvSep28)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**A marginal SELL on a disputed anchor.** The target is ₹${n0(V.tp)} against a CMP of ₹${n1(price)}; above ~₹${n1(sellAbove)} our rule gives SELL, so a small rise in the target or fall in the price would make it a HOLD. The value we would underwrite (post-break window) is ~₹${n0(underwrite)}: the same direction.`,
      `**Biggest swing factors:** the P/B multiple (0.1x ≈ ₹${n1(0.1 * bvSep28)} a share), the tax rate (each 5 points ≈ 6% of FY28E profit) and credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit).`,
      '**Portfolio fit:** a high-quality way to own PSU-bank earnings, but at this price the market already pays for the quality; we would rather own it after a pull-back or once ROE proves durable at full tax.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Net NPA, Q1FY27', v: `${Q1.nnpa}%`, d: 'PCR 98.6%' },
      { k: 'ROE, FY26', v: '{{fin.roe.11|pct}}', d: 'at a 10.7% tax rate' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n2(fwdPbNow)}x`, d: `our multiple: ${pbMult}x Sep-28E` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans made by the bank; net advances are after provisions. Our model calls this "AUM".'],
      ['CASA', 'Current and savings account deposits: the cheapest deposits a bank has. CASA ratio = CASA ÷ total deposits.'],
      ['CD ratio', 'Credit-deposit ratio: advances ÷ deposits.'],
      ['RAM', 'Retail, agriculture and MSME (micro, small and medium enterprise) loans.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. Net interest margin = NII ÷ average interest-earning assets (company) or ÷ average advances (our model).'],
      ['Other income', 'Fees, commissions, treasury (investment) gains, forex income and recoveries from written-off loans.'],
      ['Cost-to-income', 'Operating expenses ÷ (NII + other income).'],
      ['Credit cost', 'Provisions (excluding tax) ÷ average advances.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing assets (loans 90+ days overdue) as % of advances; provision coverage = provisions ÷ gross NPA (incl. technical write-offs where stated).'],
      ['Slippage', 'Loans that became NPA during the period.'],
      ['ECL', 'Expected credit loss: provisioning on expected losses rather than after default; Indian banks are moving to it.'],
      ['CRAR, CET1, RWA', 'Capital ÷ risk-weighted assets; CET1 is core equity capital; RWA weights each asset by its risk.'],
      ['PCA', 'The RBI\'s Prompt Corrective Action framework: lending and spending curbs on weak banks.'],
      ['QIP, OFS', 'Qualified institutional placement (new shares sold to institutions); offer for sale (an existing holder, here the government, sells shares).'],
      ['MPS', 'Minimum public shareholding: at least 25% of a listed company\'s shares must be held by the public.'],
      ['P/B, P/ABV', 'Price ÷ book value per share; adjusted book (ABV) deducts net NPA.'],
      ['Justified P/B', '(ROE − g) ÷ (cost of equity − g): the P/B a bank deserves if it earns a steady ROE and grows book at g.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['ROA, ROE', 'Profit ÷ average total assets; profit ÷ average shareholders\' equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY23': 'Profit more than doubled: NII +28% as advances grew 29% and margins widened; tax charged at 24%.',
  'pbt@FY24': 'Tax of ₹304 cr moved out of Screener\'s expenses (MAHABANK.patch.js): PBT ₹4,376 cr, PAT ₹4,072 cr.',
  'netWorth@FY24': 'Includes the ₹1,000 cr Jun-2023 QIP (35.09 cr shares).',
  'netWorth@FY25': 'Includes the ₹3,500 cr Oct-2024 QIP (61.01 cr shares at ₹57.36).',
  'pat@FY25': 'Effective tax only 3.5%: no current tax as past losses were set off.',
  'provisions@FY26': 'Provisions fell 17%: standard-asset provisions ₹417 cr vs ₹1,105 cr in FY25 (AR FY26 p.162).',
  'pat@FY26': 'Current tax charged for the first time (₹855 cr); effective rate 10.7%.',
  'borrowings@FY26': 'Borrowings ₹35,234 cr (₹23,853 cr FY25, ₹7,719 cr FY24) as loans outgrew deposits.',
  'eps@FY28E': 'EPS growth slows as the tax rate rises toward 25% (our assumption).',
};

module.exports = { risks, glossary, statementNotes };
