// JM Financial: numbers shared by the Part B files (method note in JMFINANCIL.ctx.js). Read-only use of other companies' data.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JMFINANCIL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JMFINANCIL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JMFINANCIL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', FROM = '2021-04-01', FIVE = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const med = a => { const s = a.filter(x => x != null && isFinite(x)).sort((x, y) => x - y); if (!s.length) return null; const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const half = v => Math.round(v * 2) / 2;
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1;
const price = M.price.last, sh = F.shares, mcap = price * sh;
const sep = (arr) => (arr[1] + arr[2]) / 2; // Sep-28E = half FY28E + half FY29E

// ---- Own forward multiples on every weekly close since Apr-2021 (forwardSeries keeps every 5th point; both shown)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const epsOf = fy => fin.eps[fi(lab(fy))], bvOf = fy => fin.bvps[fi(lab(fy))];
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
const fwdPe = px.map(([d, p]) => { const e = epsOf(fyOf(d)); return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const fwdPb = px.map(([d, p]) => { const v = bvOf(fyOf(d)); return v > 0 ? [d, p / v] : null; }).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]); return { med: med(v), p25: pct(v, 0.25), p75: pct(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const PE21 = stat(fwdPe, FROM), PB21 = stat(fwdPb, FROM), PE24 = stat(fwdPe, '2024-04-01'), PEpre = stat(fwdPe, FROM, '2024-03-31');
const FM = forwardMedian('JMFINANCIL', M), FMPB = forwardMedianPb('JMFINANCIL', M);

// ---- Broking-and-wealth set move (five-year, Screener P/E series vs trailing P/E at the 30-Sep close), as in ANGELONE.ctx2.js
const SET = ['ANGELONE', 'NUVAMA', '360ONE', 'ANANDRATHI', 'IIFLCAPS'], BASE4 = ['NUVAMA', '360ONE', 'ANANDRATHI', 'IIFLCAPS'], WEALTH = ['NUVAMA', '360ONE', 'ANANDRATHI'];
const HFC = ['AAVAS', 'HOMEFIRST', 'APTUS'], DIV = ['IIFL', 'PIRAMALFIN', 'POONAWALLA'];
const ALL = [...SET, 'MOTILALOFS', ...HFC, ...DIV, 'JMFINANCIL'];
const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
const CH = {}; ALL.forEach(s => (CH[s] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts));
const pts = (s, ch, key, from) => (CH[s]?.[ch]?.[key] || []).filter(([d]) => d <= ASOF && d >= from);
const medFrom = (s, ch, key, from) => med(pts(s, ch, key, from).filter(([, x]) => x > 0).map(x => x[1]));
const peMove = (s, from = FIVE) => (PR[s].pe > 0 ? (PR[s].pe / medFrom(s, 'pe', 'Price to Earning', from) - 1) * 100 : null);
const pbNow = s => pts(s, 'pb', 'Price to book value', FIVE).at(-1)?.[1];
const CHECK = {}; SET.forEach(s => { const p = pts(s, 'pe', 'Price to Earning', FIVE); CHECK[s] = { bad: p.filter(([, x]) => !(x > 0)).length, max: Math.max(...p.map(x => x[1])), first: p[0]?.[0] }; });
SET.forEach(s => { if (CHECK[s].bad || CHECK[s].max > 100) throw new Error(`${s} distorted over the window: revisit the set`); });
const MOVE = {}; ALL.forEach(s => (MOVE[s] = peMove(s)));
const setMove = med(SET.map(s => MOVE[s])), base4Move = med(BASE4.map(s => MOVE[s])), wealthMove = med(WEALTH.map(s => MOVE[s]));
const setMove24 = med(SET.map(s => peMove(s, '2024-04-01')));
const setPeNow = med(SET.map(s => PR[s].pe)), setPeMed5 = med(SET.map(s => medFrom(s, 'pe', 'Price to Earning', FIVE)));
const hfcPb = med(HFC.map(pbNow)), hfcRoe = med(HFC.map(s => PR[s].roe));

// ---- Segment build and SOTP
const SP = AS.build.segPat, Y = [0, 1, 2];
const feePat = Y.map(i => SP.cacm[i] + SP.wm[i] + SP.am[i]);
const feeSep = sep(feePat), pmSep = sep(SP.pm), hlSep = sep(SP.hl);
const V0 = AS.valuation, ke = V.ke, g = V0.g;
const Q1 = C.segmentsQ1fy27.rows, cap = n => Q1.find(r => r.seg.startsWith(n)).capital;
const nciTot = 298, nciAm = 0.405 * cap('Asset'), nciHl = 0.035 * cap('Affordable'), nciArc = nciTot - nciAm - nciHl;
const book0 = { pm: cap('Private') - nciArc, hl: cap('Affordable') - nciHl, tr: cap('Treasury') };
const nwJun = C.quarterlyKpis.find(q => q.q === 'Q1FY27').netWorth;
const nwTarget = F.netWorth[0] + 0.5 * (F.netWorth[1] - F.netWorth[0]); // Sep-2027 target date
const grow = nwTarget / nwJun;
const book = { pm: book0.pm * grow, hl: book0.hl * grow, tr: book0.tr * grow };
const pmBookAvg = (book0.pm + book.pm) / 2;
const pmRoe = med([SP.pm[0], SP.pm[1], SP.pm[2]].map(p => p / pmBookAvg * 100)) ;
const ROE = { pm: { base: pmRoe, bull: pmRoe + 3, bear: pmRoe - 2 }, hl: { base: 14, bull: 16, bear: 11 } };
const jpbPm = r => r / ke, jpbHl = r => (r - g) / (ke - g);
const feeMult = { base: half(PE21.med * (1 + setMove / 100)), bull: half(PE21.p75 * (1 + setMove / 100)), bear: half(PE21.p25 * (1 + setMove / 100)) };
const epsSep = sep(F.eps), scenEps = k => sep(SC[k].eps), scenBv = k => sep(SC[k].bvps), bvSep = sep(F.bvps);
const feeK = { base: feeSep, bull: feeSep * scenEps('bull') / epsSep, bear: feeSep * scenEps('bear') / epsSep };
const sotp = (k, o = {}) => {
  const fee = (o.mult ?? feeMult[k]) * (o.fee ?? feeK[k]), pm = (o.pmPb ?? jpbPm(ROE.pm[k])) * book.pm, hl = (o.hlPb ?? jpbHl(ROE.hl[k])) * book.hl, tr = book.tr;
  const eq = (fee + pm + hl + tr) * (1 - (o.disc || 0));
  return { fee, pm, hl, tr, eq, perShare: eq / sh };
};
const SOTP = Object.fromEntries(['base', 'bull', 'bear'].map(k => { const s = sotp(k); return [k, { ...s, implied: s.perShare / (k === 'base' ? bvSep : scenBv(k)) }]; }));

module.exports = require('./JMFINANCIL.ctx2')({ fs, path, ROOT, RD, C, D, SG, AS, M, S, F, V, A, SC, fin, ASOF, FROM, FIVE, n0, n1, n2, pc, pc1, med, half, fi, b, price, sh, mcap, sep,
  fwdPe, fwdPb, PE21, PB21, PE24, PEpre, FM, FMPB, SET, BASE4, WEALTH, HFC, DIV, PR, MOVE, CHECK, setMove, base4Move, wealthMove, setMove24, setPeNow, setPeMed5, hfcPb, hfcRoe,
  SP, feePat, feeSep, pmSep, hlSep, ke, g, book0, book, grow, nciArc, pmRoe, ROE, jpbPm, jpbHl, feeMult, epsSep, bvSep, feeK, sotp, SOTP, buyAt, sellAt, ratingFor });
