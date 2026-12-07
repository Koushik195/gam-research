// Jubilant Ingrevia: Screener's consolidated pages carry a "Mar 2020" column of zeros (the company was incorporated in
// Oct-2019 and received the demerged business only on 1-Feb-2021). The zero column makes growth formulas divide by zero
// in the Excel Model sheet (#DIV/0!). Drop that column from the annual tables and schedules; nothing else changes
// (forecast base FY26, share count and profit are untouched). Applied by src/model.js on every build.
const DROP = 'Mar 2020';
function patchRaw(raw) {
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = raw.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const i = T.periods.indexOf(DROP); if (i < 0) continue;
    T.periods.splice(i, 1);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k]) && T.rows[k].length > i) T.rows[k].splice(i, 1);
  }
  for (const sec of Object.values(raw.schedules || {})) for (const par of Object.values(sec || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') delete item[DROP];
  return raw;
}
module.exports = { patchRaw };
