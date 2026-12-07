// Vodafone Idea report, part 3: subscribers and ARPU (the revenue build), funding and government dues, moat.
const X = require('./IDEA.ctx');
const { C, F, QS, Q1, Q1Y, bld, n0, n1, cashEb, WARRANT } = X;
const r0 = v => Math.round(v);
const sumC = cashEb.reduce((s, v) => s + v, 0), capex3 = F.capex.reduce((s, v) => s + v, 0);
const SU = { spectrum: 49000, debtSvc: 5500, mgmtCash: 60000, bank: 35000, clamTax: 10000, open: 3715 };
const ourSources = sumC + SU.open + WARRANT + SU.clamTax, uses = capex3 + SU.spectrum + SU.debtSvc;

const subs = {
  id: 'subs', nav: 'Subscribers & ARPU', kicker: 'Revenue engine', title: `Subscribers have stopped falling and ARPU rises 2-3% a quarter: revenue +6% without a tariff increase`,
  blocks: [
    { p: `Revenue is subscribers × ARPU. Subscribers fell from ${n1(QS[0].subs)} mn (Jun-2024) to ${n1(QS[QS.length - 2].subs)} mn (Mar-2026) as customers left for better 4G/5G coverage; the first net additions since the merger came in Feb-Mar 2026 and Q1FY27 (${n1(Q1.subs)} mn), led by postpaid and M2M (analysts noted prepaid ex-M2M still dipped). ARPU did the work: customer ARPU rose from ₹${QS[0].arpu} to ₹${Q1.arpu} in eight quarters (+${Math.round((Q1.arpu / QS[0].arpu - 1) * 100)}%), first from the Jul-2024 tariff increase, then from customers moving from 2G to 4G and to unlimited plans (3-4% of customers upgrade each quarter, CEO, 11-Aug-2026).` },
    { exhibit: { type: 'table', title: 'Operating KPIs, Q1FY25 to Q1FY27', head: ['', ...QS.map(q => q.q)], rows: [
      ['Subscribers (mn)', ...QS.map(q => n1(q.subs))], ['4G/5G subscribers (mn)', ...QS.map(q => n1(q.subs4g))], ['Customer ARPU (₹)', ...QS.map(q => q.arpu)],
      ['Broadband sites (\'000)', ...QS.map(q => q.sites)], ['Data (PB/day)', ...QS.map(q => n1(q.data))], ['Revenue (₹ cr)', ...QS.map(q => n0(q.sales))],
      ['EBITDA (₹ cr)', ...QS.map(q => n0(q.ebitda))], ['Cash EBITDA (₹ cr)', ...QS.map(q => n0(q.cashEbitda))],
    ], source: 'Investor presentation Sep-2026 p.17 (company filings)' } },
    { exhibit: { type: 'table', title: 'Our revenue build (FY27-29E)', head: ['', ...F.years], rows: [
      ['Average subscribers (mn)', ...bld.map(r => n1(r.subs))], ['Blended revenue per user (₹ a month, all revenue)', ...bld.map(r => n1(r.rpu))],
      ['Revenue = subscribers × revenue per user × 12 (₹ cr)', ...bld.map(r => n0(r.rev))], ['Growth', ...F.salesGrowth.map(v => X.pc1(v))],
    ], source: 'GAM estimates. FY26: 195.5 mn average subscribers, ₹191 a month blended. Tariff increase of ~10% assumed from mid-FY28 (half in FY28E, half in FY29E).' } },
    { callout: `**Our view:** we assume ARPU-led growth of ~7% in FY27E, as in Q1, and ~10-11% in FY28-29E only because we assume an industry tariff increase from mid-FY28. That is a real assumption, not a given: by 30-Sep-2026 no operator had announced one, and Jio's Aug-2026 "Prime" offer lets its members keep their plans until 5-Sep-2027. Without it (our build has ~3.5% from tariffs in FY28E and ~4% in FY29E), FY29E revenue would be ~₹${n0(F.sales[2] / 1.0764)} cr and EBITDA ~₹${n0(F.ebitda[2] - (F.sales[2] - F.sales[2] / 1.0764) * 0.9)} cr (90% of the lost revenue falls through), ~₹${n1((F.sales[2] - F.sales[2] / 1.0764) * 0.9 * X.MULT.base / X.shares)} a share at our multiple.` },
  ],
};

const funding = {
  id: 'funding', nav: 'Funding & government dues', kicker: 'Funding', title: 'The funding plan needs cash EBITDA to triple; on our numbers it reaches ~1.6x and a gap remains even with the bank loan',
  blocks: [
    { p: `The moratorium on government dues ended in Sep-2025. Spectrum instalments now rise steeply: ~₹7,000 cr in FY27, ~₹15,000 cr in FY28 and ~₹27,000 cr in FY29 (CFO, 18-May-2026), as the 2014 and 2015 auction balances (₹21,140 cr and ₹49,326 cr) fall due in equal instalments from 2028. AGR, by contrast, is now small until FY36 (₹124 cr a year to FY31, ₹100 cr a year FY32-35) and then ₹10,608 cr a year to FY41. Bank funding is the swing factor: the SBI-led consortium (PSU banks, private banks and foreign banks; ₹25,000 cr funded plus ₹10,000 cr non-fund) had not closed by 30-Sep-2026; a first tranche of ₹6,400 cr (incl. ₹1,183 cr of warrant money) came from ECBs and Indian private banks. ${C.ratings}` },
    { exhibit: { type: 'table', title: 'Three-year sources and uses, FY27-FY29 (₹ crore)', head: ['', 'Management (18-May-2026)', 'GAM'], rows: [
      ['Capex', '45,000', n0(capex3)],
      ['Spectrum instalments to DoT', '49,000', '49,000 (company schedule)'],
      ['Debt service (approx.)', '5,000-6,000', n0(SU.debtSvc)],
      { hl: true, cells: ['**Uses**', '**~1,00,000**', `**${n0(uses)}**`] },
      ['Cash EBITDA (after lease rentals)', '~60,000 (3x by FY29)', `${n0(sumC)} (${cashEb.map(v => n0(v)).join(' / ')})`],
      ['Bank debt and rolling LC facilities', '35,000', 'Not closed on 30-Sep-2026'],
      ['CLAM settlement and income-tax refunds', '~10,000', n0(SU.clamTax)],
      ['Opening cash (Mar-26) and ABG warrants', '3,500+ and promoter money "on top"', `${n0(SU.open)} + ${n0(WARRANT)}`],
      { hl: true, cells: ['**Gap before new bank debt**', '**None (plan includes it)**', `**${n0(uses - ourSources)}**`] },
    ], source: 'Q4FY26 call (CFO, 18-May-2026); AR FY26 note 23(D); GAM estimates (cash EBITDA = our EBITDA less lease rentals scaled from FY26\'s ₹9,786 cr)' } },
    { callout: `**So what:** with the ₹35,000 cr of bank facilities, our numbers leave a gap of ~₹${n0(Math.max(0, uses - ourSources - SU.bank))} cr over three years; without them, ~₹${n0(uses - ourSources)} cr. Either way Vi stays dependent on lenders and the government: the realistic options are a tariff increase, more promoter equity, or asking DoT to defer or convert the FY29-FY31 spectrum instalments, as it did in 2021, 2023 and 2025. In our model the gap shows up as rising net debt (₹${n0(-F.treasury[0])} cr at Mar-27E to ₹${n0(-F.treasury[2])} cr at Mar-29E).` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: spectrum and a large base, but no edge over Jio or Airtel',
  blocks: [
    { verdicts: [
      ['Scale and customers', 'Moderate', `${n1(Q1.subs)} mn customers; 32-33% revenue share in Mumbai and Kerala, 21-27% in Gujarat, Haryana, Maharashtra, Delhi, Kolkata, UP West; single digits in Bihar, Assam, Odisha, the North East.`, 'Sub-scale against two rivals each roughly twice its size.'],
      ['Network', 'Weak, improving', '4G coverage 87% (Jun-2026) after ~15,600 sites in a year; 5G only from Mar-2025; churn ~4% a month.', 'Catching up; the gap explains five years of customer losses.'],
      ['Spectrum', 'Moderate', '~8,030 MHz incl. mid-band 5G in 17 circles and mmWave in 16; renewals due from 2030 need capital (HSBC).', 'Enough to compete in its 17 priority circles.'],
      ['Pricing power', 'None', 'Follows Jio and Airtel on tariffs; cannot lead an increase.', 'Margins depend on rivals\' decisions.'],
      ['Balance sheet', 'Weak', '₹1.93 lakh cr of borrowings, negative net worth; bank loan not closed.', 'Limits investment; every rescue dilutes.'],
      ['State support', 'Strong', 'Government 49% holder; conversions and AGR relief.', 'Lowers bankruptcy risk; does not create returns.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Sep-2026 presentation; Q4FY26 and Q1FY27 calls; Business Today (HSBC, 10-Sep-2026)' },
    { callout: '**Honest verdict:** there is no moat. Vi is the weakest of three operators in a market where the stronger two set prices and out-invest it. Its value is the option on industry pricing plus the policy interest in keeping three operators, and the state has shown it will support the company, not necessarily its minority shareholders.' },
  ],
};

module.exports = { subs, funding, moat };
