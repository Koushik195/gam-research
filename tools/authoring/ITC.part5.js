// ITC report, part 5: street view and valuation (SOTP on segment P/E primary; segment multiple derivation). Cross-checks in part5b.
const X = require('./ITC.ctx');
const { D, F, V, VP, P, n0, n1, pc, pc1, price, sh, mv, PE, DV, CONV, TAX, segE28, rating, ST, medAll, sotpN, methods, shortDate, perTurnCig, tpAtCig, impliedCigPe, OWN, part, VAL } = X;
const SN = D.street;
const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${ST.length} targets from ₹${X.streetLo} to ₹${X.streetHi} (median ₹${n0(medAll)}); most see the worst as behind`,
  blocks: [
    { p: `After the Q1FY27 results (31-Jul-2026) Business Today counted 20 brokers with targets of ₹290-440. The tone was "worst is over, recovery slow": Nomura and ICICI Direct upgraded to Buy, PL moved from Reduce to Hold, MOSL stayed Neutral. Bulls point to resilient volumes (−5% vs feared −8-10%), the ~5% dividend yield and a P/E near a ten-year low; bears to the price increases still short of tax-neutral, illicit trade and FMCG input costs. EPS estimates for FY28E cluster around ₹16-17 (ICICI Direct ₹18.7).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const segRows = VP.map((p, i) => [`**${p.name}**`, p.seg ? `{{dcf.sotp.parts.${i}.metric|num}}` : p.netCash ? `{{dcf.sotp.parts.${i}.metric|num}}` : '–', p.pe ? `${p.pe.base}x` : '–', p.multiple ? `${p.multiple.base.toFixed(2)}x` : '–', `{{dcf.sotp.parts.${i}.value|num}}`, `{{dcf.sotp.parts.${i}.perShare|num}}`, p.metricLabel || '']);
const derivRows = ['cig', 'fmcg', 'agri', 'paper', 'oth'].map(k => { const d = DV[k]; return [VP.find(p => p.seg === k).name, d.label + (Object.keys(d.excl).length ? ` (excl. ${Object.keys(d.excl).join(', ')})` : ''), `${n1(d.level)}x`, pc1(d.move), `**${d.mult.base}x**`, `${d.mult.bull}x / ${d.mult.bear}x`]; });
const peerRows = ['cig', 'agri', 'paper', 'oth'].flatMap(k => DV[k].rows.map(r => [VAL.NAMES[r.sym] + (r.excluded ? ' (excluded)' : ''), DV[k].label.replace(/ \(.*/, ''), r.med ? `${n1(r.med)}x` : 'n.a.', r.troughs.join(', ') || '–', r.pe != null ? `${n1(r.pe)}x` : '–', r.pe5 ? `${n1(r.pe5)}x` : '–', r.peMove != null ? pc1(r.peMove) : '–']));
const corpPs = part(/^Corporate/).perShare, nciPs = part(/^Minority/).perShare;
const variant = (label, tp) => [label, `₹${n0(tp)}`, pc((tp / price - 1) * 100)];
const tpEq = eq => Math.round(eq / sh / 5) * 5;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: a sum of the parts on segment P/Es derived from listed peers gives {{dcf.tp|inr}}; the market already pays ~${n1(impliedCigPe)}x for cigarettes`,
  blocks: [
    { h: 'How the street values ITC' },
    { p: `Of the ${methods.length} brokers whose notes disclose a method, ${sotpN} use a **sum of the parts** (ICICI Direct, PL, Emkay, MOSL, Nomura) and one a DCF (ICICI Securities institutional). The SOTPs mostly put P/E multiples on segment earnings: cigarettes 9x (Emkay), 12x (PL), 16x (ICICI Direct); FMCG-Others 45x (ICICI Direct, PL) or 5x EV/sales (Emkay); agri and paper 10-14x; ITC Hotels at market value with a 0-25% holding discount; plus cash. We follow the majority: SOTP on segment P/E, on Sep-28E earnings.` },
    { exhibit: { type: 'table', title: 'How the street values ITC (post-Q1FY27 notes)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Thesis'], wide: [5, 7], rows: [
      ...ST.map(s => [s.broker, s.rating || '–', n0(s.tp), shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis || '–']),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**SOTP (segment P/E)**', `**Cigarettes ${PE.cig.base}x, FMCG ${PE.fmcg.base}x**`, '**Sep-28E**', 'Franchise intact; a year of EBIT lost to tax; fair value close to the price'] },
    ], source: 'Broker PDFs (ICICI Direct, PL, Emkay, JM, ICICI Securities, MOSL); Business Today 3-Aug-2026 for the rest; n.d. = not disclosed' } },
    { h: 'Our sum of the parts' },
    { p: `Each segment is valued on its Sep-28E EBIT (½ FY28E + ½ FY29E) after tax at ${TAX}% times a P/E derived for that segment (the engine stores P/E × ${CONV.toFixed(4)} because the metric is pre-tax EBIT). Corporate costs (₹${n0(X.R.corp)} cr at Sep-28E) are capitalised at the EBIT-weighted segment P/E (${n1(X.R.wPe.base)}x): −₹${n0(-corpPs)} a share; many street SOTPs skip this. Minorities (Surya Nepal) are deducted at the cigarette P/E because the segments are valued at 100%: −₹${n0(-nciPs)}. ITC Hotels (83.0 cr shares) and EIH/HLV are listed stakes at the 30-Sep-2026 price less 20% (house rule); they are removed from net cash, which is the model's Sep-28E treasury less strategic stakes at book.` },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Sep-28E metric (₹ cr)', 'P/E', 'Multiple on EBIT', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [6], rows: [
      ...segRows,
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', '', '**{{dcf.sotp.equity|num}}**', '**{{dcf.tp|num}}**', 'vs price ₹{{P.last|num}}: {{dcf.upside|chg}}'] },
    ], source: 'GAM Research (ITC.val.js, ITC.sync.js)' } },
    { h: 'Deriving the segment multiples' },
    { p: `House rule for a SOTP: own history where it exists, otherwise the closest listed peer set's one-year-forward P/E median × that set's move against its own five-year median at 30-Sep-2026 (RELIANCE precedent), rounded to a half-turn. Forward P/E uses weekly closes from Apr-2021 to Mar-2025, so every forward year (FY22-FY26) is reported, with trough years left out (forward EPS a loss or below half the best of the prior three years). The FMCG move is the settled factor for ITC (−27.4%, ten peers excluding ITC; reproduced with sector-factor.js: P/E ${pc1(DV.fmcg.moveCalc)}). Bull and bear use the peers' 75th and 25th percentiles after the same move. None of ITC's segments has its own listed history, so all use peers.` },
    { exhibit: { type: 'table', title: 'Segment P/E derivation', head: ['Segment', 'Peer set', 'Level: median forward P/E', 'Move vs five-year median', 'Base P/E', 'Bull / bear'], wide: [1], rows: derivRows, source: 'Screener.in prices, EPS and P/E series; asof-peers.js at the 30-Sep-2026 close; GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers behind the non-FMCG multiples', head: ['Company', 'Set', 'Fwd P/E median (Apr-21 to Mar-25)', 'Trough years left out', 'Trailing P/E 30-Sep-26', 'Five-year median', 'Move'], rows: peerRows, source: 'Screener.in; GAM Research. AWL: IPO-premium months and an FY24 trough distort it; excluded and shown as a sensitivity.' } },
    { callout: `**Honest caveats.** (1) *Cigarettes:* only two listed peers. Godfrey Phillips' forward median is low (${n1(DV.cig.rows[0].med)}x) because its EPS rose ~3.5x in FY22-FY26 faster than anyone expected; VST's (${n1(DV.cig.rows[1].med)}x) reflects a slow-growing business. ITC's own history (median ${n1(OWN.base.median)}x for the whole company) was earned in a stable-tax world; we show it as the P/E cross-check rather than impose it on cigarettes. (2) *Paper:* the cycle distorts both ends: forward P/Es on peak FY23-24 EPS are very low, and trailing P/Es on trough FY26 EPS are high, so the move is large (${pc1(DV.paper.move)}); the product, ${DV.paper.mult.base}x, is a plausible mid-cycle multiple but rests on that offset. (3) *Agri:* two usable peers (LT Foods re-rated, KRBL de-rated). Each 1x on the cigarette P/E is ~₹${n1(perTurnCig)} a share.` },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the derivation choices', head: ['Variant', 'Approx. target', 'vs CMP'], rows: [
      variant(`**Base (cigarettes ${PE.cig.base}x, FMCG ${PE.fmcg.base}x, stakes at market −20%)**`, V.tp),
      variant(`Cigarettes at the P/E cross-check multiple (${mv('pe').mult}x)`, tpAtCig(mv('pe').mult)),
      variant('Cigarettes at 16x (ICICI Direct, the street\'s highest disclosed)', tpAtCig(16)),
      variant('Cigarettes at 9x (Emkay, the lowest)', tpAtCig(9)),
      variant('No deduction for corporate costs (as several street SOTPs)', tpEq(V.sotp.equity - part(/^Corporate/).value)),
      variant('Listed stakes at full market value (no 20% discount)', tpEq(V.sotp.equity + (part(/^ITC Hotels/).value + part(/^EIH/).value) / 4)),
      variant(`FMCG-Others at the street's 45x P/E`, tpEq(V.sotp.equity + (45 - PE.fmcg.base) * segE28.fmcg * CONV)),
    ], source: 'GAM Research (each row changes one input, all else equal)' } },
    ...require('./ITC.part5b').blocks,
  ],
};

module.exports = { street, valuation };
