// SBI Funds Management report, part 5: street view and valuation (P/E on Sep-28E at the AMC set's median forward P/E, the
// thin-history rule of the tenth batch; derivation, sensitivities; cross-checks in part5b).
const X = require('./SBIFUNDS.ctx');
const { D, V, A, b, n0, n1, n2, pc, ASOF_TXT, price, HPElist, peNow, peSep, trailingPe, AMC, FW, SPE, SPS, SEV, SCORE, shortName, rating, ST, medAll, medFirm, above,
  epsCagr, shortDate, perTurn, VAR, VAR2, VAR3, multForBuy, multForSell, epsSep28, coreSep28, pem, evm, coreMult, fwdPeChart, buyBelow, sellAbove } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets is ₹${n0(medAll)} (range ₹${n0(Math.min(...ST.map(s => s.tp)))}-${n0(Math.max(...ST.map(s => s.tp)))}); of the two whose notes we read in full (MOSL, Emkay) ₹${n0(medFirm)}. **Our ₹{{dcf.tp|num}} is below all ${above} of them.** The gap is mostly the multiple: our FY28E EPS is ~7-12% below the two brokers' (forecasts chapter), but they apply 39-42x (reported or core) where the peer set's forward median gives ${pem.base}x.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.l.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.raw != null ? `${n1(v.raw)}x` : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const own = VAR[5], noUti = VAR[2], big = VAR[3];
const peerFwd = s => { const f = FW[s]; return [shortName(s), n0(f.price), n2(f.eps28), n1(f.pe), n1(f.peSep), n1(f.core), n1(f.ev), `${n0(f.trPct)}%`, `${n1(f.mult)}x`]; };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}, a ${rating}; the multiple is the listed AMCs' forward median, because SBI Funds' own history is ten weeks`,
  blocks: [
    { h: 'How the street values SBI Funds Management' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values SBI Funds Management (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'Thin own history: the AMC set\'s median one-year-forward P/E on 30-Sep-2026'] },
    ], source: 'Emkay (21-Jul-2026) and MOSL (31-Aug-2026) notes; Jefferies from Business Today (28-Aug-2026); Equirus from Business Today (21-Jul-2026); BofA and HSBC from press reports (31-Aug-2026). * = low confidence (press summary, note not read). n.d. = method not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n2(price)} (NSE close, 30-Sep-2026). The rule then gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). EPS includes treasury income (~10-12% of profit before tax in FY27-29E), as Emkay's does; nothing is added for the ₹${n0(A.cashAndInvestments[b])} cr of investments and cash (Mar-2026). On core EPS (MOSL's and Jefferies' basis) the set's forward core P/E of ${coreMult}x on Sep-28E core EPS of ₹${n2(coreSep28)} gives ₹${n0(VAR2[0].tp)}.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history, then test the answer. **SBI Funds listed on 21-Jul-2026, ten weeks (${HPElist.n} trading days) before ${ASOF_TXT}.** The recently-listed rule would skip the IPO months and leave no window at all, so under the house rule for listings of less than ~3 months we take the **relevant peer set's own multiple**: the median one-year-forward P/E of the listed AMCs on ${ASOF_TXT}, and flag "thin own history" on the cover. **Set:** HDFC AMC, Nippon Life India AM, UTI AMC, Aditya Birla Sun Life AMC and ICICI Prudential AMC, the five listed AMCs we cover. A point-in-time forward multiple needs no history, so ICICI Prudential (listed Dec-2025) is usable. Canara Robeco AMC (listed Oct-2025; we have no model) is in the peer table only; Kotak and Axis AMC are unlisted. **Forward P/E** is each peer's 30-Sep price over its FY28E EPS from our published models, so SBI and its peers are on one set of estimates; FY28E is the house's one-year-forward year on 30-Sep-2026. **No sector move** is applied: the move exists to bring an own historical median to today's sector level, and a peer multiple measured on the as-of date is already at that level. **UTI AMC** (${n1(FW.UTIAMC.pe)}x) is low because ${n0(FW.UTIAMC.trPct)}% of its market value is cash and investments; it passes the AMC set's distortion test (no loss, no P/E above 100x), so it stays, and the set without it is a sensitivity row.` },
    { exhibit: { type: 'table', title: `The AMC set on ${ASOF_TXT}: one-year-forward multiples on our published estimates`, head: ['AMC', 'Price (₹)', 'FY28E EPS (₹)', 'P/E FY28E', 'P/E Sep-28E', 'Core P/E', 'EV/EBITDA FY28E', 'Cash and investments / market value', 'Our target multiple'], rows: [
      ...AMC.map(peerFwd),
      { hl: true, cells: ['**Median**', '', '', `**${n1(SPE.med)}x**`, `${n1(SPS.med)}x`, `${n1(SCORE.med)}x`, `${n1(SEV.med)}x`, '', ''] },
      ['25th / 75th percentile', '', '', `${n1(SPE.p25)}x / ${n1(SPE.p75)}x`, `${n1(SPS.p25)}x / ${n1(SPS.p75)}x`, `${n1(SCORE.p25)}x / ${n1(SCORE.p75)}x`, `${n1(SEV.p25)}x / ${n1(SEV.p75)}x`, '', ''],
      ['**SBI Funds (at ₹516.05)**', n2(price), '{{F.eps.1|n2}}', `${n1(peNow)}x`, `${n1(peSep)}x`, `${n1(X.coreNow)}x`, `${n1(X.evNow)}x`, `${n0(X.cashInv / X.mcap * 100)}%`, `**${pem.base}x**`],
    ], source: 'NSE closes on 30-Sep-2026; FY28E EPS, EBITDA, core EPS (before treasury income) and Mar-2026 cash and investments from our published models; GAM Research' } },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Peer set (the rule)', `Five AMCs' FY28E P/E on ${ASOF_TXT}: ${AMC.map(s => `${shortName(s)} ${n1(FW[s].pe)}x`).join(', ')}; median ${n1(SPE.med)}x`, `Starting point and base: ${n1(SPE.med)}x → **${pem.base}x**`],
      ['2. Own history (thin)', `Price ÷ FY28E EPS on each close from 21-Jul to ${ASOF_TXT}: median ${n1(HPElist.med)}x (${HPElist.n} closes, IPO weeks included), range ${n1(HPElist.min)}-${n1(HPElist.max)}x; ${n1(peNow)}x on ${ASOF_TXT}`, `Not used (too short, and all IPO months); sensitivity row ${own.mult}x`],
      ['3. Growth', `EPS +${Math.round(epsCagr)}% a year (FY26-29E); AUM +9-14% a year, yield flat at ~36.5 bps`, `PEG of ~${n1(pem.base / epsCagr)}x`],
      ['4. Position in the set', `Scale and cost like HDFC AMC; yield and share trend weaker than ICICI Prudential's and Nippon's; ROE ${n0(A.roe[b])}% in FY26`, 'Supports the median, not the top of the set'],
      ['5. Returns', `ROE ~${n0(A.roe[b])}% (FY26), no debt, ${X.AS.payout[0]}% payout assumed. Cost of equity ${n1(V.ke)}%`, 'Already in the peers\' multiples'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E; trailing ${n1(trailingPe)}x`, `We are ~${Math.round(39 - pem.base)}-${Math.round(42 - pem.base)} turns below the street`],
      ['Bull and bear', `Set's 75th percentile (${n1(SPE.p75)}x) and 25th percentile (${n1(SPE.p25)}x)`, `Bull ${n1(SPE.p75)}x → ${pem.bull}x; bear ${n1(SPE.p25)}x → ${pem.bear}x`],
    ], source: `NSE prices to ${ASOF_TXT}; our published AMC models; broker notes; GAM Research` } },
    { callout: `**Why not the big-three premium.** The set's top three (HDFC, ICICI Prudential, Nippon) trade at ${n1(big.raw)}x, which would give ₹${n0(big.tp)} (${big.rating}); without UTI AMC the median is ${n1(noUti.raw)}x (₹${n0(noUti.tp)}, ${noUti.rating}). We keep the full-set median: SBI has the scale of the leaders but a lower fee yield than ICICI Prudential and HDFC and a falling share, and the rule takes the set's median, not the subset we like. Since listing the market has paid ${n1(HPElist.med)}x FY28E (₹${n0(own.tp)}, ${own.rating}), but those ten weeks run from an IPO pop to a ~15% fall, which is what the thin-history rule exists to avoid.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of multiple and peers?', head: ['Choice', 'Evidence', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: median FY28E P/E of the five listed AMCs on 30-Sep-2026**', `${n1(SPE.med)}x`, `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Evidence', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: 'GAM Research; street multiples as in the broker table, put on our Sep-28E EPS (core EPS where the broker uses core)' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)}, ${v.rating})`).join('; ')}. The HOLD rests on one judgement: that in a year SBI Funds trades between ${n1(multForSell)}x and ${n1(multForBuy)}x Sep-28E EPS, against ${n1(peSep)}x today. Each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median ${n1(HPElist.med)}x, ${n1(peNow)}x on 30-Sep`, unit: 'Price ÷ FY28E EPS (x; GAM estimates)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: SPE.med, text: `AMC set median: ${n1(SPE.med)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices (daily); GAM estimates' },
      { type: 'hbar', title: 'Forward P/E across the listed AMCs', unit: `Price on ${ASOF_TXT} ÷ FY28E EPS (x)`, x: ['SBIFUNDS', ...AMC].map(shortName), series: [{ name: 'P/E FY28E', values: [peNow, ...AMC.map(s => FW[s].pe)].map(v => Math.round(v * 10) / 10), fmt: 'x' }], labels: 'all', highlight: shortName('SBIFUNDS'), source: 'NSE closes; GAM published models' },
    ] },
    ...require('./SBIFUNDS.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./SBIFUNDS.part5b').risks };
