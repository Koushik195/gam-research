// Five-Star Business Finance report, part 4b: competitive advantage scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./FIVESTAR.ctx');
const { C, F, V, n0, n1, n2, Q1, GD } = X;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real, local and labour-intensive; FY26 showed it is not immune to other lenders\' mistakes',
  blocks: [
    { p: `A lender's moat shows up as returns that stay above its cost of capital through a cycle. Five-Star's ROE has been 13.9-18.7% in every year since FY20, through Covid and through FY26, against our ${n1(V.ke)}% cost of equity, and its full-year ROA on AUM never fell below 8.7% (8.1% in Q1FY27). We test where the edge comes from.` },
    { verdicts: [
      ['Underwriting informal incomes', 'Advantage', 'Twenty years of in-house, two-visit, cash-flow-proxy underwriting; loss rates of 0.3-0.8% of AUM in FY23-25 on borrowers with no documents.', 'Hard to copy quickly; skill sits in people, who can be hired away (opex +21% YoY on retention pay).'],
      ['Self-occupied house as collateral', 'Advantage', 'Registered mortgage on every loan; write-offs described as "technical", with rising recoveries.', 'Keeps loss given default low even when delinquency rises (FY26).'],
      ['Pricing', 'Advantage', 'Yield ~22.5% vs ~9% funding; few formal lenders compete for these borrowers at this ticket.', 'Eroding slowly: rate cut in Oct-2024; larger tickets carry lower yields.'],
      ['Capital and funding', 'Advantage', 'CRAR ~52%, debt 1.0x equity, AA- ratings, positive ALM gaps.', 'Survives any plausible cycle; the cost is a lower ROE.'],
      ['Concentration', 'Disadvantage', 'One product; four southern states 88% of AUM.', 'A regional shock hits the whole book (FY26).'],
      ['Cost to serve', 'Disadvantage', 'Opex ~6.6-7.3% of AUM; 14,497 staff for ~5 lakh loans.', 'The price of the model; operating leverage only from FY28 (management).'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Company presentations, calls and annual reports; GAM Research' },
    { callout: '**Honest verdict:** Five-Star has a genuine, narrow-to-moderate moat in a niche: it earns an ROA few lenders anywhere can match, and it stayed well above its cost of equity even in its worst year. FY26 showed the limits: when other lenders over-lend to its customers, its delinquencies rise too. The collateral protects the loss, not the growth or the multiple.' },
  ],
};

const g = k => GD.find(x => x.item === k).text;
const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: record disbursements and lower delinquency, but GNPA still rising and ROE down to 14.5%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['AUM (₹ cr)', n0(Q1.aum), `+${n1(Q1.aumGrowth)}%`, `+${n1(Q1.aumGrowthQoQ)}% QoQ, best since FY25`],
      ['Disbursements (₹ cr)', n0(Q1.disbursements), `+${Q1.disbursementGrowth}%`, `Record; June ₹${Q1.juneDisbursement} cr`],
      ['Net interest income (₹ cr)', n0(Q1.nii), `+${n1(Q1.niiGrowth)}%`, `NIM ${Q1.nimCo}% of AUM; cost of funds ${Q1.cofCo}%`],
      ['Operating expenses (₹ cr)', n0(Q1.opex), `+${Q1.opexGrowth}%`, 'Retention pay and the collections vertical'],
      ['Credit cost (₹ cr)', n0(Q1.creditCost), '+29%', `${Q1.creditCostCo}% of AUM (1.88% in Q4FY26)`],
      ['Net profit (₹ cr)', n0(Q1.pat), `+${n1(Q1.patGrowth)}%`, `ROA ${Q1.roaAum}% of AUM, ROE ${Q1.roe}%`],
      ['Gross / net Stage 3', `${Q1.gnpa}% / ${Q1.nnpa}%`, '+1.00pp / +0.85pp', `Stage 3 cover ${Q1.pcrStage3}%; 30+ DPD ${Q1.dpd30}% (12.69% in Mar)`],
    ], source: 'Q1FY27 press release and presentation (25-Jul-2026); Q1FY27 call (27-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management guided (as of 30-Sep-2026)', head: ['Item', 'Guidance', 'Our assumption'], wide: [1, 2], rows: [
      ['AUM growth', g('AUM growth FY27'), `${F.aumGrowth.map(v => n0(v)).join(' / ')}% FY27-29E`],
      ['Credit cost', g('Credit cost'), `${F.creditCost.map(n2).join(' / ')}% of average AUM`],
      ['Asset quality', g('Asset quality'), 'Not modelled stage-wise (engine limit); credit cost carries it'],
      ['Yield and funding', g('Yield and funding'), 'Yield −0.75pp in FY27E then −0.1pp, −0.05pp; cost of funds 8.70-8.75% (our basis)'],
      ['Opex', g('Opex'), `${F.opexPct.map(n2).join(' / ')}% of average AUM`],
      ['Returns', g('Returns and leverage'), `ROA on assets {{F.roa.0|pct}}-{{F.roa.2|pct}}; ROE {{F.roe.0|pct}}-{{F.roe.2|pct}}`],
      ['New product', g('New product'), 'Not in our numbers'],
    ], source: 'Q1FY27 call (transcript filed 31-Jul-2026); Q4FY26 call (06-May-2026); GAM Research' } },
    { callout: '**Our read:** the quarter turned the story from "how bad" to "how fast". But the turn is in flows (slippage, x-bucket, 30+ DPD), not yet in the stock of bad loans or in ROE. Management has been right about collections since Q4FY26; the test of its 20% growth call is Q2-Q3FY27.' },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: simple accounts and clean audits; watch the run-down in provision cover',
  blocks: [
    { verdicts: [
      ['Audit', 'Clean', 'Deloitte Haskins & Sells, unmodified opinion; external and in-house internal audit; "multiple RBI inspections with NIL divergences".', 'No flag.'],
      ['Provisioning', 'Watch', 'Stage 3 cover 50.0% (Jun-25) → 40.1% (Jun-26); Stage 1-2 cover cut too; total ECL held at ~1.8% of AUM, the level management targets.', 'Credit cost in FY26-27 is flattered relative to a constant-cover policy.'],
      ['Write-offs', 'Watch', '~₹160 cr in FY26; ₹225-250 cr guided in FY27; "technical" write-offs for tax and to show "the appropriate level of NPAs".', 'Recoveries go through other income (₹17 cr in FY26).'],
      ['Income recognition', 'Clean', 'Interest on loans 94% of revenue from operations; fees, deposit interest and liquid-fund gains the rest; no ARC sales (management).', 'No one-offs in profit.'],
      ['Related parties', 'Clean', 'No subsidiaries; no material related-party business beyond KMP pay and the 2024 warrants.', 'No flag.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Earnings-quality checks', source: 'Annual Report FY2025-26; Q1FY27 presentation p14, p30; Q1FY27 call' },
    { callout: `**Our view:** GREEN on accounting. The one judgement to watch is cover: had Stage 3 cover stayed at 50%, Jun-2026 provisions would have been ~₹${n0(4752 * 0.5 / 10 - 191)} cr higher (~${n0((4752 * 0.5 / 10 - 191) / 1099 * 100)}% of FY26 profit). That is a one-time cost if it is ever rebuilt, not a recurring one.` },
  ],
};

module.exports = { moat, guidance, earningsQuality };
