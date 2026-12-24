// Yes Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./YESBANK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, pc, price, pbMult, bvSep28, fwdPbNow, trailPbNow, PB22, rating, buyBelow, sellAbove, mv, Q1, SM, tpAt, sens, underwrite, tpMed } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a repaired bank with a strong anchor, earning too little to justify the rule\'s multiple',
  blocks: [
    { callout: `**What you are buying:** a ₹4.6 lakh crore private bank that came back from failure: GNPA ${Q1.gnpa}%, CET1 ${Q1.cet1}%, deposits three times their 2020 trough, SMBC as a 24.9% anchor and ratings on the way up. Profit should grow ~20% a year to FY29E in our model as margins widen and costs lag income, but ROE only reaches ~{{F.roe.2|pct}} by FY29E, and the security-receipt write-backs that helped FY25-FY26 are ending.` },
    { callout: `**What you are paying:** ₹${n1(price)} = ${n2(trailPbNow)}x Jun-26 book and ${n2(fwdPbNow)}x our FY28E book, a little below its own ${n2(PB22.med)}x median since 2022 and close to the ₹${SM.price} SMBC paid. The house rule (${pbMult}x Sep-28E book, importing the mid-size banks' re-rating) gives {{dcf.tp|inr1}} ({{dcf.upside|chg}}), hence ${rating}. The returns-based values (justified P/B ₹${n1(mv('jpb').value)}, residual income ₹${n1(mv('ri').value)}) and the street (median ₹${n1(tpMed)}) are far lower; we would underwrite ~₹${n1(underwrite)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['NIM toward 3% as RIDF deposits run down and CASA rises', 'Medium', `Bank NIM (${Q1.nim}% in Q1FY27), PSL deposits (${Q1.pslDepositsPctAssets}% of assets), CASA (${Q1.casaRatio}%)`],
      ['Retail loan growth to mid-teens with slippages contained', 'Medium', 'Retail advances (+6.9% YoY), retail slippages (2.7% annualised)'],
      ['Core ROA (ex write-backs) above 1%', 'Low-Medium', 'PPOP ÷ assets; provisions after the SR pool is exhausted'],
      ['A favourable AT1 judgment', 'Unknown', 'Supreme Court ruling (reserved since 26-Feb-2026)'],
      [`A fall in the share price toward ~₹${n1(buyBelow)}`, '–', 'The rule stays BUY below that level on today\'s numbers'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Adverse AT1 ruling', 'Unknown at 30-Sep-2026', 'CARE: CET1 −2.5 to −3 points (no impact on total Tier I); likely an earlier and larger equity raise'],
      ['Equity raise at or below book (enabling resolution, ≤10% dilution)', 'Medium-High within FY27-29E', 'Neutral to book per share at book; dilutive to EPS by up to ~10%'],
      ['Write-backs fade faster; retail credit cost rises', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case FY28E EPS ₹{{scen.bear.eps.1|n2}}`],
      ['Deposit competition keeps funding dear', 'Medium', 'NIM stays ~2.7%; ROE ~8%'],
      ['Overhang: SBI (10.8%) or Advent (8.5%) sells', 'Medium', 'Supply of stock; no change to fundamentals'],
      ['The mid-size bank re-rating reverses', 'Medium', `No sector factor: ${n2(sens.noFactor.mult)}x Sep-28E book, ~₹${n1(sens.noFactor.tp)}`],
    ], source: 'CARE (30-Jun-2026); Q1FY27 call; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr1}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On the rule's numbers buyers below ~₹${n1(buyBelow)} and sellers above ~₹${n1(sellAbove)}.** The rating hangs on the sector factor: with no factor the target is ~₹${n1(sens.noFactor.tp)}; on the last 12 months' multiple ~₹${n1(underwrite)}; on the street's 1.1x ~₹${n1(tpAt(1.1))}.`,
      `**What we would underwrite: ~₹${n1(underwrite)} (${pc((underwrite / price - 1) * 100)}).** On our own judgement the stock is fairly priced to modestly cheap for its returns; the upside needs NIM and retail delivery, not just SMBC.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n1(0.1 * bvSep28)} a share), the AT1 ruling, and how fast write-backs are replaced by core earnings (10bp of credit cost ≈ ${n1(cc10)}% of FY28E profit).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'SMBC stake', v: '24.9%', d: `bought at ₹${SM.price}; no open offer` },
      { k: 'GNPA, Jun-2026', v: `${Q1.gnpa}%`, d: '13.9% at Mar-2022' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n2(fwdPbNow)}x`, d: `median since Apr-2022: ${n2(PB22.med)}x` },
      { k: 'Target (rule)', v: '{{dcf.tp|inr1}}', d: `underwrite ~₹${n1(underwrite)} · bear {{scen.bear.tp|inr1}}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans, net of provisions. We use them as the "AUM" line of our lender model.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. The bank\'s NIM = NII ÷ average interest-earning assets; our ratio divides by average advances, so it reads higher.'],
      ['CASA', 'Current and savings account deposits: the cheapest, most stable funding. CASA ratio = CASA ÷ total deposits.'],
      ['CD ratio', 'Credit-to-deposit ratio: advances ÷ deposits.'],
      ['PSL, RIDF', 'Priority-sector lending targets (agriculture, small firms, weaker sections); banks that fall short must place the shortfall in low-yield funds such as NABARD\'s Rural Infrastructure Development Fund.'],
      ['Gross / net NPA, PCR, slippages', 'Non-performing loans before / after provisions, as % of advances; provision coverage; loans newly classified as NPA.'],
      ['ARC, security receipts (SR)', 'Asset reconstruction company; the receipts a bank gets when it sells bad loans to an ARC. Recoveries above their carrying value are written back through provisions.'],
      ['Credit cost', 'Provisions ÷ average advances.'],
      ['CRAR, CET1, RWA', 'Capital ÷ risk-weighted assets; CET1 is the core equity part. Not modelled by our engine; cited from the company.'],
      ['AT1 bonds', 'Additional Tier 1 bonds: perpetual bank bonds that can be written down; Yes Bank\'s ₹8,415 cr were written down in 2020, which is before the Supreme Court.'],
      ['DTA', 'Deferred tax asset: tax losses that reduce future tax; adds to CET1 as it is used.'],
      ['Reconstruction scheme', 'The 13-Mar-2020 scheme under the Banking Regulation Act that recapitalised Yes Bank through SBI and other banks.'],
      ['Open offer', 'An offer to buy shares from all holders that SEBI\'s takeover code requires when an acquirer crosses 25%.'],
      ['ABV, P/ABV', 'Adjusted book value = book − net NPAs; price ÷ adjusted book per share.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average equity.'],
      ['Justified P/B, residual income', '(ROE − g) ÷ (cost of equity − g); book plus the present value of profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
      ['ECL', 'Expected-credit-loss provisioning, which the RBI applies to banks from Apr-2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': 'Loss ₹16,433 cr (consolidated): corporate NPAs; RBI moratorium and reconstruction (Mar-2020).', 'pat@FY21': 'Loss ₹3,489 cr (consolidated).', 'pat@FY22': 'First profit after the rescue.',
  'pat@FY23': '₹736 cr: provisions on the stressed book before and after the ARC sale.', 'pat@FY25': '₹2,447 cr: SR write-backs ₹1,737 cr.', 'pat@FY26': '₹3,512 cr; SR write-backs ₹1,559 cr; ROE 7.1%.',
  'netWorth@FY20': 'Scheme shares at ₹10 (SBI-led banks).', 'netWorth@FY21': '₹15,000 cr FPO at ₹12 (Jul-2020).', 'netWorth@FY23': 'Carlyle/Advent shares at ₹13.78 (Dec-2022).', 'netWorth@FY25': 'Warrants converted at ₹14.82 (₹2,854 cr).',
  'provisions@FY23': '₹2,220 cr (non-tax, standalone).', 'provisions@FY25': '₹1,086 cr, net of ₹1,737 cr investment (SR) write-backs.', 'provisions@FY26': '₹912 cr, net of ₹1,559 cr SR gains.',
  'aum@FY23': '+12%: stressed loans sold to the ARC.', 'aum@FY26': '+11%: corporate +20%, commercial +15%, retail +5%.',
  'aum@FY27E': 'GAM: +16% (Q1FY27 +18% YoY; guidance 15-17%).', 'provisions@FY27E': 'GAM: 0.5% of average advances; SR gains ₹800-1,000 cr guided.', 'nii@FY27E': 'GAM: funding cost falls faster than asset yield.',
  'eps@FY27E': 'No new shares assumed (enabling resolution not used by 30-Sep-2026).',
  'pat@Q1FY27': 'Standalone ₹1,071 cr (+34%); SR gains ₹86 cr vs ₹338 cr a year earlier.',
};

module.exports = { risks, glossary, statementNotes };
