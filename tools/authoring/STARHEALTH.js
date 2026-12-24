// Authoring source for the Star Health and Allied Insurance initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + STARHEALTH.partA2.js): chapters on reported financials. Screener carries IGAAP history to FY26; the company
// reports on Ind AS 117 from Q1FY27 and restated FY25-FY26 (FY24 profit too): those figures sit in company.json annualKpis and reach
// the report as kpi.* (Ind AS history, our Ind AS forecasts after). Part B (STARHEALTH.research.js + part2-6, shared STARHEALTH.ctx.js
// / ctx1 / ctx2) adds the research chapters. Usage: node tools/authoring/STARHEALTH.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'STARHEALTH', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update is written by
// tools/authoring/STARHEALTH.update-<Q>.js instead, and initiation.json is left as published (TCS.js precedent).
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('STARHEALTH: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { ig: 'Screener.in (standalone, IGAAP to FY26); AR FY26 Annexure II(b)', ind: 'Company investor presentations FY26 and Q1FY27 (Ind AS, FY24-FY26 restated); GAM estimates FY27-29E' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Two sets of books: IGAAP profit fell to ₹557 cr in FY26; on Ind AS it rose to ₹911 cr. We forecast on Ind AS',
  blocks: [
    { p: 'Star Health changed its accounting this year, and the reader needs both views. **IGAAP** (the old Indian rules, still the basis of the statutory accounts and of solvency) expenses all commissions when a policy is sold. On IGAAP, profit was ₹845 cr in FY24, ₹646 cr in FY25 and ₹557 cr in FY26 (Screener, AR FY26): three years of decline, because claims rose faster than prices in FY25 and commissions rose with fresh business in FY26. **Ind AS 117** (the new rules, IRDAI\'s mandate from FY27) spreads acquisition costs over the life of the policy and puts the mark-to-market on equity investments through profit. On Ind AS the company reported ₹1,103 cr in FY24, ₹787 cr in FY25 and ₹911 cr in FY26 (FY26 deck, audited by the joint auditors). The FY26 gap (₹354 cr) is mostly deferred acquisition cost (+₹633 cr), partly offset by unrealised losses (−₹138 cr) and tax (−₹126 cr) (FY26 deck p.24). Brokers have moved to Ind AS after Q1FY27, and so do we: every forecast in this report is Ind AS.' },
    { pair: [
      { type: 'column', title: 'Gross written premium: +11% in FY26, +19% in Q1FY27', unit: 'GWP, 1/n basis (₹ crore); FY27-29E GAM', x: 'fin.labels', series: [{ name: 'GWP', ref: 'kpi.gwp', fmt: 'num' }], labels: 'all', from: 'FY22', source: SRC.ind },
      { type: 'column', title: 'Profit on the two bases', unit: 'Net profit (₹ crore): IGAAP (Screener) and Ind AS (company; GAM from FY27E)', x: 'fin.labels', series: [{ name: 'IGAAP', ref: 'kpi.patIgaap', fmt: 'num' }, { name: 'Ind AS', ref: 'kpi.pat', fmt: 'num' }], labels: 'all', from: 'FY22', source: `${SRC.ig}; ${SRC.ind}` },
    ] },
    { pair: [
      { type: 'line', title: 'Combined ratio back below 100% in FY26', unit: 'Combined ratio, Ind AS (%): claims + expenses ÷ insurance revenue', x: 'fin.labels', series: [{ name: 'Combined ratio', ref: 'kpi.combinedRatio', fmt: 'pct' }], labels: 'all', from: 'FY25', min: 95, max: 102, lines: [{ v: 100, text: 'Break-even' }], source: SRC.ind },
      { type: 'column', title: 'Reported vs normalised profit (8% investment yield)', unit: 'Ind AS net profit (₹ crore)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Reported', values: [1103, 787, 911], fmt: 'num' }, { name: 'Normalised', values: [1034, 840, 1222], fmt: 'num' }], labels: 'all', source: 'FY26 investor presentation p.5' },
    ] },
    { callout: '**Our view:** the underwriting business turned in FY26 (combined ratio 98.9% from 100.9%; underwriting result ₹198 cr from −₹151 cr) and again in Q1FY27 (97.7%, ₹111 cr vs ₹16 cr). Reported Ind AS profit hides it because the equity book lost ₹127 cr in FY26 and ₹558 cr in Q4FY26 alone. We forecast Ind AS EPS of ₹{{F.eps.0|n2}} in FY27E (including Q1\'s ₹296 cr mark-to-market gain), ₹{{F.eps.1|n2}} in FY28E and ₹{{F.eps.2|n2}} in FY29E, at an 8% investment yield after FY27.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & returns', kicker: 'Capital and returns', title: 'No dividends, solvency 2.05x: an ROE of 10% on Ind AS book (13% normalised), rising to ~15% in our forecasts',
  blocks: [
    { p: 'An insurer\'s capital is set by the regulator, not by the business\'s cash needs: IRDAI requires a solvency ratio (available capital ÷ required capital) of at least 1.5x. Star Health\'s was 2.05x at Mar-2026 (2.21x a year earlier; AR FY26), so growth is eating into the cushion but there is no need for new equity. Star Health has never paid a dividend (AR FY26 Annexure II(b)); we assume none. Return on equity on Ind AS was 15.2% in FY24, 9.5% in FY25 and 10.0% in FY26; on normalised profit 14.8%, 10.1% and 13.1% (FY26 deck p.5). Q1FY27 was 22.3% annualised (15.6% normalised).' },
    { pair: [
      { type: 'column', title: 'ROE: down to ~10%, back to ~15% in our forecasts', unit: 'Ind AS ROE (%); FY27-29E GAM', x: 'fin.labels', series: [{ name: 'ROE', ref: 'kpi.roe', fmt: 'pct' }], labels: 'all', from: 'FY24', source: SRC.ind },
      { type: 'column', title: 'Solvency: 2.05x, well above the 1.5x minimum', unit: 'Solvency ratio (x), IGAAP', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Solvency', values: [1.67, 2.14, 2.21, 2.21, 2.05], fmt: 'n2' }], labels: 'all', source: 'AR FY26 Annexure II(b)' },
    ] },
    { callout: '**Capital is not the constraint.** At our forecast the Ind AS book grows from ₹9,578 cr (Mar-2026) to ₹{{F.netWorth.2|num}} cr by Mar-2029 with no payout. The ₹470 cr of subordinated debt on Screener\'s Mar-2026 balance sheet costs ~₹55 cr a year (other finance costs), which we keep in the forecast.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./STARHEALTH.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'STARHEALTH.research.js')) ? require('./STARHEALTH.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'STARHEALTH', listing: 'NSE: STARHEALTH · BSE: 543412', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
