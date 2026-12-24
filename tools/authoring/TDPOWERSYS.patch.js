// TDPOWERSYS: in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Post-allotment share count. On 20/21-Sep-2026, before our 30-Sep-2026 as-of date, TD Power Systems allotted
// 12,50,000 equity shares of Re1 at Rs600 (Rs75 cr) to promoters Nikhil Kumar and Mohib N. Khericha (preferential
// issue approved by the board on 14-Aug-2026 and by shareholders at the EGM of 10-Sep-2026; BSE filing 21-Sep-2026).
// Paid-up capital was Rs312.46 mn (31.246 cr shares of Re1 after the 2:1 split, record date 24-Aug-2026; Q1FY27
// presentation balance sheet), so shares went to 31.371 cr. The engine fixes shares at FY26 profit / EPS, so we restate
// FY26 EPS to a pro forma Rs7.61 (Rs238.8 cr / 31.371 cr); forecasts and the target are then on the post-allotment count.
// Reported FY26 EPS was Rs7.64 (split-adjusted; statement note). The Rs75 cr of proceeds enters net cash through
// assumptions.otherTreasury. The Rs600 cr QIP approved at the same EGM was launched and allotted only in October 2026,
// after the as-of date, so it is NOT in the share count (sensitivity in the report). House forward-P/E history reads
// Screener's unpatched EPS, so the multiple history is unaffected.
const SHARES_INIT = 31.371; // crore: 31.246 (Jun-2026 paid-up, Rs312.46 mn at Re1) + 0.125 (preferential, Sep-2026)
// Q2FY27 results update (as-of 13-Nov-2026): the QIP was allotted in October 2026. Shares after it ~32.13 cr, from the
// promoters' stake falling from 27.15% (Sep-2026, 8.517 cr shares) to 26.51% (Oct-2026 shareholding filing) with no
// promoter sale: 8.517 / 0.2651 = 32.13 cr. Builds dated on or after 1-Nov-2026 use it; the 30-Sep initiation used 31.371.
const SHARES_QIP = 32.13;
const QIP_CR = 600;
const ASOF = (() => { try { return JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'TDPOWERSYS', 'research', 'assumptions.json'), 'utf8')).asOf; } catch (e) { return ''; } })();
const SHARES_POST = ASOF >= '2026-11-01' ? SHARES_QIP : SHARES_INIT;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FY26 EPS pro forma on 31.371 cr post-preferential shares. Original below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('TDPOWERSYS patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_POST * 100) / 100;
  // As-of freeze gap: the engine drops Screener's "Sep 2026" shareholding column (filed in October) but keeps the
  // extra "Oct 2026" column Screener shows after the Oct-2026 QIP. Drop every shareholding column after Jun 2026.
  const Q = S.shareholding?.quarterly;
  if (Q?.periods) {
    const keepIdx = Q.periods.map((p, i) => [p, i]).filter(([p]) => !/ 2026$/.test(p) || /^(Mar|Jun) 2026$/.test(p)).map(([, i]) => i);
    keep.original.shareholdingPeriods = Q.periods.slice();
    Q.periods = keepIdx.map(i => Q.periods[i]);
    for (const k of Object.keys(Q.rows)) Q.rows[k] = keepIdx.map(i => Q.rows[k][i]);
  }
  // Q2FY27 update (as-of on or after 1-Nov-2026): Mar-26 balance sheet pro forma for the Oct-2026 QIP (BOSCHLTD/KIMS
  // precedent: tables only, working-capital lines untouched, so engine and Excel agree). ~Rs600 cr gross assumed (size
  // and price not read; the share count above is from the shareholding filing) added to Investments (treasury) and Reserves.
  if (SHARES_POST === SHARES_QIP) {
    const bs = S.tables['balance-sheet'], jb = bs.periods.indexOf('Mar 2026');
    keep.original['bs.Mar26'] = { investments: bs.rows.Investments[jb], reserves: bs.rows.Reserves[jb], total: bs.rows['Total Assets'][jb] };
    for (const k of ['Investments', 'Reserves', 'Total Liabilities', 'Total Assets']) bs.rows[k][jb] = Math.round((bs.rows[k][jb] + QIP_CR) * 10) / 10;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_POST };
