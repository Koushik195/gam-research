// Karur Vysya Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./KARURVYSYA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, Q1, n0, n1, pc, price, pbMult, bvSep28, fwdPbNow, MX, rating, buyBelow, sellAbove, mv, cc10, postMult, postTp, postUp, noFactorTp, tpMed } = X;
function n2x(v) { return `${v.toFixed(2)}x`; }

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good bank at a full price; ${rating} on the rule, HOLD on the value we would underwrite`,
  blocks: [
    { callout: `**What you are buying:** a 110-year-old Tamil Nadu bank lending to small businesses, farmers (mostly against gold) and households, with net NPAs of ${Q1.nnpa}%, a 96% provision cover and an ROE of 18-20% (Q1FY27 ${Q1.roe}%). Five years ago GNPA was 7.8% and ROE ~5%. Advances grow ~17% a year; we forecast EPS growth of ~8% a year over FY26-29E as margins and recoveries come off their FY26-27 peak and ECL starts.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n2x(fwdPbNow)} our FY28E book and ${n1(price / F.eps[1])}x FY28E EPS, well above KVB's own ${n2x(MX.exact21)} median forward P/B since 2021 but close to its ${n2x(MX.exact24)} median since Apr-2024. The house rule (${pbMult}x Sep-28E book) gives {{dcf.tp|inr}} ({{dcf.upside|chg}}); the post-Apr-2024 window gives ₹${n0(postTp)} (${pc(postUp)}, a HOLD); the street median is ₹${n0(tpMed)}. Intrinsic value is in between: justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}; the price implies a ~{{dcf.impliedRoe|pct0}} ROE for ever.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['NIM holds near 4% through FY27 (vs the 3.7-3.8% guide)', 'Medium', 'Q2FY27 margin; fixed-rate share of loans (34%)'],
      ['Recoveries from written-off loans reach the ₹500-600 cr target', 'Medium', 'Quarterly recoveries (₹103 cr in Q1)'],
      ['ECL transition absorbed by existing buffers', 'Medium-High', 'Disclosure before Apr-2027; total provisions ~1.7% of advances'],
      ['A credible internal CEO successor named early', 'Medium', 'Board announcement'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Margins fall to the guide or below as rate cuts reprice loans', 'Medium-High', 'Each 10bp of yield is ~₹100 cr of NII; the bear case (−20bp) and +35bp credit cost cut FY28E EPS to ₹{{scen.bear.eps.1|n2}}'],
      ['MSME or textile/export stress in Tamil Nadu (West Asia buffer ₹163 cr)', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit`],
      ['Gold price falls sharply or RBI tightens gold-loan rules', 'Medium', '30% of loans; LTV 62% gives a cushion but growth would slow'],
      ['Deposit competition; CASA keeps sliding', 'Medium', 'CASA 27.6% (~35% in FY22); cost of funds up'],
      ['CEO succession', 'Medium', 'The turnaround is tied to the current MD & CEO, who plans to leave within ~2 years'],
      ['Mid-size bank multiples reverse their 2025-26 re-rating', 'Medium', `No sector factor: ${MX.sens[7].mult}x (₹${n0(noFactorTp)}); bear case {{scen.bear.tp|inr}}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The value we would underwrite is higher: ₹${n0(postTp)} (${postMult}x Sep-28E book, ${pc(postUp)}), a HOLD.** The rule as written averages KVB's 2021-22 multiple (a 5-9% ROE bank) with today's; we publish it because the house method requires it and flag the regime break.`,
      `**On the rule-based target we would buy below ~₹${n0(buyBelow)} and stay sellers above ~₹${n0(sellAbove)}.**`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), margins and credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit).`,
      '**Portfolio fit:** a high-quality regional bank for investors who want gold and MSME exposure with clean books; at 1.6x forward book the price already pays for most of that. Size positions for a bear case near {{scen.bear.tp|inr}}.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gross advances, Jun-2026', v: '₹1,04,680 cr', d: `+${Q1.advancesGrowth}% YoY; ${Q1.goldShare}% gold` },
      { k: 'Net NPA, Jun-2026', v: `${Q1.nnpa}%`, d: `GNPA ${Q1.gnpa}%; PCR ${Q1.pcrInclTw}%` },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: `Q1FY27 ${Q1.roe}%` },
      { k: 'Price ÷ FY28E book', v: n2x(fwdPbNow), d: `own median: ${n2x(MX.exact21)} since 2021, ${n2x(MX.exact24)} since 2024` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: `underwrite ₹${n0(postTp)} · bear {{scen.bear.tp|inr}}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Old private bank', 'A private-sector bank licensed before 1993 (Karur Vysya, City Union, Federal, South Indian), usually regional, with no controlling promoter.'],
      ['Net / gross advances', 'Loans on the balance sheet after / before provisions.'],
      ['Commercial, RAM', 'KVB\'s MSME and business-banking loans; RAM = retail, agriculture and MSME.'],
      ['Gold (jewel) loan, LTV', 'A loan secured on jewellery; loan-to-value = loan ÷ value of the gold pledged.'],
      ['CASA', 'Current and savings account deposits, the cheapest funding a bank has.'],
      ['NII, NIM', 'Net interest income = interest earned − interest paid. NIM = NII ÷ interest-earning assets (company) or ÷ average advances (our model).'],
      ['Cost of funds', 'Interest paid ÷ average deposits and borrowings.'],
      ['Cost to income', 'Operating expenses ÷ (NII + other income).'],
      ['Credit cost, slippages, SMA', 'Provisions ÷ average advances; new loans turning bad; special-mention accounts (1-90 days overdue).'],
      ['GNPA, NNPA, PCR', 'Gross / net non-performing assets (90+ days overdue); provision coverage ratio = provisions ÷ GNPA, with or without technical write-offs.'],
      ['Technical write-off, recoveries', 'A bad loan removed from the books but still pursued; cash recovered later is booked as other income.'],
      ['ECL', 'Expected-credit-loss provisioning: provisions on expected, not incurred, losses; RBI applies it to banks from 1-Apr-2027.'],
      ['CRAR, Tier-I, RWA', 'Capital ÷ risk-weighted assets; Tier-I is core capital; RWA weights loans by risk.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average shareholders\' equity.'],
      ['P/B, P/ABV, justified P/B', 'Price ÷ book per share; price ÷ book less net NPAs; (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY20': '−5%: the bank shrank its book during the bad-loan cycle; Covid at year-end.',
  'aum@FY21': '+9%.', 'aum@FY22': '+9%.',
  'aum@FY23': '+16%: growth restarts as NPAs fall.', 'aum@FY24': '+17%.',
  'aum@FY25': '+14%.', 'aum@FY26': '+17%: property loans and gold.',
  'provisions@FY18': '+85%: corporate NPAs (GNPA ₹4,450 cr, 8.8% of gross advances, by Mar-2019).',
  'provisions@FY21': '−49% as the corporate clean-up ended.',
  'provisions@FY26': 'Includes a ₹163 cr prudential provision for West Asia-exposed sectors.',
  'aum@FY27E': 'GAM: +17% (Q1 +17% YoY; guided 1-2 points above industry).',
  'provisions@FY27E': 'GAM: 0.55% of average advances; ECL from FY28E.',
  'pat@FY27E': 'GAM: margin eases toward guidance; recoveries fade.',
  'pat@Q1FY27': '+45% YoY: NII +32%, provisions ₹90 cr; ROA 2.11%.',
};

module.exports = { risks, glossary, statementNotes };
