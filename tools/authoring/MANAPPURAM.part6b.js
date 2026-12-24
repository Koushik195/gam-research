// Manappuram Finance report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./MANAPPURAM.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, pc, price, pbMult, bvSep28, fwdPbNow, trailPb, PBN, PBpost, sens, tpAt, rating, buyBelow, sellAbove, tpMed, Q1 } = X;
const y10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a better company at a price that already says so; ${rating} on our rule, HOLD on the post-Bain view`,
  blocks: [
    { callout: `**What you are buying:** India's second-largest listed gold lender, now 82% gold, with ~4,050 gold branches, a ~66% loan-to-value, a microfinance arm that has returned to profit and a new co-promoter (Bain Capital) that paid ₹236 a share, sits on the board and has ₹1,644 cr more to put in. Profit should more than double in FY27E from the FY26 trough, and ROE should recover to ~14%.` },
    { callout: `**What you are paying:** ${n1(fwdPbNow)}x our FY28E book and ${n1(trailPb)}x FY26 book, against a ${n1(PBN.med)}x median forward P/B since 2021 (made share-issue-neutral) and ${n1(PBpost.med)}x since the Bain deal. Our ${pbMult}x on Sep-28E book gives {{dcf.tp|inr}} ({{dcf.upside|chg}}) and a ${rating}. The market price implies a long-run ROE of ~{{dcf.impliedRoe|pct0}}, above our ~14% forecast and at the top of management's 15-18% target. If the post-Bain multiple is the new normal, the stock is worth ~₹${n0(tpAt(sens.post))} (a HOLD), still below the street median of ₹${n1(tpMed)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Gold growth at 25-30% with the yield holding at ~18% and opex falling', 'Medium', 'Q2FY27 results (due by mid-November 2026)'],
      ['ROE of 15%+ for two quarters, without help from tax or provision releases', 'Medium', 'Quarterly ROE; credit cost ex one-offs'],
      ['New CEO in place on schedule and a clear plan with Bain', 'Medium-High', 'Joining by 1-Jan-2027; first strategy update'],
      ['Bain converts its warrants (₹1,644 cr at ₹236)', 'Medium-High', 'Conversion window to late-Sep-2027'],
      ['Arm\'s-length, small price for Manappuram Asset Finance', 'Unknown', 'Disclosure of the MAFL purchase'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Gold falls 20%+', 'Low-Medium', 'Growth stalls, auctions rise, the multiple falls: bear case {{scen.bear.tp|inr}}'],
      ['Rate war with banks, Muthoot and new NBFCs', 'Medium', `Each 10bp of yield ≈ ${n1(y10)}% of FY28E profit; Manappuram already prices "at the lowest range"`],
      ['Second microfinance cycle at Asirvad', 'Medium', 'FY25-26 losses were ₹1,218 cr; old book still has ₹301 cr in Stage 3'],
      ['Regulatory action or tighter gold-loan rules (LTV, auctions, purity)', 'Low-Medium', 'The RBI acted on Asirvad in 2024; slower growth, higher costs'],
      ['Governance: family–Bain friction, related-party deals', 'Low-Medium', 'Multiple compression; the MAFL purchase is the first test'],
      ['Operational: fraud or theft at branches handling gold', 'Low', 'Losses and reputational damage'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would turn buyers below ~₹${n0(buyBelow)} and stay sellers above ~₹${n0(sellAbove)}.** The rating depends on the multiple: at 1.35x (post-Bain window) the target is ~₹${n0(tpAt(1.35))} (HOLD); at the street's 1.8x it is ~₹${n0(tpAt(1.8))}.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), the gold yield (10bp ≈ ${n1(y10)}% of FY28E EPS) and Asirvad's credit cost. A 20% fall in gold would still leave the average loan well covered (LTV ${Q1.ltvJun26}% in June would become ~${n0(Q1.ltvJun26 / 0.8)}%), so this is an earnings and multiple risk, not a solvency risk.`,
      '**Portfolio fit:** for investors who want gold-loan exposure, Muthoot is the higher-return, lower-multiple option; Manappuram is a bet that Bain closes the gap. We would wait for the price to reflect what has been delivered, not what has been promised.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gold share of AUM', v: `${Q1.goldShare}%`, d: '51% in Mar-2024' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: '7.0% in FY26; 15-18% guided' },
      { k: 'Price ÷ FY28E book', v: `${n1(fwdPbNow)}x`, d: `median since 2021: ${n1(PBN.med)}x (neutral)` },
      { k: 'Implied long-run ROE', v: '{{dcf.impliedRoe|pct0}}', d: 'residual income at the CMP' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['NBFC', 'Non-banking financial company: a lender regulated by the RBI that cannot take current or savings deposits.'],
      ['NBFC-MFI', 'An NBFC that lends mainly microfinance (small unsecured loans to low-income households, often through groups). Asirvad is one.'],
      ['Gold loan', 'A loan secured by gold jewellery left with the lender; the borrower gets the jewellery back on repayment.'],
      ['AUM', 'Assets under management: the principal of all loans outstanding (₹ crore), including assigned loans.'],
      ['LTV (loan-to-value)', 'Loan ÷ value of the gold pledged. The RBI caps it at 75-85% depending on loan size.'],
      ['Tonnes pledged', 'Gold content of the jewellery held as security.'],
      ['Auction', 'Sale of pledged gold when a loan is not repaid; any surplus goes back to the borrower.'],
      ['Yield, NII, NIM', 'Revenue ÷ average AUM; net interest income = interest earned − interest paid; NIM = NII ÷ average AUM.'],
      ['Cost of funds', 'Interest expense ÷ average borrowings.'],
      ['Credit cost', 'Impairment (loan-loss provisions and write-offs) ÷ average AUM.'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS 109 buckets: performing, 30-90 days overdue, 90+ days overdue; ECL = expected credit loss provisions.'],
      ['GNPA', 'Gross non-performing assets: loans 90+ days overdue, as a % of loans.'],
      ['CRAR', 'Capital ÷ risk-weighted assets (minimum 15% for NBFCs).'],
      ['ROA, ROE', 'Profit ÷ average assets (or average AUM where stated); profit ÷ average shareholders\' equity.'],
      ['Warrant', 'A right to buy a new share at a set price; Bain paid 25% of ₹236 up front and pays the rest on conversion.'],
      ['Open offer', 'An offer to buy shares from all shareholders, required by SEBI when an investor acquires 25%+ or control.'],
      ['Share-issue-neutral P/B', 'Our adjustment for dates before the Bain issue: (price × old shares + issue money) ÷ post-issue net worth.'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY20': '+30%.', 'aum@FY21': '+8%: Covid year.', 'aum@FY23': '+17%.',
  'aum@FY24': '+19%: Asirvad (microfinance) at ₹11,881 cr, 28% of the group.',
  'aum@FY25': '+2%: RBI stopped Asirvad disbursing (Oct-24 to early 2025); microfinance shrank.',
  'aum@FY26': '+48%: gold +99% (gold price, yield cut to win volume); microfinance down to 7%.',
  'nii@FY26': '−12%: gold yield cut from ~22.5% to 17.3%; high-yield microfinance shrank.',
  'provisions@FY24': '+88%: microfinance book at its peak.',
  'provisions@FY25': '₹2,009 cr: Asirvad microfinance stress.',
  'provisions@FY26': '−23%: Asirvad still loss-making (−₹579 cr).',
  'pat@FY24': '+46%: high gold yields and microfinance.', 'pat@FY25': '−45%: Asirvad loss −₹639 cr.', 'pat@FY26': '−18%: yield cut, Asirvad losses; tax 21.8%.',
  'nim@FY26': 'Gold repriced to ~17-18%; mix shifted to gold.',
  'creditCost@FY25': 'Asirvad microfinance stress and RBI restriction.',
  'roe@FY25': 'Asirvad losses.', 'roe@FY26': 'Trough; equity raised from Bain in Mar-2026.',
  'aum@FY27E': 'GAM: +21% (Q1 +9%); gold guided +25-30%, non-gold flat.',
  'provisions@FY27E': 'GAM: 1.1% of average AUM (Q1 1.35% annualised incl. ₹125 cr one-off).',
  'pat@FY27E': 'GAM: normal credit cost and a larger gold book.',
  'pat@Q4FY25': 'Loss of ₹203 cr: Asirvad provisions.',
  'pat@Q1FY26': 'Asirvad loss of ₹269 cr.',
  'pat@Q4FY26': 'Asirvad back in profit (₹13 cr).',
  'pat@Q1FY27': '+44% QoQ; includes ₹125 cr one-off ECL model change.',
  'sales@Q1FY27': '+16% QoQ: gold AUM +12%, yield +59bp.',
};

module.exports = { risks, glossary, statementNotes };
