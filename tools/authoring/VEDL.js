// Authoring source for the Vedanta Ltd (VEDL) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), after the
// 1-May-2026 demerger. Part A (this file): chapters built on reported financials (Screener consolidated, put on the
// continuing-operations and owners' basis by VEDL.patch.js; FY26 is the only comparable year). Part B (VEDL.research.js
// + part2-6, shared VEDL.ctx.js) adds the research chapters. VEDL.val.js first syncs the HZL and Zinc International
// builds, the tax+minorities line and the derived discount into assumptions.json. Usage: node tools/authoring/VEDL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'VEDL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/VEDL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('VEDL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SG =JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SRC = { co: 'Vedanta Ltd results (FY26 and quarters re-presented for continuing operations), Screener.in (consolidated), GAM Research estimates FY27-29E', seg: 'Vedanta Ltd results and presentations (29-Apr-2026, 30-Jul-2026)' };
const MD = JSON.parse(fs.readFileSync(path.join(RD, '..', '..', '..', 'models', 'VEDL.json'), 'utf8'));
const netCash = [-MD.annual.netDebt.at(-1), ...MD.forecast.F.treasury].map(Math.round);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const [F25, F26] = SG.annual, Q = SG.quarterly.at(-1), E = C.q1fy27.entityNetDebt;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Earnings are Hindustan Zinc\'s: 94% of FY26 EBITDA, 96% in Q1FY27',
  blocks: [
    { p: `Demerged Vedanta has one comparable year: FY26, re-presented in the FY26 accounts and the Q1FY27 results for continuing operations (zinc, copper and the small businesses). Continuing revenue was ₹${n0(78437)} cr, segment EBITDA ₹${n0(F26.ebitda)} cr, profit before tax ₹${n0(C.fy26.pbt)} cr and profit after tax ₹${n0(C.fy26.pat)} cr, of which ₹${n0(C.fy26.ownersCont)} cr (₹${C.fy26.epsCont} a share) belonged to Vedanta's shareholders: minorities took ₹${n0(C.fy26.nciCont)} cr, almost all of it the 39% of HZL that Vedanta does not own. In Q1FY27 EBITDA was ₹${n0(Q.ebitda)} cr (a 57% margin on segment revenue as zinc, silver and the rupee all rose) and owners' continuing profit ₹${n0(C.q1fy27.ownersCont)} cr (EPS ₹${C.q1fy27.epsCont}). Copper turned over ₹${n0(F26.cuRev)} cr in FY26 and lost ₹${-F26.cuEbitda} cr at EBITDA.` },
    { pair: [
      { type: 'stacked', title: 'Segment EBITDA: HZL is nearly all of it', unit: '₹ crore (company definition)', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Zinc India (HZL)', values: [F25.zincEbitda, F26.zincEbitda, Q.zincEbitda], fmt: 'num' }, { name: 'Zinc International', values: [F25.ziEbitda, F26.ziEbitda, Q.ziEbitda], fmt: 'num' }, { name: 'Copper + others', values: [F25.cuEbitda + F25.facorEbitda, F26.cuEbitda + F26.othEbitda, Q.cuEbitda + Q.othEbitda], fmt: 'num' }], minLabel: 400, source: SRC.seg + '. FY25 others = FACOR only.' },
      { type: 'column', title: 'Revenue: ₹78.4K cr in FY26, ~₹1 lakh cr a year in FY27-29E', unit: 'Revenue (₹ crore, Screener basis)', x: 'fin.labels', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Segments: FY25, FY26 and Q1FY27 (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY27', 'Share of FY26 EBITDA'], rows: [
      ['Revenue: Zinc India (HZL)', n0(F25.zincRev), n0(F26.zincRev), n0(Q.zincRev), ''],
      ['EBITDA: Zinc India (HZL)', n0(F25.zincEbitda), n0(F26.zincEbitda), n0(Q.zincEbitda), `${Math.round(F26.zincEbitda / F26.ebitda * 100)}%`],
      ['Revenue: Zinc International', n0(F25.ziRev), n0(F26.ziRev), n0(Q.ziRev), ''],
      ['EBITDA: Zinc International', n0(F25.ziEbitda), n0(F26.ziEbitda), n0(Q.ziEbitda), `${Math.round(F26.ziEbitda / F26.ebitda * 100)}%`],
      ['Revenue: Copper', n0(F25.cuRev), n0(F26.cuRev), n0(Q.cuRev), ''],
      ['EBITDA: Copper', `(${-F25.cuEbitda})`, `(${-F26.cuEbitda})`, n0(Q.cuEbitda), '0%'],
      ['EBITDA: Others (FY25: FACOR only)', n0(F25.facorEbitda), n0(F26.othEbitda), n0(Q.othEbitda), `${Math.round(F26.othEbitda / F26.ebitda * 100)}%`],
      { hl: true, cells: ['**EBITDA (segments)**', '–', `**${n0(F26.ebitda)}**`, `**${n0(Q.ebitda)}**`, '**100%**'] },
      ['Net profit to owners (continuing)', '–', n0(C.fy26.ownersCont), n0(C.q1fy27.ownersCont), ''],
    ], source: SRC.seg + '. FY25 continuing P&L below segment EBITDA not published on a comparable basis; FY25 "others" segment not disclosed.' } },
    { callout: `**Our view:** Vedanta's earnings are HZL's, after a 39% minority. We take HZL\'s EBITDA straight from our published Hindustan Zinc model (₹${n0(MD.forecast.F.seg.zinc.adjEbitda[0])} cr in FY27E, falling to ₹${n0(MD.forecast.F.seg.zinc.adjEbitda[1])} cr in FY28E as zinc and silver ease) and add Gamsberg\'s ramp-up. Owners\' EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} follows.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capital: ~₹11K cr of capex in FY27, most of it at HZL; cash comes up as HZL dividends and goes out as Vedanta dividends',
  blocks: [
    { p: `Management guides ~₹7,000 cr of growth capex for FY27 (₹5,000 cr at Zinc India, ₹2,000 cr elsewhere: Gamsberg, FACOR's 330 ktpa smelter, the VCI rod mill in Saudi Arabia) plus ~₹4,000 cr of maintenance, 70% of it at Zinc India. We model ₹${MD.forecast.assumptions.capex.map(n0).join(' / ')} cr for FY27-29E, HZL's share as in our HINDZINC model. Vedanta's own cash comes mainly as 60.71% of HZL's dividends (HZL paid ₹11 a share, ₹4,648 cr, in Q1FY27), and goes out as its own dividends, interest and capex outside HZL. Management talks of a 3-5% dividend yield for each group company. In the consolidated accounts HZL's dividends to its other shareholders (39%) also leave the group, which the engine cannot show.` },
    { pair: [
      { type: 'column', title: 'Capex and free cash flow (consolidated)', unit: '₹ crore', x: 'fin.labels', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }, { name: 'Free cash flow', ref: 'fin.fcf', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY26 continuing cash flow not reported.' },
      { type: 'column', title: 'Dividend per share: ~₹12 a year in our numbers', unit: '₹ per share', x: 'fin.labels', series: [{ name: 'DPS', ref: 'fin.dps', fmt: 'n1' }], labels: 'all', source: SRC.co + '. FY26 = old Vedanta (₹34 a share, before the demerger): not shown.' },
    ] },
    { callout: '**The capital question:** return on equity looks extraordinary ({{fin.roe.0|pct}} in FY27E) only because the demerger took most of the book with it: owners\' equity is ~₹{{A.netWorth.0|num}} cr on our pro-forma Mar-26 balance sheet. The real question is how much of HZL\'s cash reaches Vedanta\'s minority shareholders, rather than staying in HZL\'s ₹40-50K cr growth plan or going to Vedanta Resources as brand fees.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt ₹${n0(C.q1fy27.netDebt)} cr at Jun-2026 (0.3x EBITDA), but ₹${n0(C.q1fy27.netDebt - E.zincIndia)} cr outside HZL`,
  blocks: [
    { p: `The demerger allocated debt on 30-Apr-2026 balances. Group net debt on the company's like-for-like basis was ₹${n0(C.q1fy27.netDebtMar26)} cr at Mar-2026 and ₹${n0(C.q1fy27.netDebt)} cr at Jun-2026 (gross debt ₹${n0(C.debt.gross)} cr at 8.4%, cash ₹${n0(C.q1fy27.cash)} cr), 0.3x EBITDA. That flatters the holding company: HZL had ₹${n0(-E.zincIndia)} cr of net cash, and the debt sits elsewhere: Vedanta standalone ₹${n0(E.standalone)} cr, THL Zinc Ventures (the Zinc International holding company) ₹${n0(E.thlzv)} cr, Zinc International ₹${n0(E.zincInt)} cr, Fujairah ₹${n0(E.fujairah)} cr. ICRA (May-2026) and CRISIL (Jul-2026) rate Vedanta AA+ (Stable).` },
    { exhibit: { type: 'table', title: 'Net debt by entity (₹ crore)', head: ['Entity', 'Mar-26', 'Jun-26'], rows: [
      ['Vedanta Ltd standalone', n0(E.standaloneMar26), n0(E.standalone)], ['Zinc India (HZL)', `(${n0(-E.zincIndiaMar26)})`, `(${n0(-E.zincIndia)})`], ['THL Zinc Ventures', '–', n0(E.thlzv)], ['Zinc International', '–', n0(E.zincInt)], ['Fujairah Gold', '–', n0(E.fujairah)], ['Others (AvanStrate, VGCB, VCI, FACOR, rest)', '–', n0(E.avanstrate + E.vgcb + E.vci + E.facor + E.others)],
      { hl: true, cells: ['**Group (company basis)**', `**${n0(C.q1fy27.netDebtMar26)}**`, `**${n0(C.q1fy27.netDebt)}**`] },
      ['Outside HZL', n0(C.q1fy27.netDebtMar26 - E.zincIndiaMar26), n0(C.q1fy27.netDebt - E.zincIndia)],
    ], source: 'Vedanta Q1FY27 presentation, entity-wise net debt (30-Jul-2026). Mar-26 split shown only for standalone and HZL.' } },
    { exhibit: { type: 'table', title: 'Balance sheet at Mar-2026, pro forma for the demerger (₹ crore)', head: ['', 'Model (Screener basis)', 'Company / note'], rows: [
      ['Owners\' equity', '{{A.netWorth.0|num}}', 'Reported owners\' equity ₹49,652 cr included the demerged businesses; we deduct their net assets (₹53,325 cr held for distribution) less an estimated ₹10,034 cr minority share'],
      ['Borrowings', '{{A.borrowings.0|num}}', 'Continuing operations only (the demerged debt is inside liabilities held for distribution)'],
      ['Cash and investments', '{{A.cashAndInvestments.0|num}}', 'Mostly HZL\'s treasury'],
      ['Net debt', '{{A.netDebt.0|num}}', `Company like-for-like ₹${n0(C.q1fy27.netDebtMar26)} cr (different netting of bank balances)`],
      ['Net fixed assets + CWIP', '{{A.fixedAssets.0|num}} + {{A.cwip.0|num}}', 'Gross block ₹72,529 cr'],
    ], source: 'Screener.in (consolidated, Mar-2026) adjusted in VEDL.patch.js; Vedanta AR FY26 balance sheet and note 47; Q1FY27 presentation' } },
    { pair: [
      { type: 'column', title: 'Consolidated net cash in our model (negative = net debt)', unit: '₹ crore', x: 'fin.labels', series: [{ name: 'Net cash', values: netCash, fmt: 'num' }], labels: 'all', source: SRC.co + '. FY26 = Screener basis. The engine does not deduct HZL\'s dividends to its minorities, so the forecast overstates the cash build.' },
      { type: 'column', title: 'Net debt: group vs outside HZL (Jun-2026)', unit: '₹ crore', x: ['Group', 'Outside HZL', 'HZL net cash'], series: [{ name: 'Jun-26', values: [C.q1fy27.netDebt, C.q1fy27.netDebt - E.zincIndia, -E.zincIndia], fmt: 'num' }], labels: 'all', source: 'Vedanta Q1FY27 presentation (30-Jul-2026)' },
    ] },
    { callout: `**In the valuation** we deduct the ₹${n0(C.q1fy27.netDebt - E.zincIndia)} cr of Jun-26 net debt outside HZL (HZL's cash is inside its market value), not the engine's forecast net debt, which counts 100% of HZL's cash and does not pay HZL's minority dividends.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Vedanta Resources 54.7%, LIC 4.7%, foreign funds 15.8%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoters 54.7% at Jun-2026 (56.4% at Mar-2026)', unit: '% of shares (Jun-2026)', x: ['Promoters', 'FIIs', 'DIIs', 'Public', 'Others'], series: [{ name: 'Holding', values: [54.72, 15.78, 10.83, 18.45, 0.22], fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern via Screener.in (Jun-2026); others incl. government 0.06%' },
      { type: 'hbar', title: 'Named holders at Mar-2026: Twin Star alone owns 40%', unit: '% of shares', x: ['Twin Star Holdings', 'Vedanta Holdings Mauritius II', 'LIC', 'Vedanta Holdings Mauritius'], series: [{ name: 'Holding', values: [40.02, 12.6, 4.73, 2.74], fmt: 'pct' }], labels: 'all', source: 'Vedanta Annual Report FY26 (holdings at 31-Mar-2026)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY26–FY29E (continuing operations; net profit after minorities)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (demerged profit removed)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹, 391.04 cr shares)', fmt: 'n1' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L, continuing operations (owners\' profit; demerged businesses\' profit removed)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (excl. discontinued profit)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const VAL = require('./VEDL.val'); VAL.syncBuilds(); VAL.syncTax(); VAL.syncVal();
  const B = fs.existsSync(path.join(__dirname, 'VEDL.research.js')) ? require('./VEDL.research') : null;
  const report = {
    symbol: 'VEDL', listing: 'NSE: VEDL · BSE: 500295', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
