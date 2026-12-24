// Aavas Financiers report, part 4b: leadership change and the NHB review, moat, Q1FY27 and guidance, earnings quality.
const X = require('./AAVAS.ctx');
const { C, F, fin, n0, n1, n2, pc, Q1, G27, GV, hi26, pxJun, price } = X;
const NHB = GV.nhbAudit, F26 = C.fy26;

const leadership = {
  id: 'leadership', nav: 'Management exits & NHB review', kicker: 'The 2026 shock', title: 'Four senior exits in three months, a rating watch and an NHB penalty: what we know and what we do not',
  blocks: [
    { p: 'Between April and July 2026 Aavas lost most of its senior team, and the regulator that supervises it (and lends to it) ran an audit of its refinance borrowings. The facts as disclosed, in order:' },
    { exhibit: { type: 'table', title: 'What happened (company disclosures as reported by CareEdge and ICRA)', head: ['Date', 'Event', 'Source wording'], wide: [2], rows: [
      ['20-Apr-2026', 'MD & CEO Sachinderpal Singh Bhinder resigns; Manu Yashpal Singh appointed MD & CEO from 21-Apr-2026 (subject to RBI approval)', '"citing personal and professional commitments" (CareEdge)'],
      ['1-May-2026', 'Chief Business Officer resigns; Ripudaman Bandral (Chief Credit Officer) becomes CBO from 2-May', 'same'],
      ['Jun-2026', 'Media articles about NHB\'s refinance audit; the company replies on 22-Jun-2026', 'Aavas "strongly refuted the assertions and insinuations contained in the media articles" and said they were "not an accurate characterisation of the Company\'s engagement with NHB"'],
      ['By 30-Jun-2026', 'CFO Ghanshyam Rawat and CRO Ashutosh Atre resign; Ghanshyam Gupta (interim CFO) and Punit Agarwal (interim CRO) appointed', 'CareEdge, 1-Jul-2026'],
      ['30-Jun / 1-Jul-2026', 'ICRA and CARE place the AA ratings on watch with developing implications', '"following multiple changes in the senior leadership team and ongoing thematic refinance audit by the National Housing Bank"'],
      ['18-Sep-2026', 'NHB, as refinance provider, levies penal charges and asks for repayment of some refinance', '"levied penal charges of ₹1.09 crore and has also directed it to repay refinance facilities aggregating to approximately ₹12.24 crore"'],
      ['28-Sep-2026', 'RBI approval for Manu Singh as MD & CEO received; CFO and CRO still interim; CARE keeps the watch', '"stability and sustenance of business growth will be a key monitorable"'],
    ], source: 'CareEdge press releases (1-Jul-2026, 28-Sep-2026); ICRA rationale (30-Jun-2026); Annual Report FY2025-26 (directors\' report)' } },
    { p: `**What it costs in money:** almost nothing. ₹1.09 cr is 0.2% of FY26 profit; ₹12.24 cr of refinance to repay is 0.08% of borrowings and will be replaced with other funding at a slightly higher rate. **What it costs in confidence:** a lot. The stock fell from ₹${n0(hi26[1])} (${X.shortDate(hi26[0])}) to ₹${n0(price)}, the ratings are on watch, and the finance and risk functions are run by interim heads. **What we do not know:** what NHB's audit found (the disclosure gives the penalty, not the findings); whether the exits were related to it (the company gives personal reasons, and we have no evidence otherwise); and whether NHB or the RBI will take further steps. We do not assume any wrongdoing. Our inference is that a new CEO arriving in April under a new owner is consistent with a planned change at the top, and that the CFO and CRO exits came while the audit was open.` },
    { callout: '**How we treat it:** governance AMBER, not RED, because the money is small, the company disclosed and the new CEO is approved; we add 0.1 to the beta (cost of equity 13.1%) and show the post-watch valuation as the value we would underwrite. A second regulatory action, a rating downgrade or a further senior exit would move us to RED.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real underwriting edge in a crowded market; scale and cost are not advantages',
  blocks: [
    { verdicts: [
      ['Underwriting of informal incomes', 'Strong', 'Fourteen years of in-house cash-flow assessment; GNPA ~1.0-1.2%, lifetime write-offs ~12bp; credit cost 10-45bp of assets every year.', 'The core edge: hard to replicate quickly, proven through Covid.'],
      ['Distribution depth', 'Moderate', '440 branches, 80%+ in Tier 3+ towns, contiguous expansion; but loan volumes were flat in FY26.', 'Reach is there; productivity is not.'],
      ['Cost position', 'Weak', 'Opex ~3.3-3.5% of assets, cost-to-income 43-46%: the highest among affordable HFCs.', 'The price of the underwriting model.'],
      ['Funding', 'Moderate', 'AA (on watch), 35+ lenders, NHB refinance, ADB and assignment; cost ~7.6%.', 'Good for its rating; no advantage over AAA or deposit-funded rivals.'],
      ['Pricing power', 'Weak', 'Spread falling below 5% on competition; PLR cut 25bp in 2026.', 'Price-taker in its markets.'],
      ['Brand and customer stickiness', 'Moderate', 'Repayment rate 16-19% a year; balance-transfer outflow "less than our guidance" (Q4 call).', 'Low-income borrowers rarely refinance, which protects yields.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'Company presentations and calls; CareEdge; GAM Research' },
    { callout: '**Honest verdict:** Aavas has a narrow moat in credit: it knows how to lend to people others cannot score and get paid back. It does not have a cost or pricing moat, and competitors are copying the model. The moat protects ROA from losses, not from competition, which is why we expect returns to stay at 13-15%, not rise.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: disbursement +41%, PAT +23%, cost-to-income down 254bp; FY27 guidance AUM +17-18%',
  blocks: [
    { p: `Q1FY27 (Apr-Jun 2026), the new CEO's first full quarter: AUM +${Q1.aumGrowth}% to ₹${n0(Q1.aum)} cr; disbursement +${Q1.disbursementGrowth}% to ₹${n0(Q1.disbursement)} cr (June above ₹600 cr); net total income +${Q1.ntiGrowth}%; opex only +${Q1.opexGrowth}%, so cost-to-income fell to ${Q1.costToIncome}%; credit cost ~24bp; PAT +23% to ₹${n1(Q1.pat)} cr; ROA ${Q1.roa}%, ROE ${Q1.roe}%. Two caveats: the base (Q1FY26) was weak after a one-time change in disbursement recognition, and the spread fell to ${Q1.spread}% after the June rate cut.` },
    { exhibit: { type: 'table', title: 'FY27 guidance vs Q1 and our forecast', head: ['Metric', 'Guidance (May and Jul 2026)', 'Q1FY27 actual', 'GAM FY27E'], wide: [1], rows: [
      ['AUM growth', G27.aumGrowth, `${Q1.aumGrowth}% YoY`, '{{F.aumGrowth.0|pct}}'],
      ['Disbursement growth', G27.disbursementGrowth, `${Q1.disbursementGrowth}% YoY`, 'n.m. (we model AUM)'],
      ['Spread', G27.spread, `${Q1.spread}%`, 'yield ÷ AUM −17bp; cost of funds −10bp'],
      ['Credit cost', G27.creditCost, '~24bp (company)', '{{F.creditCost.0|n2}}% of avg AUM (~27bp of loans)'],
      ['Opex to AUM', G27.opexToAum, `${Q1.opexToTa}% of assets`, '{{F.opexPct.0|pct}} of avg AUM'],
      ['ROA / ROE', G27.roaRoe, `${Q1.roa}% / ${Q1.roe}%`, '{{F.roa.0|pct}} / {{F.roe.0|pct}}'],
    ], source: 'Q1FY27 and Q4FY26 calls and presentations; GAM estimates' } },
    { callout: '**Our read:** the quarter was good and the guidance is achievable, but the track record is mixed: FY26 growth was below plan, and this management team has one quarter of history. We sit in the middle of guidance, below the medium-term aim.' },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audits; assignment gains and ESOP costs need watching',
  blocks: [
    { p: 'We rate accounting **AMBER**, leaning green. The joint statutory auditors (M S K A & Associates and Borkar & Muzumdar) gave an unmodified opinion for FY26; products are simple; provisions follow Ind AS expected-loss rules. Three points deserve attention:' },
    { bullets: [
      `**Up-front gains on loans sold.** When Aavas assigns a pool and keeps the excess interest, Ind AS books the present value of that spread at once. Net gain on derecognition was ₹${n0(F26.derecognitionGain)} cr in FY26 (₹46 cr in FY25), ~10% of pre-tax profit; the net-worth bridge shows ₹442 cr of such gains carried in book value (Mar-26). A slowdown in assignments would dent reported profit.`,
      '**ESOP and PSOP costs.** CVC\'s retention plans added ₹33.7 cr of share-based cost in FY26 (₹12.8 cr in FY25), inside opex: ex-ESOP cost-to-income was 42.5% vs 44.7% reported.',
      '**Stage 3 definition.** Gross Stage 3 includes loans up to 90 days overdue that are classed NPA under the RBI\'s Nov-2021 harmonisation; RBI rules on repossessed assets were "under evaluation" (Q1 call).',
    ] },
    { exhibit: { type: 'table', title: 'Tie-out: company vs Screener / our model (FY26, ₹ crore)', head: ['Line', 'Company', 'Screener / our model', 'Gap and why'], wide: [3], rows: [
      ['Total income', '2,685', '{{fin.sales.11|num}}', 'Rounding'],
      ['Interest expense', '1,105', '{{fin.interest.11|num}}', 'Screener puts ~₹10 cr of finance charges in expenses'],
      ['Fees, other income and assignment gains', '224', '{{fin.feeIncome.11|num}}', 'From the company (history input)'],
      ['Operating expenses (incl. depreciation)', '706', '{{fin.opex.11|num}}', 'Finance charges moved into opex by Screener'],
      ['Credit costs', '34', '{{fin.provisions.11|num}}', 'From the company (history input)'],
      ['Profit before tax', '840', '{{fin.pbt.11|num}}', 'Ties'],
      ['Net profit', '655', '{{fin.pat.11|num}}', 'Ties'],
    ], source: 'Q4FY26 presentation p30, p35; Screener.in (standalone); GAM Research' } },
  ],
};

module.exports = { leadership, moat, guidance, earningsQuality };
