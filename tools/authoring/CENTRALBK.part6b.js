// Central Bank of India report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./CENTRALBK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, n2, x2, price, pbMult, bvSep28, fwdPbNow, trailPbNow, PB22, rating, buyBelow, sellAbove, mv, tpAt, sens, mps, gov, cc10, QK } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a repaired bank priced below its own post-turnaround norm; supply and lumpy income are why',
  blocks: [
    { callout: `**What you are buying:** a ₹5.5 lakh crore state bank with a 47% CASA deposit base, gross NPAs of ${QK.at(-1).gnpa}% (from 14.8% four years ago), CET1 of ${QK.at(-1).cet1}% and ROE of ~13%, growing loans faster than the system. Profit should rise to ₹{{F.pat.0|num}} cr in FY27E, dip in FY28E as ECL provisioning starts and write-off recoveries fade, and reach ₹{{F.pat.2|num}} cr in FY29E.` },
    { callout: `**What you are paying:** ₹${n2(price)}, ${n2(trailPbNow)}x Jun-26 book and ${n2(fwdPbNow)}x our FY28E book, against ${x2(PB22.med)} since the turnaround (Apr-2022). Our rule-based ${pbMult}x Sep-28E book gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), hence ${rating}; justified P/B (₹${n0(mv('jpb').value)}), residual income (₹${n0(mv('ri').value)}) and P/E (₹${n0(mv('pe').value)}) are all above the price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The government completes its sell-down (or gets a long extension)', 'Medium', 'DIPAM announcements; the overhang lifts once public holding reaches 25%'],
      ['Write-off recoveries hold at ₹2,000 cr+ a year', 'Medium', 'Other receipts in Q2-Q4FY27 (₹224 cr in Q1)'],
      ['CASA back to 48% and NIM above 3.1%', 'Low-Medium', 'Quarterly CASA ratio (46.61%), yield on advances (7.89%)'],
      ['Agri/MSME NPAs fall toward 3-4%', 'Low-Medium', 'Sector GNPA (5.82% / 5.19% at Jun-26)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Government sell-down via OFS at a discount, or a below-book QIP', 'High', `OFS: ~${n0(mps.sellShares)} cr shares of supply; QIP: ${n1(mps.qipPct)}% more shares, ~${n1(Math.abs(mps.bvDil))}% off FY27E book per share`],
      ['ECL taken upfront rather than staggered', 'Medium', '~80bp of CET1 (management); a ~₹3,000-3,500 cr hit to book (~₹3.5 a share) if through reserves'],
      ['Corporate growth at thin spreads; NIM below 3%', 'Medium', 'Bear case: NII ÷ advances −20bp; FY28E EPS ₹{{scen.bear.eps.1|n2}}'],
      ['Agri slippage (KCC) and a weak monsoon (June 2026 driest in 12 years, per the Q1 presentation)', 'Medium', `Each 10bp of credit cost ≈ ${n1(cc10)}% of FY28E profit`],
      ['The next industry wage settlement and pension costs (staff cost is 36% of income)', 'Medium', 'Opex above our 3.25-3.45% of advances'],
    ], source: 'GAM Research; Q1FY27 presentation p4 and call' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would be buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}.** The rule is robust to the window: since Apr-2021, since the PCA exit and with no sector factor all give ${x2(sens.noFactor)}; only the four months since the OFS (${x2(sens.ofs)}, ~₹${n0(tpAt(sens.ofs))}) or the large private banks' de-rating (${x2(sens.large)}, ~₹${n0(tpAt(sens.large))}) give less.`,
      `**Biggest swing factors:** the multiple (0.05x ≈ ₹${n1(0.05 * bvSep28)} a share), write-off recoveries (₹1,000 cr ≈ ₹${n2(1000 * 0.745 / X.shares)} EPS) and the terms of the next government sale.`,
      '**What we would underwrite:** the base case. The value we would defend is ~₹35-41 (cross-checks to target); the upside needs the overhang to clear, which is a matter of timing we cannot forecast. Holders should size for a bear case near {{scen.bear.tp|inr}}.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gross NPA', v: `${QK.at(-1).gnpa}%`, d: '14.84% at Mar-2022' },
      { k: 'Government stake', v: `${n1(gov)}%`, d: 'must fall to 75%' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: x2(fwdPbNow), d: `median since Apr-2022: ${x2(PB22.med)}` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans, net of provisions. We use them as the "AUM" line of our lender model.'],
      ['RAM', 'Retail, agriculture and MSME (micro, small and medium enterprise) loans.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. The bank\'s NIM = NII ÷ average interest-earning assets; our ratio divides by average advances, so it reads higher.'],
      ['CASA', 'Current and savings account deposits: the cheapest, most stable funding. CASA ratio = CASA ÷ total deposits.'],
      ['CD ratio', 'Credit-to-deposit ratio: advances ÷ deposits.'],
      ['Gross / net NPA, PCR', 'Non-performing assets (90+ days overdue) before / after provisions, as % of advances; provision coverage = provisions ÷ gross NPAs (including technical write-offs: TWO).'],
      ['Slippages, technical write-off', 'Loans newly classified as NPA; fully provided NPAs removed from the books while recovery efforts continue (recoveries come back as other income).'],
      ['Credit cost', 'Provisions ÷ average advances.'],
      ['ECL', 'Expected credit loss: provisioning on expected rather than incurred losses, for Indian banks from 1-Apr-2027.'],
      ['CRAR, CET1', 'Capital ÷ risk-weighted assets; CET1 is the core equity part. Not modelled by our engine; cited from the company.'],
      ['PCA', 'Prompt Corrective Action: RBI restrictions on weak banks (lending, branches, dividends) until ratios recover.'],
      ['OFS, QIP, MPS', 'Offer for sale of existing shares through the exchange; qualified institutional placement of new shares; minimum public shareholding (25%) required of listed companies.'],
      ['ABV, P/ABV', 'Adjusted book value = book − net NPAs; price ÷ adjusted book per share.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average equity.'],
      ['Justified P/B, residual income', '(ROE − g) ÷ (cost of equity − g); book plus the present value of profit above the cost of equity.'],
      ['Turnaround rule', 'GAM Research rule: when earnings break up from losses, the valuation window starts on 1 April after the first full profit year (here 1-Apr-2022).'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY16': 'Loss: NPA recognition (asset quality review).', 'pat@FY19': 'Loss ₹5,611 cr: peak provisioning; under PCA since Jun-2017.', 'pat@FY21': 'Last loss year (−₹995 cr).',
  'pat@FY22': 'First profit since FY15 (₹1,083 cr); PCA lifted Sep-2022.', 'pat@FY26': '₹4,531 cr after a ₹632 cr one-time deferred-tax write-down (new tax regime).',
  'aum@FY23': '+21%: growth resumes after PCA.', 'aum@FY26': '+19%: retail +26%, corporate +15%.', 'aum@FY27E': 'GAM: +16% (top of 14-16% guidance; Q1 +28.6% YoY).',
  'provisions@FY23': '₹4,239 cr ex-tax (₹5,302 cr incl. tax).', 'provisions@FY26': '₹2,044 cr ex-tax; credit cost 0.66% of average advances.', 'provisions@FY28E': 'GAM: ECL from 1-Apr-2027 (~₹600 cr a year extra).',
  'otherIncome@FY26': 'Fees ₹2,233 cr, treasury ₹1,162 cr, other receipts (mostly write-off recoveries) ₹2,921 cr (standalone).', 'otherIncome@FY27E': 'GAM: recoveries ₹2,300 cr (guided ₹2,200-2,500 cr), treasury ₹800 cr.',
  'nii@FY26': 'Includes a ₹428 cr one-off in Q4FY26.', 'eps@FY22': 'Shares 587.6 cr → 868.1 cr (₹4,800 cr government capital allotted).', 'eps@FY25': 'QIP: 37.0 cr new shares (₹1,500 cr).',
  'pat@Q4FY26': '₹748 cr after the ₹632 cr deferred-tax write-down.', 'pat@Q1FY27': '₹1,325 cr consolidated (standalone ₹1,324 cr, +13%); other income −44%.',
};

module.exports = { risks, glossary, statementNotes };
