// IREDA report, part 6: valuation (street table, multiple derivation with the recent-listing window, own forward P/B
// chart, sector-factor tables for the government financiers (base set) and the ten lenders, the regime-break flag,
// cross-checks; scenarios and sensitivities in part6c). Risks, glossary and statement notes are in part6b.
const X = require('./IREDA.ctx');
const { streetBlocks } = require('./valuation-blend');
const { ratingFor } = require('../../src/ratings');
const { F, V, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, peMult, bvSep28, epsSep28, OWN, OWNPE, FAC, fwdPb, fwdPbNow,
  P, TEN, GOV, shortName, SENS, rating, ST, ipoPx, peak, ke, icici, hdfc } = X;
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const f1 = v => (v == null ? 'n.a.' : pc1(v)), mx = v => (v == null ? 'n.a.' : `${n1(v)}x`);
const row = re => SENS.find(r => re.test(r.label));
const sTen = row(/^House default set aside/), sBrk = row(/^Post-break: own since 2-Jul-2025 × government/), sBrkT = row(/^Post-break: own since 2-Jul-2025 × ten/),
  sLst = row(/IPO months kept/), s6 = row(/six months/), sGov5 = row(/government financiers, five-year/), sTen5 = row(/ten lenders, five-year/);
const rt = tp => ratingFor((tp / price - 1) * 100);
const histChart = { type: 'line', title: `One-year-forward P/B since listing: our ${pbMult}x vs history`, unit: `Price ÷ next full-year book value per share (x); orange line = our ${pbMult}x`, x: fwdPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: OWN.FROM.med, text: `Median since 1-Mar-2024: ${n2(OWN.FROM.med)}x` }, { v: OWN.BREAK.med, text: `Since 2-Jul-2025: ${n2(OWN.BREAK.med)}x`, color: '#7a7a7a' }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in weekly prices (all weeks) and the NSE close on 30-Sep-2026; book value per share (FY25-FY26 actual, GAM FY27E-FY28E). Steps each April are the switch to the next year\'s book.' };
const withHist = blocks => blocks.map(bk => (bk.exhibit && bk.exhibit.type === 'hbar' && /cross-checks vs the share price/.test(bk.exhibit.title) ? { pair: [histChart, bk.exhibit] } : bk));
const peerRows = set => set.map(s => [shortName(s), mx(P[s].pb), mx(P[s].pbMed5), f1(P[s].pbVs5), mx(P[s].pbMedW), f1(P[s].pbVsW), mx(P[s].pbMedB), f1(P[s].pbVsB)]);
const medRow = (k, nm) => [`**${nm} median**`, '', '', `**${pc1(FAC[`${k}_pb5`])}**`, '', `**${pc1(FAC[`${k}_pbW`])}**`, '', `**${pc1(FAC[`${k}_pbB`])}**`];
const govNow = GOV.map(s => P[s].pb), govMedW = GOV.map(s => P[s].pbMedW);
const stLo = Math.min(icici.tp, hdfc.tp) / bvSep28, stHi = Math.max(icici.tp, hdfc.tp) / bvSep28;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book, set against the government-owned financiers, gives {{dcf.tp|inr}}, a ${rating}`,
  blocks: [
    ...withHist(streetBlocks('IREDA', {
      rating, noOurEps: true,
      streetIntro: `Both brokers with current notes value IREDA on **price to book value (P/B) on FY28E book**: ICICI Securities ~2.3x (₹${icici.tp}) and HDFC Securities 2.2x adjusted book (₹${hdfc.tp}). P/B suits a lender whose value is its book compounding at its ROE. We use the same method on the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E, ₹${n1(bvSep28)}), ~6% above our FY28E book. Older targets are shown for completeness and marked stale.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.stale ? ' – stale' : ''}`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'A specialist green lender with a thin spread and lumpy losses, valued like the other government-owned financiers: close to fair value',
      streetSource: 'ICICI Securities result updates (1-Jun-2026, 4-Aug-2026); HDFC Securities (12-Feb-2026); BP Wealth and Geojit from Trendlyne\'s report list. n.d. = method not disclosed in the sources we saw',
      derivationIntro: `IREDA listed on 29-Nov-2023 at ₹50 against a ₹32 issue price; weekly closes ran from ₹${n0(Math.min(...ipoPx))} to ₹${n0(Math.max(...ipoPx))} in the first three months as listing flows and the 30- and 90-day anchor lock-in expiries (to late February 2024) played out. Under our recent-listing rule we skip those months and start the window on **1-Mar-2024**, giving ${OWN.FROM.n} weekly points to 30-Sep-2026 (every weekly close plus the 30-Sep close; next full fiscal year's book). We then multiply by the move of the **government-owned financiers (PFC, REC, IRFC, HUDCO)** against their own medians over the **same window**, so that a re-rating the whole group went through is not carried into the target. For non-bank lenders our usual yardstick is a set of ten private lenders; for IREDA we use the government financiers instead, for the reasons in step 3.`,
      derivation: [
        ['1. Its own history', `Forward P/B: ${n2(OWN.LISTED.med)}x since listing (range ${n1(OWN.LISTED.min)}-${n1(OWN.LISTED.max)}x); **${n2(OWN.FROM.med)}x since 1-Mar-2024** (25th-75th percentile ${n2(OWN.FROM.p25)}-${n2(OWN.FROM.p75)}x); ${n2(OWN.BREAK.med)}x since 2-Jul-2025; ${n2(OWN.R12.med)}x over the last 12 months; ${n2(fwdPbNow)}x on ${ASOF_TXT} (FY28E book)`, `Starting point: ${n2(OWN.FROM.med)}x`],
        ['2. Sector move (base)', `Government financiers' trailing P/B on ${ASOF_TXT} vs their own medians since 1-Mar-2024: ${GOV.map(s => `${shortName(s)} ${pc(P[s].pbVsW)}`).join(', ')} (median ${pc1(FAC.gov_pbW)}; five-year ${pc1(FAC.gov_pb5)})`, `${n2(OWN.FROM.med)}x × ${(1 + FAC.gov_pbW / 100).toFixed(3)} = ${n2(OWN.FROM.med * (1 + FAC.gov_pbW / 100))}x → **${pbMult}x Sep-28E book**`],
        ['3. Why this set', `IREDA's window sits almost entirely inside the 2024 re-rating of government-owned stocks and its unwinding. The government financiers went through the same cycle (medians since Mar-2024 of ${n1(Math.min(...govMedW))}-${n1(Math.max(...govMedW))}x book, ${n1(Math.min(...govNow))}-${n1(Math.max(...govNow))}x now); the ten private lenders did not (median move ${pc1(FAC.ten_pbW)}). They are also the closest business match: government-owned wholesale lenders to power and infrastructure, funded by AAA bonds and bank loans`, `The private-lender set would leave the 2024 premium in the target: ${sTen.mult}x → ₹${sTen.tp} (sensitivity row)`],
        ['4. Growth', `Street multiples (2.2-2.3x FY28E) come with 21-25% loan growth; we forecast 12-16% and EPS growth of ${n0((F.eps[1] / F.eps[0] - 1) * 100)}-${n0((F.eps[2] / F.eps[1] - 1) * 100)}% in FY28-29E`, 'Consistent with a multiple below the street\'s'],
        ['5. Returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% (FY27-29E) vs a ${n1(ke)}% cost of equity. Justified P/B = (14 − 10) ÷ (${n1(ke)} − 10) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, `Fundamentals alone support ~1.1x; our ${pbMult}x still pays for growth and the green franchise`],
        ['6. Street', `ICICI Securities ₹${icici.tp} = ${n2(icici.tp / bvSep28)}x our Sep-28E book; HDFC Securities ₹${hdfc.tp} = ${n2(hdfc.tp / bvSep28)}x`, `Our ${pbMult}x is ${n0((1 - pbMult / stHi) * 100)}-${n0((1 - pbMult / stLo) * 100)}% below the street on the same book`],
        ['7. Regime break (flag)', `The forward P/B fell from ${n1(peak[1])}x (Jul-2024) to ${n1(fwdPbNow)}x: first the end of the 2024 rally, then the FY26 asset-quality shock (from 2-Jul-2025). Post-break window: ${n2(OWN.BREAK.med)}x × the government financiers' same-window move (${pc1(FAC.gov_pbB)}) = ${sBrk.mult}x → ₹${sBrk.tp}; × the ten lenders' (${pc1(FAC.ten_pbB)}) = ${sBrkT.mult}x → ₹${sBrkT.tp}`, `Sensitivity rows only (${rt(sBrk.tp)} / ${rt(sBrkT.tp)})`],
        ['Not used', `(a) IPO months kept: ${n2(OWN.LISTED.med)}x × ${pc1(FAC.gov_pbL)} = ${sLst.mult}x → ₹${sLst.tp}; (b) six months skipped (from 1-Jun-2024): ${n2(OWN.ALT6.med)}x × ${pc1(FAC.gov_pb6)} = ${s6.mult}x → ₹${s6.tp}; (c) five-year moves: government financiers ${sGov5.mult}x → ₹${sGov5.tp}, ten lenders ${sTen5.mult}x → ₹${sTen5.tp}`, '(a) and (b) give the base answer; (c) compares a five-year period with our 2.5-year window'],
      ],
      derivationSource: `Screener.in (IREDA prices; peers' P/B history to ${ASOF_TXT}, scaled to the NSE close; HDBFS.ctx.js peer() arithmetic), broker notes, GAM Research.`,
      crossNote: `**What the cross-checks tell us.** P/E derived the same way (${n1(OWNPE.FROM.med)}x median forward P/E since 1-Mar-2024 × the government financiers' P/E move ${pc1(FAC.gov_peW)} = ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}) gives ₹${n0(peV)}, close to the target. The intrinsic methods are lower: justified P/B ₹${n0(jpbV)} and residual income ₹${n0(riV)}, at a ${n1(ke)}% cost of equity and a 14% long-run ROE. Put the other way, at ₹${n0(price)} the market already prices a long-run ROE of ~{{dcf.impliedRoe|pct}} (residual income), above IREDA's FY22-FY26 average (~16%) and our forecast (~14-15%). The target already gives IREDA credit for growth and its green franchise; we would not pay more.`,
    })),
    { h: 'The sector factor: why the government financiers, and the regime break we flag' },
    { exhibit: { type: 'table', title: `Government financiers (base set): P/B at the ${ASOF_TXT} close vs own medians`, head: ['Company', 'P/B now', '5-yr median', 'Move', 'Median since 1-Mar-24', 'Move', 'Median since 2-Jul-25', 'Move'], rows: [...peerRows(GOV), medRow('gov', 'Government-financier')], source: 'Screener.in (PFC, REC, HUDCO consolidated; IRFC standalone) P/B series scaled to the NSE close; HDBFS.ctx.js arithmetic (median of weekly points; five-year from 30-Sep-2021)' } },
    { exhibit: { type: 'table', title: 'Ten private lenders (our usual NBFC set; sensitivity for IREDA): same arithmetic', head: ['Company', 'P/B now', '5-yr median', 'Move', 'Median since 1-Mar-24', 'Move', 'Median since 2-Jul-25', 'Move'], rows: [...peerRows(TEN), medRow('ten', 'Ten-lender')], source: 'Screener.in P/B series (0.1x steps) scaled to the NSE close; GAM Research' } },
    ...require('./IREDA.part6c').blocks,
  ],
};

module.exports = { valuation, ...require('./IREDA.part6b') };
