// IREDA report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./IREDA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, price, pbMult, bvSep28, fwdPbNow, fwdPeNow, trailPb, rating, buyBelow, sellAbove, mv, Q1, SENS, ke, OWN } = X;
const bp10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;
const sTen = SENS.find(r => /^House default set aside/.test(r.label)), sBrk = SENS.find(r => /^Post-break: own since 2-Jul-2025 × government/.test(r.label));

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a useful, government-backed lender, priced about right: HOLD',
  blocks: [
    { callout: `**What you are buying:** the government's specialist green-energy lender, ₹${n0(Q1.loanBook)} cr of loans growing ~12-16% a year in our model, funded at ~7% on AAA ratings and run on very low costs. ROE ~{{F.roe.0|pct}}-{{F.roe.2|pct}} in our forecast, around our ${n1(ke)}% cost of equity. The risks are concentration (top 20 = 43% of loans), a 2.3-2.5% spread that leaves little room for loan losses, and government control of dividends, capital and appointments.` },
    { callout: `**What you are paying:** ${n1(trailPb)}x trailing book, ${n1(fwdPbNow)}x our FY28E book and ${n1(fwdPeNow)}x FY28E EPS. Valued like the other government-owned financiers (IREDA's own forward P/B median since March 2024 × their move over the same window), it is worth ${pbMult}x Sep-28E book = {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}. The street (₹143-150) pays 2.2-2.3x for 21-25% growth we do not forecast; justified P/B and residual income (₹${n0(mv('jpb').value)}-${n0(mv('ri').value)}) say even our target pays something for growth and the green franchise.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Sanctions recover (storage, pumped hydro, hybrid) and loan growth returns to 18-20% without new bad loans', 'Medium', 'Q2-Q3FY27 sanctions and disbursements'],
      ['Write-backs on Gensol or the AP group (68% cover leaves room)', 'Medium', 'NCLT outcomes; the second AP OTS; the ₹520 cr restructuring'],
      ['A permanent CMD and a full board; a clear capital plan', 'Medium', 'Government appointments; QIP launch and pricing'],
      [`A lower price: below ~₹${n0(buyBelow)} the stock would be a BUY on our target`, '—', `Price (₹${n0(price)} on 30-Sep)`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another large default (solar manufacturing over-capacity, stalled projects, a fraud)', 'Medium', `Each ₹750 cr default costs ~0.5-0.75pp of credit cost and 20-30% of a year's profit; bear case {{scen.bear.tp|inr}}`],
      ['Growth stays near Q1FY27\'s pace (~8% annualised)', 'Medium', 'EPS growth ~10% a year; the street cuts estimates further'],
      ['Rate hike: bank-loan funding reprices before loans', 'Medium', `Each 10bp of NIM is ~${n1(bp10)}% of FY28E profit`],
      ['A QIP priced near book, or a government stake sale', 'Medium', 'Supply overhang; a raise at ~1.8x book dilutes ROE by ~1pp'],
      ['DIPAM raises the payout to the 30% CPSE norm', 'Medium', 'Book growth ~1.5pp a year slower'],
      ['Policy change (tariffs, storage mandates, ALMM) or curtailment hurts project cash flows', 'Low-Medium', 'Slower sanctions and higher stress in the private book'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Why the government financiers are the yardstick:** IREDA's own valuation history is mostly the 2024 rally in government-owned stocks and its unwinding, which PFC, REC, IRFC and HUDCO shared and the private lenders did not. On the private lenders' move the target would be ₹${sTen.tp}; on the window since the July 2025 asset-quality break, ₹${sBrk.tp}. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
      `**We would buy below ~₹${n0(buyBelow)} and turn sellers above ~₹${n0(sellAbove)}.** The 30-Sep price (₹${n0(price)}) sits between the two.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n1(0.1 * bvSep28)} a share), loan losses (0.1pp ≈ ${n1(bp10)}% of FY28E profit) and growth.`,
      '**Portfolio fit:** a high-beta, retail-owned play on India\'s renewable build-out with government backing; not a compounding franchise, and not cheap on its own returns.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Spread, Q1FY27', v: `${Q1.spreadPct}%`, d: `NIM ${Q1.nim}% (company)` },
      { k: 'Gross NPA, Jun-26', v: `${Q1.gnpa}%`, d: `cover ${Q1.pcr}%` },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: `cost of equity ${n1(ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n1(fwdPbNow)}x`, d: `median since Mar-24 ${n2(OWN.FROM.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} / bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MNRE, DIPAM', 'Ministry of New and Renewable Energy (IREDA\'s administrative ministry); Department of Investment and Public Asset Management (sets dividends and share sales for government companies).'],
      ['NBFC-IFC, Navratna', 'Non-bank lender classified as an infrastructure finance company by the RBI; Navratna is a status that gives a government company more financial autonomy.'],
      ['Sanction, disbursement', 'A sanction is an approved loan limit; a disbursement is money actually paid out against it, often over two to three years.'],
      ['NII, NIM, spread', 'Net interest income; NII ÷ average loans; yield on loans minus cost of borrowings. Company and model definitions differ (see Spread & NIM).'],
      ['Credit cost', 'Impairment (loan-loss provisions) ÷ average loans.'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS 109 buckets: performing, 30-90 days overdue, 90+ days overdue (non-performing). ECL = expected credit loss provisions.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing (Stage 3) loans as % of loans; provision cover = provisions on Stage 3 ÷ Stage 3 loans.'],
      ['Court-stay accounts', 'Loans overdue more than 90 days that a court has barred the lender from classifying as NPA; IREDA kept them in Stage 2.'],
      ['OTS, NCLT, DRT', 'One-time settlement; National Company Law Tribunal (insolvency); Debts Recovery Tribunal.'],
      ['CRAR, Tier 1 / Tier 2', 'Capital ÷ risk-weighted assets (minimum 15%); Tier 1 is equity and perpetual bonds, Tier 2 subordinated debt and some provisions.'],
      ['PDI', 'Perpetual debt instrument: a bond with no maturity that counts as Tier 1 capital.'],
      ['54EC bonds', 'Bonds that let a seller of land or buildings defer capital-gains tax if the gain is invested within six months; issued by a few government entities.'],
      ['ECB, MCLR', 'External commercial borrowing (foreign-currency loans); the marginal-cost-based lending rate banks use to price loans.'],
      ['ALMM, BESS, PM-KUSUM, PM Surya Ghar', 'Approved list of solar module makers; battery energy storage systems; the farm-solar scheme; the rooftop-solar scheme.'],
      ['QIP, OFS', 'Qualified institutions placement (a share sale to institutions); offer for sale (existing holders selling shares).'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
      ['Sector factor; regime break', 'The median move of a peer set against its own historical medians, applied to the stock\'s own median; a lasting change in how the market values a stock, which makes an older median less relevant.'],
    ], source: 'GAM Research' } },
  ],
};

module.exports = { risks, glossary, statementNotes: require('./IREDA.part6d') };
