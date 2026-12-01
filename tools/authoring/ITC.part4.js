// ITC report, part 4: moat scorecard, Q1FY27 and outlook, earnings quality, ownership, governance.
const X = require('./ITC.ctx');
const { C, D, Q, n0, n1, pc, qq } = X;
const q1 = C.q1fy27, qi = Q.labels.indexOf('Q1FY27');

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat scorecard: the cigarette franchise is as strong as ever; what changed is how much of it the state takes',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Strength', 'Evidence and caveats'], wide: [2], rows: D.moat, source: 'GAM Research from company filings and broker notes' } },
    { callout: '**Verdict:** a wide moat in cigarettes (share, brands, distribution, leaf integration) with a regulator who can reprice it overnight. In FMCG-Others ITC has brands and reach but not yet pricing power or peer-level margins: a narrow moat at best. Paper and agri are good operations in commodity markets. The Feb-2026 tax change did not weaken ITC against Godfrey Phillips or VST; it weakened the legal industry against illicit packs.' },
  ],
};

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: cigarette EBIT −35% on a ~5% volume fall; FMCG and paper up; agri hit by West Asia',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY'], rows: [
      ['Consolidated net revenue', n0(q1.consolidated.netRevenue), '21,304', '−11.0%'],
      ['Consolidated EBITDA', n0(q1.consolidated.ebitda), '6,816', '−24.0%'],
      ['Consolidated PAT before exceptional items', n0(q1.consolidated.patBei), '5,343', '−23.2%'],
      ['Exceptional item (Sproutlife remeasurement gain)', '+406', '–', ''],
      ['Standalone cigarette net revenue (after excise)', n0(q1.standalone.cigNet), '7,233', '−25%'],
      ['Standalone cigarette EBIT', n0(q1.standalone.cigEbit), '5,145', '−35%'],
      ['FMCG-Others revenue / EBIT (standalone)', `${n0(q1.standalone.fmcgRev)} / ${q1.standalone.fmcgEbit}`, '5,787 / 396', '+12% / +21%'],
      ['Agri revenue / EBIT', `${n0(q1.standalone.agriRev)} / ${q1.standalone.agriEbit}`, '9,685 / 434', '−17% / −18%'],
      ['Paper revenue / EBIT', `${n0(q1.standalone.paperRev)} / ${q1.standalone.paperEbit}`, '2,116 / 163', '+9% / +38%'],
    ], source: 'ITC Q1FY27 media statement and deck (31-Jul-2026), pp.28-31' } },
    { p: `Management gave no numbers but four clear messages (deck and FAQ, 31-Jul-2026): (1) cigarettes: "strategy, execution and outcomes tracking well in line with internal plans"; staggered, agile pricing to limit migration to illicit trade; 30+ interventions; (2) FMCG: input costs (fuel, edible oil, soap noodles, packaging) rose sharply with the West Asia conflict, cushioned by inventory and hedges, to be offset by cost management, net revenue management and price-volume trade-offs; (3) paper: anchor grades, exports and better realisations, with policy support sought against cheap imports; (4) macro: a monsoon deficit, El Niño and imported inflation are the watch-outs. Our FY27E EBITDA of {{F.ebitda.0|num}} ({{F.ebitdaGrowth.0|chg}} YoY) implies a much better Q2-Q4 than Q1's ₹${n0(q1.consolidated.ebitda)} cr run-rate, mostly from cigarette pricing.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean cash conversion, but four items distort the reported lines',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'What happened', 'How we treat it'], wide: [1, 2], rows: [
      ['Hotels demerger gain (FY25)', '₹15,129 cr pre-tax (₹14,653 cr after tax) exceptional gain in discontinued operations; FY25 reported EPS ₹27.77', 'Stripped for history and the multiple: FY25 EPS before exceptional items ~₹16.1 (still incl. nine months of hotels)'],
      ['Excise in the stock build (Q4FY26)', 'P&L excise ₹11,045 cr in FY26 incl. ~₹2,548 cr carried in finished-goods stock (FG ₹2,581 cr to ₹5,210 cr)', 'Cigarette FY26 base on the on-sales basis (+8.2% net segment revenue, per ITC); a one-off reconciling line in the model'],
      ['Exceptional items FY26 / Q1FY27', '−₹292 cr (labour-code past-service cost ₹380 cr less ₹88 cr insurance) / +₹406 cr (Sproutlife remeasurement)', 'Excluded from the multiple and from forecasts'],
      ['Segment results', 'Reported after depreciation; stock options not charged to segments', 'Segment EBIT drives the SOTP; corporate costs capitalised separately'],
      ['Other income', '₹2,426 cr (FY26) incl. ₹681 cr fair-value and sale gains on investments; associates ₹377 cr', 'Built from treasury yield, associates (ITC Hotels per our ITC Hotels model) and recurring items'],
    ], source: 'AR FY26 consolidated statements and notes 24, 25, 30, 31; Q4FY26 and Q1FY27 decks' } },
    { callout: `**Verdict: AMBER.** Cash conversion is excellent (CFO ₹18,464 cr vs attributable profit ₹20,689 cr in FY26 despite the ~₹3,000 cr inventory build) and there is no leverage. The flag is about comparability: the demerger, the excise-in-stock step-up and two years of exceptional items make the reported P&L easy to misread. Watch FY27 inventory: if excise-inclusive stock falls back, P&L net revenue will look better than sales.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `ITC has **no promoter**. At 30-Jun-2026 foreign investors held ${D.ownership.fii}% (including BAT's ~23.1% through Tobacco Manufacturers (India), Myddleton Investment and Rothmans International Enterprises), Indian institutions ${D.ownership.dii}% (mutual funds ${D.ownership.mf}%) and the public ${D.ownership.public}% across ${(D.ownership.shareholders / 1e5).toFixed(1)} lakh shareholders. BAT sold 3.5% in Mar-2024 and ~2.5% in May-2025; its two largest holding companies received ₹3,896 cr of ITC dividends in FY26 (AR related parties). BAT has used block sales of ITC shares to raise cash; each sale has been absorbed by Indian institutions, whose share rose from 42% to 49% in two and a half years.` },
  ...base.blocks,
  { callout: '**So what:** the absence of a controlling shareholder makes ITC an institution-run company: governance is board- and management-led, and capital allocation (high payouts, cautious acquisitions) reflects what large institutional holders want. BAT\'s further selling is a price overhang, not a governance risk.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professional board and management; pay is high, disclosure on acquisitions is thin',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Assessment', 'Evidence'], wide: [2], rows: [
      ['Board', 'Good', `${C.management.board}; chaired by the MD (Sanjiv Puri)`],
      ['Management', 'Good', 'Professional managers: CFO Supratim Dutta; executive directors Hemant Malik, B. Sumant'],
      ['Pay', 'Watch', `CMD pay ${C.management.cmdPayRatio}; stock options and SARs for senior staff`],
      ['Related parties', 'Fine', 'Transactions with BAT group companies (e.g. ₹1,587 cr with BAT (GLP) Ltd in FY26) and with ITC Hotels are disclosed as related-party transactions'],
      ['Capital allocation disclosure', 'Weak', 'No returns disclosed on FMCG acquisitions or Century Pulp; CPP profitability not given'],
      ['Shareholder returns', 'Strong', 'Dividend policy 80-85% of PAT, honoured for years; FY26 ₹14.50 a share'],
    ], source: 'AR FY26 (board report, Rule 5 table, related parties); company policies' } },
  ],
};

module.exports = { moat, quarter, quality, ownership, governance };
