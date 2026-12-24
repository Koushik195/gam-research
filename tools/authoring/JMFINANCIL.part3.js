// JM Financial report, part 3: one chapter per business (CACM, Private Markets, Wealth & Asset Management, Affordable Home Loans).
const X = require('./JMFINANCIL.ctx');
const { C, SG, SP, n0, n1, n2, ROE, book, jpbPm, jpbHl, feeMult, hfcPb, hfcRoe } = X;
const A3 = SG.annual, Q3 = SG.quarterly, yrs = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const ser = (k, f) => [...A3.map(r => r[k] ?? null), ...f];
const PMX = C.privateMarkets, HL = C.homeLoans;

const cacm = {
  id: 'cacm', nav: 'Investment banking (CACM)', kicker: 'Segment', title: 'Corporate Advisory and Capital Markets: high-return, deal-driven, and in a slow patch',
  blocks: [
    { p: 'CACM is the investment bank and institutional equities house. Revenue grew from ₹592 cr (FY24) to ₹946 cr (FY26) and operating PAT from ₹242 cr to ₹347 cr, on capital of only ₹829 cr (segment ROE 47% in FY26 against 77% in FY24 and 68% in FY25). The reported margin fell from 55% to 48% as the team was expanded. Q1FY27 was weak: net revenue ₹115 cr (−37% YoY), PAT ₹32 cr, because "lack of primary issuances" (CFO, Q1 call). Management says July transaction revenue improved, the pipeline is 60 filed IPOs aggregating to ~₹1.5 lakh crore (Q1 deck) and the business needs "a clear 7 to 8 months visibility" to push deals through (Q4FY26 call, 1-Jun-2026).' },
    { pair: [
      { type: 'column', title: 'CACM profit: ₹242 cr to ₹347 cr, a dip in FY27E', unit: 'Operating PAT (₹ crore); FY27-29E GAM', x: yrs, series: [{ name: 'CACM PAT', values: ser('cacmPat', SP.cacm), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.11; GAM estimates' },
      { type: 'column', title: 'Quarterly: Q1FY27 the weakest in two years', unit: 'CACM revenue and PAT (₹ crore)', x: Q3.map(q => q.q), series: [{ name: 'Revenue', values: Q3.map(q => q.cacmRev), fmt: 'num' }, { name: 'PAT', values: Q3.map(q => q.cacmPat), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.22' },
    ] },
    { callout: `**Our view:** this is JM's best business and the reason the stock deserves more than book. We assume ₹${SP.cacm[0]} cr in FY27E (Q1 ₹32 cr plus ~₹80 cr a quarter as issuance recovers), ₹${SP.cacm[1]} cr and ₹${SP.cacm[2]} cr after: roughly the FY26 level, not a boom. If the IPO window stays shut through FY28, profit could be half that.` },
  ],
};

const pm = {
  id: 'private-markets', nav: 'Private Markets (credit & ARC)', kicker: 'Segment', title: 'Private Markets: the wholesale book has shrunk by 60%; what is left earns ~8% in a normal year',
  blocks: [
    { p: `Private Markets holds 61% of the group's capital (₹6,814 cr at Jun-2026 incl. the ARC's minority). It is three things: (1) private credit: standard loans of ₹4,045 cr (bespoke incl. loans against shares, real estate, and a non-core MSME and "FIF" book that management expects to "substantially run down in the next 12 months"), yield ~14%; (2) distressed credit through the ARC: security receipts and related investments; (3) investments in JM's own PE funds, REITs, AIFs and liquid funds. Net NPA was ₹130 cr. Segment gross debt to equity fell from 1.9x (FY24) to 0.8x (Q1 deck p.14).` },
    { exhibit: { type: 'table', title: 'Private Markets balance sheet (₹ crore, management estimates)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Standard loans', ...['FY24', 'FY25', 'FY26', 'Q1FY27'].map(k => n0(PMX.standardLoans[k]))],
      ['Net NPA', ...['FY24', 'FY25', 'FY26', 'Q1FY27'].map(k => n0(PMX.netNpa[k]))],
      ['Investments (incl. distressed credit)', ...['FY24', 'FY25', 'FY26', 'Q1FY27'].map(k => n0(PMX.investmentsInclDistressed[k]))],
      ['Borrowing', ...['FY24', 'FY25', 'FY26', 'Q1FY27'].map(k => n0(PMX.borrowing[k]))],
      ['Net worth (incl. NCI)', ...['FY24', 'FY25', 'FY26', 'Q1FY27'].map(k => n0(PMX.netWorthInclNci[k]))],
      ['Gross debt ÷ equity (x)', ...['FY24', 'FY25', 'FY26', 'Q1FY27'].map(k => n1(PMX.grossDe[k]))],
    ], source: 'Q1FY27 deck p.14; Q4FY26 deck p.15' } },
    { pair: [
      { type: 'column', title: 'Segment PAT: a loss, then ₹151 cr, then ₹543 cr (with write-backs)', unit: 'Operating PAT after NCI (₹ crore); FY27-29E GAM', x: yrs, series: [{ name: 'Private Markets PAT', values: ser('pmPat', SP.pm), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.12; GAM estimates' },
      { type: 'column', title: 'Q1FY27 PAT ₹228 cr: strong ARC resolutions, ₹79 cr to minorities', unit: 'Private Markets revenue and PAT (₹ crore)', x: Q3.map(q => q.q), series: [{ name: 'Revenue', values: Q3.map(q => q.pmRev), fmt: 'num' }, { name: 'PAT after NCI', values: Q3.map(q => q.pmPat), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.22-23' },
    ] },
    { p: `FY26's ₹543 cr was helped by ₹258 cr of impairment write-backs (segment table, Q1 deck p.23); FY25 earned ₹151 cr after provisions. The ARC is lumpy: management guided ₹250-300 cr of recoveries in each of FY26-28 (Q4 call; FY26 over ₹270 cr). Q1FY27 gross resolutions were over ₹2,000 cr (group share of cash flows over ₹1,200 cr), and management says "2 or 3 large resolutions" from the pre-COVID book are still pending (Q1 call). We model ₹${SP.pm[0]} / ${SP.pm[1]} / ${SP.pm[2]} cr for FY27-29E: a ROE of ~${n1(ROE.pm.base)}% on a book of ~₹${n0(book.pm)} cr.` },
    { callout: `**Our view:** the clean-up is real (standard loans −60%, leverage 0.8x), but the business still earns well below a 13.7% cost of equity in an average year. Valued on returns (ROE ÷ cost of equity, no growth because capital is being released, not reinvested) it is worth ${n2(jpbPm(ROE.pm.base))}x book. The upside case is that the ARC keeps delivering quarters like Q1FY27; the risk is another FY24-style write-down, now borne almost fully by JM's shareholders.` },
  ],
};

const wealth = {
  id: 'wealth', nav: 'Wealth & asset management', kicker: 'Segment', title: 'Wealth and Asset Management: hiring done, profits not yet there; the mutual fund still loses money',
  blocks: [
    { p: 'Wealth revenue grew from ₹1,022 cr (FY24) to ₹1,403 cr (FY26) and PAT from ₹65 cr to ₹132 cr. In FY26 the sales and wealth RM headcount rose 30% to 1,046 (RMs +61%), and recurring AUM grew at a 23% CAGR over FY24-26 (Q4FY26 deck). In Q1FY27 PAT fell to ₹19 cr (₹43 cr a year earlier) with market volatility; recurring AUM was ₹33,394 cr (+7% YoY) and the loan/MTF book ₹2,417 cr (+43%). Management: "Major recruitment phase is over" (Q1 deck, RM headcount now 1,004). The asset manager (59.5% owned) has ₹13,205 cr average MF AUM, SIP book down to ₹90 cr a month from ₹120 cr, and lost ₹5 cr in Q1 after minorities.' },
    { pair: [
      { type: 'column', title: 'Wealth PAT: doubled FY24-26, weak start to FY27', unit: 'Operating PAT (₹ crore); FY27-29E GAM', x: yrs, series: [{ name: 'Wealth PAT', values: ser('wmPat', SP.wm), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.14; GAM estimates' },
      { type: 'column', title: 'Wealth loans +43% YoY; recurring AUM +7%', unit: '₹ crore', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Loans', values: C.quarterlyKpis.map(q => q.wealthLoans), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.15; Q4FY26 press release' },
    ] },
    { callout: `**Our view:** we assume wealth PAT of ₹${SP.wm[0]} / ${SP.wm[1]} / ${SP.wm[2]} cr (FY27-29E) as RMs mature, and the AMC breaking even by FY29E. Wealth earned a 12% ROE in FY26: listed wealth managers earn 14-47% (360 ONE, Nuvama, Anand Rathi). That gap is why we value JM's fee businesses at JM's own multiple (${feeMult.base}x), not at the wealth managers' ~${n1(X.setPeNow)}x.` },
  ],
};

const homeLoans = {
  id: 'home-loans', nav: 'Affordable home loans', kicker: 'Segment', title: 'Affordable home loans: clean and growing 28%, but a single-digit ROE so far',
  blocks: [
    { p: `JM Financial Home Loans lends ~₹10 lakh on average (LTV 59%) to salaried (42%) and self-employed (58%) buyers through 151 branches. AUM grew from ₹942 cr (FY22) to ₹3,460 cr (FY26) and ₹3,715 cr at Jun-2026 (+28% YoY); Q1 disbursements +87% YoY. GNPA 0.75%, NNPA 0.50%; collection efficiency ~99%. Yield 13.1%, cost of funds 8.4%; PBT was 3.0% of assets in Q1. PAT ₹74-76 cr in FY26 on ₹833 cr of capital: ~9% ROE, against ${n1(hfcRoe)}% for the median listed affordable lender (Aavas, Home First, Aptus).` },
    { pair: [
      { type: 'column', title: 'AUM almost quadrupled in four years', unit: 'AUM at March (₹ crore); Q1FY27 at June', x: Object.keys(HL.aum), series: [{ name: 'AUM', values: Object.values(HL.aum), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.19-21' },
      { type: 'column', title: 'PAT: ₹24 cr to ₹74 cr in two years', unit: 'Operating PAT (₹ crore); FY27-29E GAM', x: yrs, series: [{ name: 'Home-loan PAT', values: ser('hlPat', SP.hl), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.18; GAM estimates' },
    ] },
    { callout: `**Our view:** a good small business. We value it at ${n2(jpbHl(ROE.hl.base))}x book (justified P/B at the 14% ROE listed peers earn at scale). Two market prices are higher: Bajaj Life paid ₹65.5 cr for ~2.1% in Aug-2025, "a benchmark valuation of ~₹3,100 crore" (AR FY26), ~3.7x the segment's capital; listed peers trade at ~${n1(hfcPb)}x book. Using either would add ₹15-25 a share (valuation chapter): the single largest swing in our sum of the parts.` },
  ],
};

module.exports = { cacm, pm, wealth, homeLoans };
