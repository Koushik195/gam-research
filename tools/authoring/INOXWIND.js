// Authoring source for the Inox Wind initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + partA2): chapters built on reported financials (Screener, consolidated; profit and EPS to owners, FY26 EPS on
// 172.82 cr shares, INOXWIND.patch.js). Part B (INOXWIND.research.js + part2-6, shared ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/INOXWIND.js  (runs INOXWIND.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'INOXWIND', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'INOXWIND.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/INOXWIND.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('INOXWIND: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./INOXWIND.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js INOXWIND, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l), F = MOD.forecast.F;
const n0 = v => (v < 0 ? '−' : '') + Math.abs(Math.round(v)).toLocaleString('en-IN');
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Seven years of losses, two years of profit, and revenue still close to its FY16 peak',
  blocks: [
    { p: `Inox Wind sold ₹${n0(A.sales[ix('FY16')])} cr of turbines in FY16 and earned ₹${n0(A.pat[ix('FY16')])} cr. Then India moved from fixed tariffs to auctions, orders dried up, and revenue fell to ₹${n0(A.sales[ix('FY18')])} cr by FY18. The company lost money every year from FY18 to FY24, ₹${n0(-sumR('pat', 'FY18', 'FY24'))} cr in all. The recovery was fast: revenue +${Math.round(A.salesGrowth[ix('FY24')])}% in FY24, +${Math.round(A.salesGrowth[ix('FY25')])}% in FY25 and +${Math.round(A.salesGrowth[b])}% in FY26, to ₹${n0(A.sales[b])} cr. That is still a little below FY16's ₹${n0(A.sales[ix('FY16')])} cr, a decade later. EBITDA went from a loss of ₹${n0(-A.ebitda[ix('FY23')])} cr (FY23) to ₹${n0(A.ebitda[b])} cr, a ${A.ebitdaMargin[b].toFixed(1)}% margin. Profit to shareholders fell ${Math.abs(Math.round(A.patGrowth[b]))}% in FY26, to ₹${n0(A.pat[b])} cr, because tax (₹210 cr, almost all deferred) and minorities (₹44 cr) took a bigger share. EPS fell from ₹3.39 to ₹2.34 as the merger and the rights issue also added shares.` },
    { pair: [
      { type: 'column', title: 'Revenue: only now back near its FY16 level', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: from −48% to about 20%', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct0' }], labels: 'all', min: -55, max: 30, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit to owners: losses in seven of the last nine years', unit: 'Net profit after minorities (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Material cost: down from 66% to 55% of revenue since FY23', unit: '% of revenue', x: 'A.labels', from: 'FY20', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }, { name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the return to profit is real, but the record is two years long. FY26 revenue missed the target set in February 2026, and Q1FY27 revenue fell 1% in a year guided to grow 75%. We forecast revenue of ₹{{F.sales.0|num}} / ₹{{F.sales.1|num}} / ₹{{F.sales.2|num}} cr for FY27-29E, EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} and EPS of ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'The business has burned cash for five years, and shareholders have paid for it',
  blocks: [
    { p: `From FY22 to FY26 Inox Wind reported ₹${n0(sumR('ebitda', 'FY22', 'FY26'))} cr of EBITDA in total, but its operations used ₹${n0(-sumR('cfo', 'FY22', 'FY26'))} cr of cash and capex took another ₹${n0(sumR('capex', 'FY22', 'FY26'))} cr. New equity, stake sales in Inox Green and the rights issue filled the gap. FY26 was the best revenue year of the turnaround and also one of heavy cash use: operating cash flow of −₹${n0(-A.cfo[b])} cr and capex of ₹${n0(A.capex[b])} cr. **Two capex figures need care.** On the February 2026 call management gave an FY26 capex target of around ₹200 cr, with about ₹150 cr spent in nine months. The audited group cash flow statement shows ₹649 cr (₹620 cr in FY25, ₹539 cr in FY24), and ₹95 cr for the parent company alone. The two may not cover the same things. The call did not say whether the target was for the parent or the whole group. The audited line also includes work in progress and changes in advances to, and amounts owed to, equipment suppliers. So we do not treat this as a missed target. Our forecasts follow the audited group figure. We model ₹{{F.capex.0|num}} / ₹{{F.capex.1|num}} / ₹{{F.capex.2|num}} cr. ROE was ${A.roe[b].toFixed(1)}% in FY26 and is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in our forecasts, below the ${MOD.forecast.dcf.ke.toFixed(1)}% return we think shareholders should ask for.` },
    { pair: [
      { type: 'column', title: 'Cash from operations: positive in only one of five years', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'EBITDA', ref: 'A.ebitda', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: positive again, but low', unit: 'Return on capital employed (%)', x: RL, from: 'FY17', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['EBITDA', n0(sumR('ebitda', 'FY22', 'FY23')), n0(sumR('ebitda', 'FY24', 'FY26')), n0(sumR('ebitda', 'FY22', 'FY26'))],
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Cash from operations less capex**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([p, q]) => `**${n0(sumR('cfo', p, q) - sumR('capex', p, q))}**`)] },
      ['Dividends', '0', '0', '0'],
      ['Change in net worth (owners)', n0(A.netWorth[ix('FY23')] - A.netWorth[ix('FY21')]), n0(A.netWorth[b] - A.netWorth[ix('FY23')]), n0(A.netWorth[b] - A.netWorth[ix('FY21')])],
    ], source: 'Screener.in cash flow statement and balance sheet. Net worth rose despite losses because of new equity, the Inox Wind Energy merger and share sales in Inox Green.' } },
    { callout: `**The capital question:** can it grow without asking for more money? On our numbers, no. Free cash flow is −₹${n0(-F.fcf[0])} / −₹${n0(-F.fcf[1])} / −₹${n0(-F.fcf[2])} cr in FY27-29E, and net debt rises from ₹${n0(A.netDebt[b])} cr to about ₹${n0(-F.treasury[2])} cr. The way out is faster collection, not more orders.` },
  ],
};

module.exports = { financials, capital, RD, MOD, SRC, L5, n0, sumR };
Object.assign(module.exports, require('./INOXWIND.partA2')(module.exports));

if (require.main === module) {
  const B = require('./INOXWIND.research'), P = module.exports;
  const report = {
    symbol: 'INOXWIND', listing: 'NSE: INOXWIND · BSE: 539083', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Renewables',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
