// Results-update sheet for the Excel workbook: the latest quarterly update (research/updates/<Q>.json, via
// M.research.updates) as one sheet: quarter actual vs GAM estimate vs consensus, change in estimates (old =
// the previous published call, new = this model) and the rating history. Values, not formulas: it records what
// the published update said. No-op for companies without an update file. Added by Team B, 22-Dec-2026.
const NAVY = 'FF0D1F44', GOLD = 'FFB8862B';

function addUpdateSheet(wb, M, contents) {
  const U = (M.research?.updates || []).slice(-1)[0];
  if (!U) return;
  const ws = wb.addWorksheet(`${U.quarter} update`, { views: [{ showGridLines: false }] });
  ws.getColumn(1).width = 34; for (let c = 2; c <= 11; c++) ws.getColumn(c).width = 12;
  let r = 1;
  const put = (vals, o = {}) => { vals.forEach((v, i) => { const c = ws.getCell(r, i + 1); c.value = v ?? null; if (o.bold) c.font = { bold: true, color: o.white ? { argb: 'FFFFFFFF' } : undefined }; if (o.fill) c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: o.fill } }; if (i && typeof v === 'number') c.numFmt = o.fmt?.[i] || o.f || '#,##0;(#,##0)'; }); r++; };
  const title = t => { ws.getCell(r, 1).value = t; ws.getCell(r, 1).font = { bold: true, size: 12, color: { argb: GOLD } }; r++; };
  ws.getCell(r, 1).value = `${M.meta.name}: ${U.quarter} results update (${U.date})`; ws.getCell(r, 1).font = { name: 'Georgia', size: 14, bold: true, color: { argb: NAVY } }; r++;
  put([`Rating ${U.rating} (was ${U.prev.rating}); target ₹${U.tp} (was ₹${U.prev.tp}); price ₹${U.price} on ${U.priceDate}; upside ${U.upside}%; bull ₹${U.bull} / bear ₹${U.bear}`]);
  put([U.verdict]); r++;

  title(`${U.quarter}: actual vs GAM estimate and consensus`);
  put(U.results.head, { bold: true, white: true, fill: NAVY });
  // % change is not meaningful across zero or off a near-zero base (as on the update page): leave the cell 'n.m.'.
  // Same rule as public/update.js: change against |base|, so a smaller loss reads as an improvement.
  const chg = (a, b) => { if (a == null || b == null) return null; const r = b ? (a - b) / Math.abs(b) : Infinity; return a * b < 0 || !(Math.abs(r) < 5) ? 'n.m.' : r; };
  const pctOrBp = (a, b, bp, pp) => (a == null || b == null ? null : pp ? a - b : bp ? (a - b) * 100 : chg(a, b));
  for (const x of U.results.rows) {
    const nf = x.f === 'n2' ? '#,##0.00' : x.f === 'pct' ? '0.0' : '#,##0;(#,##0)';
    const vf = x.pp ? '0.0" pp";(0.0" pp")' : x.bp ? '0" bp";(0" bp")' : '0.0%;(0.0%)';
    put([x.k, x.a, x.e, pctOrBp(x.a, x.e, x.bp, x.pp), x.c, pctOrBp(x.a, x.c, x.bp, x.pp), x.y, x.pp ? null : pctOrBp(x.a, x.y, x.bp), x.q, x.pp ? null : pctOrBp(x.a, x.q, x.bp)],
      { fmt: [null, nf, nf, vf, nf, vf, nf, vf, nf, vf] });
  }
  put([U.results.note]); r++;

  title('Change in estimates (old = previous published call)');
  put(['', ...U.estimates.years.flatMap(y => [`${y} old`, `${y} new`, 'Change'])], { bold: true, white: true, fill: NAVY });
  for (const x of U.estimates.rows) {
    const nf = x.f === 'n0' ? '#,##0;(#,##0)' : '0.0;(0.0)', cf = x.bp ? '0" bp";(0" bp")' : '0.0%;(0.0%)';
    put([x.k, ...U.estimates.years.flatMap((_, i) => [x.old[i], x.neu[i], x.bp ? (x.neu[i] - x.old[i]) * 100 : chg(x.neu[i], x.old[i])])], { fmt: [null, nf, nf, cf, nf, nf, cf, nf, nf, cf] });
  }
  for (const d of U.estimates.drivers) put([d[0], ...U.estimates.years.flatMap((_, i) => [d[1][i], d[2][i], null])], { f: '0.00' });
  r++;

  title('Valuation');
  for (const v of U.valuation.rows) put([v[0], v[2], v[1]]);
  for (const s of U.valuation.scen) put([`${s[0]} case`, s[1], s[2]]);
  r++;

  title('Rating history (GAM calls)');
  put(['No.', 'Date', 'Rating', 'TP (₹)', 'Share price (₹)'], { bold: true, white: true, fill: NAVY });
  const H = (M.research.history?.events || []).filter(e => e.rating && e.date <= U.date);
  const rows = H.some(e => e.date === U.date) ? H : H.concat([{ date: U.date, rating: U.rating, tp: U.tp, price: U.price }]);
  rows.forEach((e, i) => put([i + 1, e.date, e.rating, e.tp, e.price], { fmt: [null, null, null, '#,##0', '#,##0.0'] }));
  r++;
  put([`Sources: ${U.sources.map(s => s.t).join('; ')}; GAM Research`]);
  contents.push([ws.name, `${U.quarter} results update: actual vs estimate, change in estimates, valuation and rating history (values as published)`]);
}

module.exports = { addUpdateSheet };
