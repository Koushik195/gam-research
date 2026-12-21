// JSW Infrastructure report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./JSWINFRA.ctx');
const { C, D, F, AS, n0, n1, ebSep, MULT, QS, S } = X;
const Q = C.q1fy27, G = C.guidance, CL = Object.fromEntries(C.claims.map(c => [c.id, c]));
const sq = q => QS.find(r => r.q === q);
const qcols = ['Q1FY26', 'Q4FY26', 'Q1FY27'];
const dt = s => s.split('-').reverse().join('-');

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: revenue +${n0((Q.revenue / Q.revenuePrev - 1) * 100)}%, EBITDA +${n0((Q.ebitda / Q.ebitdaPrev - 1) * 100)}%, profit −${n0((1 - Q.pat / Q.patPrev) * 100)}%; Fujairah cost ~₹70 cr of EBITDA`,
  blocks: [
    { p: `In the Jun-2026 quarter the company handled ${n1(Q.cargo)} MMT (+${n0((Q.cargo / Q.cargoPrev - 1) * 100)}%; India +${Q.indiaGrowth}%). Revenue was ₹${n0(Q.revenue)} cr and operating EBITDA ₹${n0(Q.ebitda)} cr (${n1(Q.ebitda / Q.revenue * 100)}% margin vs ${n1(Q.ebitdaPrev / Q.revenuePrev * 100)}%). PBT fell to ₹${n0(Q.pbt)} cr from ₹${n0(Q.pbtPrev)} cr: other income dropped to ₹57 cr (treasury spent on capex before the QIP money arrived at quarter-end) and tax rose to ~23%. Profit was ₹${n0(Q.pat)} cr, ₹${n0(Q.patOwners)} cr to owners (Screener). After the QIP, cash and bank were ₹${n0(Q.cashBank)} cr against gross debt of ₹${n0(Q.grossDebt)} cr. Management kept FY27 guidance (EBITDA ~₹${n0(G.fy27.ebitda)} cr, volume ~${G.fy27.volume} MMT incl. only ~40% of normal Fujairah) and FY28 (~₹${n0(G.fy28.ebitda)} cr).` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', ...qcols], rows: [
      ['Cargo incl. UAE (MMT)', ...qcols.map(q => n1(sq(q).cargo))],
      ['Revenue (₹ cr)', ...qcols.map(q => n0(sq(q).sales))],
      ['Operating EBITDA (₹ cr)', ...qcols.map(q => n0(sq(q).coEbitda))],
      ['Port revenue (₹ cr)', ...qcols.map(q => n0(sq(q).portRev))],
      ['Logistics revenue (₹ cr)', ...qcols.map(q => n0(sq(q).logRev))],
      ['Logistics EBITDA (₹ cr)', ...qcols.map(q => n0(sq(q).logEbitda))],
    ], source: 'Company presentations; segment revenue per PL / BOBCAPS (22-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management said on 21-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Guidance', '"we reaffirm our operating EBITDA guidance of approximately INR 3,000 crores for FY27 and INR 5,000 crores for FY28"; FY27 volume ~127 MMT.'],
      ['Fujairah', '8 tanks back by end-July/early August, 3 more by September-October; ~₹100-125 cr of Fujairah EBITDA in the FY27 guidance; insurance claim resolution expected by end-October.'],
      ['Capex', '~₹16,500 cr over FY27-28 (₹13,000 cr ports, ₹3,500 cr logistics); ₹6,900 cr spent to Jun-2026 and ₹5,500 cr more ordered.'],
      ['Treasury', '"the treasury income will shoot up at least for the rest of the year" (CFO), after the QIP.'],
      ['Growth projects', 'Murbe concession in 2-3 months, construction from ~Dec-2026; Keni clearance 3-4 months away; Oman concession in 1-2 months; Kolkata phase 1 ₹70-90 cr EBITDA, ₹300-350 cr for all phases.'],
      ['M&A', 'NCR Rail bid "at the fag end of closure"; NCLT logistics assets of interest; a Navkar merger "we\'ll communicate at the right time".'],
    ], source: 'Q1FY27 earnings call transcript (21-Jul-2026)' } },
    { callout: `**What happened after the call (to 30-Sep):** CARE reaffirmed AA+ (Stable) on 22-Sep-2026 and noted the company was net debt free at Jun-2026; Jefferies trimmed its target to ₹395 on 7-Sep-2026 after reading the annual report (standalone debt +32%, working capital up to 12% of sales). Our FY27E EBITDA of ₹${n0(F.ebitda[0])} cr is a little below guidance and the street. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: a clean audit and modest one-offs; watch net revenue booking on rakes, related-party purchases and the QIP effects',
  blocks: [
    { p: `Shah Gupta & Co. audit the company; we found no qualification in the FY26 report. Five things to watch: (1) **one-offs**: FY26 carried ${C.fy26.exceptional.replace(/Rs/g, '₹')}; Q4FY26 other income included ~₹40 cr of one-off interest from a Jaigarh JV partner (Hiranandani group), and Q1FY27 had ₹8-9 cr of one-off crane costs; (2) **rake accounting**: rail-rake revenue is booked net of haulage, so logistics margins look higher than they would gross; (3) **related parties**: JSW Steel is 31% of revenue, and the rake companies were bought from a promoter company; (4) **minorities**: Navkar (29.63% outside) and PNP are consolidated at 100%; our net profit line is profit to owners; (5) **the QIP**: it raised book value by ~60% in one quarter (net worth ₹17,375 cr at Jun-2026), so FY27 ROE and EPS growth will look weak on reported numbers.` },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours', head: ['', 'FY26', 'Q1FY27', 'Note'], wide: [3], rows: [
      ['Operating EBITDA (company = Screener)', n0(C.fy26.ebitda), n0(Q.ebitda), 'Before other income'],
      ['Net profit, incl. minorities', n0(C.fy26.pat), n0(Q.pat), 'Screener "Net Profit"'],
      { hl: true, cells: ['**Net profit to owners (our line)**', `**${n0(C.fy26.patOwners)}**`, `**${n0(S.schedules.quarters['Net Profit']['Profit for EPS']['Jun 2026'])}**`, 'Screener "Profit for EPS" (JSWINFRA.patch.js)'] },
      ['EPS (₹)', `${C.fy26.eps} reported; ${n1(C.fy26.patOwners / C.shares.postQip)} pro forma`, '1.49', 'Reported on ~208 cr weighted shares; pro forma on 233.0 cr post-QIP shares'],
    ], source: 'Q4FY26 and Q1FY27 presentations; AR FY26; Screener.in schedules; GAM' } },
    { callout: `**Our approach:** forecasts carry no exceptional items or forex; the QIP cash enters the valuation as its own line because the engine starts from the Mar-26 balance sheet; and the engine holds working capital at a fixed ~13.5% of revenue (after moving ₹991 cr of deposits to treasury), which draws ~₹${n0(F.owcChange.reduce((a, b) => a + b, 0))} cr of cash over FY27-29E as revenue doubles. That is close to the 12% of sales Jefferies reads from the annual report, so we leave it.` },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group owned ${CT.promoters}% at Jun-2026, almost all through the Sajjan Jindal Family Trust (Sajjan and Sangita Jindal as trustees). It was 85.61% until Mar-2025 and 83.61% from Jun-2025 (we have not read the disclosure for that 2-point fall); in June-2026 the QIP added 23.0 cr new shares and the trust sold ${n1(C.shares.ofsShares)} cr shares at ₹285 in the same book (${CL.ofs.src}), taking it below 75%, the public-shareholding limit that applies three years after listing. Foreign investors held ${CT.fii}% (6.92% at Mar-2026), domestic institutions ${CT.dii}% (2.43%) and the public ${CT.public}%, across ${(CT.shareholders / 1e5).toFixed(1)} lakh shareholders. ${OH.pledge}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p, d]) => [`${h} (${d})`, p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Public (Jun-26)', CT.public + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: no regulatory findings we know of; the issue is structural: the promoter group is the biggest customer and sells assets to the company',
  blocks: [
    { p: `${C.governance.chairman}; ${C.governance.ceo}; CFO ${C.governance.cfo}; statutory auditor ${C.governance.auditor}. Lalit Singhvi (strategic adviser) is a board member. Board changes in FY26: two directors left on 30-Aug-2025 and an independent director completed his second term in Mar-2026 (AR FY26). We found no regulatory order, investigation or qualified audit against the company in the sources read.` },
    { exhibit: { type: 'table', title: 'Related-party and promoter matters (what the sources say)', head: ['Date', 'Matter', 'What the source says', 'Source'], wide: [2], rows: ['jswsteel', 'rakes', 'rakesEv', 'ofs', 'careRpt'].map(id => [dt(CL[id].date), CL[id].what, CL[id].wording, `${CL[id].src} (${dt(CL[id].published)})`]), source: 'Sources as listed; quotations are the sources\' words.' } },
    { verdicts: [
      ['Customer concentration', 'Watch', 'JSW Steel 31% of FY26 revenue; JSW group 52% of cargo; CARE expects the group share to rise again.', 'Pricing on group cargo is a related-party decision.'],
      ['Asset purchases from the promoter', 'Watch', 'Rail-rake companies from JSW Shipping & Logistics at ₹1,210 cr EV (~8x expected FY27 EBITDA, MOSL); Jatadhar concession novated from the anchor customer.', 'Value can move between the group and minorities; approval and pricing should be watched.'],
      ['Promoter stake', 'Moderate', '73.93% after the QIP and OFS (Jun-2026); public-shareholding limit now met.', 'Overhang gone (Jefferies); control stays with the family trust.'],
      ['Regulatory and legal', 'Clean (as read)', 'No orders or investigations found in the AR, CARE release or broker notes read.', 'Nothing to price.'],
      ['Disclosure', 'Good', 'Segment revenue/EBITDA, cargo by asset, Navkar figures, guidance with numbers.', 'Enough to model by asset group.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; CARE (22-Sep-2026); MOSL (21-Jul-2026); DSIJ (26-Jun-2026); Business Today (7-Sep-2026)' },
    { callout: '**Our view (an inference):** governance risk here is not about wrongdoing; it is about whose interest sets prices and deals when the controlling family owns both the port company and its largest customer. So far the evidence is benign (third-party share has grown from 33% to ~48%, the rake deal was disclosed with a price), but it is a structural risk. Governance AMBER.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E (post-QIP shares)`,
  blocks: [
    { p: `We forecast two segments (revenue growth and EBITDA margin each; table in the logistics chapter). Capex ₹${AS.capex.map(n0).join(' / ')} cr; depreciation at ${AS.depRateOnGrossBlock}% of gross block; other income ₹${AS.otherIncome.map(n0).join(' / ')} cr (mostly interest on the QIP cash as it is spent); finance cost ₹${AS.interest.map(n0).join(' / ')} cr; tax ${AS.taxRate.join(' / ')}% (minorities carried in it); dividends ₹0.90 a share in FY27E, then 12% of profit. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE (model book, excl. QIP equity)', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. FY26 EPS pro forma on 233.0 cr shares (reported ₹7.25).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: D.street.estHead, rows: D.street.estRows.map(r => (Array.isArray(r) ? r : { ...r, cells: r.cells.map(c => c.replace('@GAM_EB27', n0(F.ebitda[0])).replace('@GAM_EB28', n0(F.ebitda[1])).replace('@GAM_EPS27', n1(F.eps[0])).replace('@GAM_EPS28', n1(F.eps[1]))) })), source: `Broker notes as cited in the street table; company guidance (21-Jul-2026); GAM Research. ${D.street.estNote}` } },
    { callout: `**Where we differ:** our FY28E EBITDA (₹${n0(F.ebitda[1])} cr) sits in the middle of the street (₹4,139-4,725 cr) and ~${n0((1 - F.ebitda[1] / G.fy28.ebitda) * 100)}% below guidance. Our Sep-28E EBITDA is ₹${n0(ebSep)} cr; at ${MULT.base}x, each 5% on it moves the target by ~₹${n0(ebSep * 0.05 * MULT.base / X.shares)} a share.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
