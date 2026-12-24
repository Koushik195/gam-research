// Authoring source for the Honasa Consumer (Mamaearth's parent) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + HONASA.partA2.js): chapters built on reported financials (Screener consolidated; HONASA.patch.js drops two standalone columns and
// restates the cover's share count) plus the main writer. Part B (HONASA.research.js + part2-6, shared HONASA.ctx.js) adds
// the research chapters, cover, rating and statement notes. Usage: node tools/authoring/HONASA.js
const fs = require('fs');
const path = require('path');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/HONASA.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'HONASA', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('HONASA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = require('./HONASA.ctx');
const { F, A, AS0, n0, n1, pc, SA, SQ, sa, ix, FY26, FY25, Q1, RD, b } = X;
const SRC = { co: 'Honasa annual reports and investor presentations; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const rv = FY26.revenue, cp = v => Math.round(v / rv * 1000) / 10;
const cost = [['Cost of goods (contract makers)', cp(FY26.cogs)], ['Advertising and promotion', cp(FY26.adSpend)], ['Freight, commissions, software, other costs', cp(FY26.otherExpenses)], ['Staff (incl. ₹29 cr of ESOP cost)', cp(FY26.employee)], ['EBITDA (company, before exceptional item)', cp(rv - FY26.cogs - FY26.adSpend - FY26.otherExpenses - FY26.employee)]];
// Cost structure, % of reported revenue: FY26 actual, FY27-29E (GAM). Gross margin - A&P - other - staff = EBITDA margin.
const CS = { gm: [70.1, 70.0, 70.0, 70.0], ap: [32.9, 31.9, 31.4, 31.0], oth: [16.3, 15.4, 15.1, 14.9], emp: [11.0, 10.7, 10.7, 10.5] };
const csM = j => CS.gm[j] - CS.ap[j] - CS.oth[j] - CS.emp[j];
[1, 2, 3].forEach(j => { if (Math.abs(csM(j) - F.ebitdaMargin[j - 1]) > 0.06) throw new Error(`HONASA cost structure ${j}: ${csM(j).toFixed(2)} vs model ${F.ebitdaMargin[j - 1]}`); });
if (Math.abs(csM(0) - A.ebitdaMargin[b]) > 0.1) throw new Error(`HONASA FY26 cost structure ${csM(0).toFixed(2)} vs ${A.ebitdaMargin[b]}`);
const yrs = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const i24 = ix('FY24'), i25 = ix('FY25'), tk = (k, i) => `{{A.${k}.${i}|num}}`; // annual-array tokens by label (the patch drops Screener's standalone FY19-FY20 columns)

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue grew 2.5x from FY22 to FY26 (₹${n0(A.sales[ix('FY22')])} cr to ₹${n0(A.sales[b])} cr); profit went ₹14 cr → −₹151 cr → ₹111 cr → ₹73 cr → ₹200 cr, and a third of FY26 profit before tax was interest on IPO-era cash`,
  blocks: [
    { p: `Honasa's revenue rose from ₹${n0(A.sales[ix('FY22')])} cr in FY22 to ₹${n0(A.sales[ix('FY23')])} cr (+58%), ₹${n0(A.sales[ix('FY24')])} cr (+29%), ₹${n0(A.sales[ix('FY25')])} cr (+8%) and ₹${n0(A.sales[b])} cr in FY26 (+16% reported; about +20% like-for-like, because from Q2FY26 Flipkart's new settlement terms net ₹87 cr of logistics cost off revenue without changing profit). Growth fell from 58% to 8% in three years as Mamaearth, about two-thirds of sales at the time on HDFC Securities' split, stopped growing, and then recovered as the distribution reset of 2024 settled and the younger brands scaled. Profit has been lumpy: ₹14 cr in FY22; a ₹151 cr loss in FY23 after a ₹155 cr write-off of the Momspresso acquisition; ₹111 cr in FY24; ₹73 cr in FY25, when a ₹63 cr return of distributor stock produced the first loss quarter as a listed company; ₹${n0(A.pat[b])} cr in FY26. EBITDA margin (Screener basis): ${['FY22', 'FY23', 'FY24', 'FY25'].map(y => n1(A.ebitdaMargin[ix(y)]) + '%').join(', ')} and ${n1(A.ebitdaMargin[b])}%. **One number to keep in mind:** other income of ₹${n0(FY26.otherIncome)} cr in FY26, almost all interest and fund gains on ~₹1,040 cr of cash left from pre-IPO funding rounds and the IPO, was ${Math.round(FY26.otherIncome / FY26.pbt * 100)}% of profit before tax. EPS: ₹0.51, −₹4.60, ₹3.45, ₹2.24, ₹${A.eps[b]}.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY22')])} cr (FY22) to ₹${n0(A.sales[b])} cr (FY26); ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue from operations (₹ crore, reported); FY27-29E = GAM', x: 'fin.labels', from: 'FY22', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 1-7% until FY25, 9.9% in FY26; we model {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}', unit: 'EBITDA before other income, % of reported revenue (Screener basis)', x: 'fin.labels', from: 'FY22', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 16, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went: 30 paise to the contract makers, 33 paise to advertising', unit: 'FY26, % of reported revenue (consolidated)', x: cost.map(c => c[0]), series: [{ name: 'Share', values: cost.map(c => c[1]), fmt: 'pct' }], labels: 'all', highlight: 'EBITDA (company, before exceptional item)', source: 'AR FY26 consolidated notes 25-30' },
      { type: 'column', title: `EPS: ₹3.45 (FY24) to ₹2.24 (FY25) to ₹${A.eps[b]} (FY26); ₹{{F.eps.2|n1}} in FY29E`, unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY22', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.est },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore, consolidated)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', tk('sales', i24), tk('sales', i25), tk('sales', b), `FY26 like-for-like ₹${n0(FY26.revenueLfl)} cr; ₹${n1(FY26.outsideIndia)} cr from outside India; Reginald Men ₹37 cr (Q4 only)`],
      ['Gross margin', `${X.sa('FY24').grossMargin}%`, `${FY25.grossMargin}%`, `${FY26.grossMargin}%`, 'Flat at ~70%: products are made by contract manufacturers'],
      ['Advertising (% of revenue)', `${X.sa('FY24').adPct}%`, `${FY25.adPct.toFixed(1)}%`, `${FY26.adPct.toFixed(1)}%`, `₹${n0(FY25.adSpend)} cr → ₹${n0(FY26.adSpend)} cr (+6%): the lever behind the margin recovery`],
      ['EBITDA (before other income)', tk('ebitda', i24), tk('ebitda', i25), tk('ebitda', b), `Company FY26 ₹${FY26.ebitdaCompany} cr includes the ₹${n1(FY26.exceptional)} cr labour-code charge`],
      ['Other income', tk('otherIncome', i24), tk('otherIncome', i25), tk('otherIncome', b), 'Screener nets exceptional items here; FY26 other income ₹84 cr, mostly treasury'],
      ['Depreciation and amortisation', tk('dep', i24), tk('dep', i25), tk('dep', b), `Three-quarters is right-of-use (leased) assets: ₹${n1(FY26.depRou)} cr in FY26`],
      ['Finance cost', tk('interest', i24), tk('interest', i25), tk('interest', b), `Interest on lease liabilities ₹${n1(FY26.leaseInterest)} cr; no bank debt`],
      ['Profit before tax', tk('pbt', i24), tk('pbt', i25), tk('pbt', b), `Tax ₹${n1(FY25.tax)} cr (FY25), ₹${n1(FY26.tax)} cr (FY26: 22%)`],
      { hl: true, cells: ['**Net profit**', `**${tk('pat', i24)}**`, `**${tk('pat', i25)}**`, `**${tk('pat', b)}**`, `**Owners' share ₹${n1(FY26.patOwners)} cr; minorities ₹${n1(FY26.nci)} cr**`] },
      ['EPS (₹)', '3.45', '2.24', String(A.eps[b]), `Diluted ₹${FY26.epsDiluted}; first dividend ₹${FY26.dividendPerShare} a share for FY26`],
    ], source: 'Screener.in; AR FY26 consolidated statements and notes 24-31; Q4FY26 presentation' } },
    { callout: `**Our view:** this is a high-gross-margin, high-advertising business whose margin is set by how efficiently it buys attention. FY26 proved the model can make money at scale again; it has not yet proved it can do so through a full cycle. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E (${n1(X.epsCagr)}% a year from FY26's ₹${A.eps[b]}), close to the consensus of ₹${X.CONS.eps.FY27E} / ${X.CONS.eps.FY28E} / ${X.CONS.eps.FY29E}.` },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: `Margins: gross margin never moves (~70%); EBITDA margin is what is left after advertising. A&P fell from 36.0% of sales (FY25) to 32.9% (FY26) and 31.8% (Q1FY27); we model ${CS.ap.slice(1).join('% / ')}% for FY27-29E`,
  blocks: [
    { p: `Honasa does not make its products: contract manufacturers do, so the gross margin is a pricing decision and has sat at 69-71% every year since FY22 (Q1FY27 ${Q1.grossMargin}%, with packaging inflation from the West Asia war offset by price increases taken late in Q1). The EBITDA margin is decided below gross profit. Advertising is the largest cost (₹${n0(FY26.adSpend)} cr, ${FY26.adPct}% of FY26 sales against ~10-15% at large FMCG companies), then freight, platform commissions and software (₹${n0(FY26.otherExpenses)} cr, ${cp(FY26.otherExpenses)}%) and staff (₹${n0(FY26.employee)} cr, ${cp(FY26.employee)}%, including ₹${n1(FY26.esop)} cr of share-based pay against ₹${n1(FY25.esop)} cr in FY25). In FY25 everything went wrong at once: sales stalled, the inventory return cost ~10.7pp of Q2 margin and A&P rose to 36.0%. In FY26 A&P grew 6% while sales grew 16% (20% like-for-like), and other expenses fell as the settlement change moved logistics cost out of the P&L. Q1FY27 EBITDA margin was ${Q1.ebitdaMargin}% (company LFL ${Q1.ebitdaMarginLfl}%), but management attributes 100-150bp to a one-off ESOP reversal and ~50bp to summer seasonality: ~12.5% underlying.` },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: −6.6% in Q2FY25, 14.6% in Q1FY27 (~12.5% underlying)', unit: 'EBITDA before other income ÷ reported revenue (%), company P&L summaries', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMargin), fmt: 'pct' }], labels: 'all', min: -8, max: 16, source: 'Investor presentations, Q1FY25-Q1FY27' },
      { type: 'line', title: 'Advertising as % of revenue: 39.7% at the trough quarter, 31.8% in Q1FY27', unit: 'Advertisement expense ÷ reported revenue (%)', x: SQ.map(q => q.q), series: [{ name: 'A&P', values: SQ.map(q => q.adPct), fmt: 'pct' }], labels: 'all', min: 28, max: 42, source: 'Investor presentations, Q1FY25-Q1FY27' },
    ] },
    { exhibit: { type: 'table', title: 'Cost structure: actual FY26 and our forecasts (% of reported revenue)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Gross margin', ...CS.gm.map(v => `${n1(v)}%`), 'Price increases offset packaging inflation in FY27; mix towards actives and quick commerce neutral'],
      ['Advertising and promotion', ...CS.ap.map(v => `−${n1(v)}%`), 'Absolute A&P keeps rising (+17% in Q1FY27); share of sales falls as GT/MT and quick commerce (2.5-3x own-site contribution) grow'],
      ['Freight, commissions and other costs', ...CS.oth.map(v => `−${n1(v)}%`), 'Settlement netting (full year from FY27) and scale; Q1FY27 14.5%'],
      ['Staff (incl. ESOPs)', ...CS.emp.map(v => `−${n1(v)}%`), 'FY27 helped by the Q1 ESOP reversal (~0.3pp of the year); new-category teams (fragrance, nutraceuticals)'],
      { hl: true, cells: ['**EBITDA margin**', `**${n1(A.ebitdaMargin[b])}%**`, '**{{F.ebitdaMargin.0|pct}}**', '**{{F.ebitdaMargin.1|pct}}**', '**{{F.ebitdaMargin.2|pct}}**', '**Guidance: +150-200bp in FY27, +100-150bp a year after, ~15% by FY31**'] },
    ], source: 'AR FY26 notes 25-30; Q4FY26 and Q1FY27 calls; Investor Day; GAM estimates (assumptions.json)' } },
    { callout: `**Why we sit at guidance, not above it.** FY27E {{F.ebitdaMargin.0|pct}} means ~11.7% for the last nine months after Q1's 14.6%; Q2 is seasonally weaker and management says it will reinvest if growth needs it. FY28-29E add 80bp a year, the bottom of the guided range, because the plan carries new brands (FIKN) and categories (nutraceuticals) that lose money early. The risk is two-sided: A&P has fallen 4pp in six quarters, and a competitor that spends (HUL behind Minimalist) could force it back up. Each 1pp of FY28E margin is ~₹${n0(F.sales[1] / 100)} cr of EBITDA and ~₹${n1(F.sales[1] / 100 * 0.75 / X.SHARES)} of EPS (~${Math.round(F.sales[1] / 100 * 0.75 / X.SHARES / F.eps[1] * 100)}%).` },
  ],
};

module.exports = { financials, margins, RD, SRC, CS };
if (require.main === module) {
  const P2 = require('./HONASA.partA2');
  const B = require('./HONASA.research');
  const p = { financials, margins, ...P2 };
  const report = {
    symbol: 'HONASA', listing: 'NSE: HONASA · BSE: 544014', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Consumer',
    cover: B.cover, sections: B.sections(p), statementNotes: { ...B.statementNotes },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
