// IFCI report, part 5: valuation (no street; derivation table, sensitivity rows incl. the turnaround window and the
// issue adjustment, NAV cross-check, scenarios, peers). Risks, glossary and notes in part6.
const X = require('./IFCI.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, K26, SH, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, OWN, OWNRAW, OWN21, OWNPRE, FAC, MULT, SENS, P, GOV, TEN, shortName, rating, fwdPbNow, trailPb, nav, navPs, pNav, lookNse, remarkOwners, impliedShcilPremium, shcilCorePat, shares, mcap, peak, low } = X;
const up = v => pc((v / price - 1) * 100);
const d = s => { const [y, m] = s.split('-'); return `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const f1 = v => (v == null || !Number.isFinite(v) ? 'n.a.' : n1(v));
const drTxt = (s, k) => `${shortName(s)} ${P[s][k] == null ? 'n.a.' : pc(P[s][k])}`;
const corePe = x => Math.round(navPs * shares + (x * shcilCorePat) * SH.stake / 100); // NAV + SHCIL ex-NSE business at x× PAT (above-book premium ignored: upper bound)

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; net asset value with NSE at market is ~₹${n1(navPs)}`,
  blocks: [
    ...streetBlocks('IFCI', {
      rating, noOurEps: true,
      streetIntro: `No broker covers IFCI: we found no dated note with a rating, target or method up to ${ASOF_TXT} (gap: our search budget ran out, so one may exist). The market reads IFCI on **price to book**, as screeners and the primers present it and as the government financiers it trades with are valued; a P/E (${n1(price / X.A.eps[X.b])}x FY26 owners' EPS) is an artefact of tiny profit. A holding-company discount to look-through value (our rule for holdcos) cannot be rebuilt for past dates, because NSE and SHCIL were unlisted until 24-Sep-2026. So we use the closest rule-based form, own forward P/B × the sector move, on the book the market will look at in Sep-2027 (Sep-28E: half FY28E, half FY29E), and show net asset value as the cross-check (DLF/IRB precedent).`,
      street: [],
      ourThesis: 'Run-off lender plus 52.86% of SHCIL; NSE stake now listed and in book; premium to NAV not justified',
      streetSource: 'No broker coverage found; result round-ups (PSU Connect, Cofacto, InvestyWise, 11-Aug-2026) carry no targets',
      derivationIntro: `Rule: IFCI's own one-year-forward P/B median, times the median move of the government financiers' P/B against their own medians over the same window, rounded to 0.05x. **Turnaround rule:** owners' losses in FY17 and FY19-FY23, FY24 the first full profit year, so the own window starts on 1-Apr-2024 (settled practice) and pairs with the peers' same-window move; the since-2021 median is a sensitivity row. P/B has no trough years. The GoI allotments of Apr-2024 and Feb-2025 sit inside the window, so prices before each are made issue-neutral (GODREJPROP/RBLBANK method); here it changes nothing at two decimals.`,
      derivation: [
        ['1. Own history (turnaround window)', `Forward P/B since 1-Apr-2024 (weekly closes + 30-Sep): median ${OWN.med.toFixed(2)}x (${OWN.n} points; 25th-75th ${OWN.p25.toFixed(2)}-${OWN.p75.toFixed(2)}x; high ${OWN.max.toFixed(2)}x in ${d(peak[0])}, low ${OWN.min.toFixed(2)}x in ${d(low[0])}). Unadjusted prices: ${OWNRAW.med.toFixed(2)}x. On ${ASOF_TXT}: ${n2(fwdPbNow)}x our FY28E book, ${n2(trailPb)}x FY26 book`, `Starting point ${OWN.med.toFixed(2)}x`],
        ['2. Sector move (government financiers)', `P/B on ${ASOF_TXT} vs own median since 1-Apr-2024: ${GOV.map(s => drTxt(s, 'pbVsW')).join(', ')}; median ${n1(FAC.gov_W)}%`, `${OWN.med.toFixed(2)}x × ${(1 + FAC.gov_W / 100).toFixed(3)} = ${n2(OWN.med * (1 + FAC.gov_W / 100))}x ≈ **${pbMult}x Sep-28E book (₹${n1(bvSep28)})**`],
        ['3. Before the turnaround (sensitivity)', `Since Apr-2021: median ${OWN21.med.toFixed(2)}x (Apr-2021 to Mar-2024 alone ${OWNPRE.med.toFixed(2)}x, the loss years)`, `${SENS[4].mult}x with the five-year move → ₹${SENS[4].tp}; not used`],
        ['4. Returns', `ROE ~2% (FY27-29E) vs a ${n1(V.ke)}% cost of equity; justified P/B (3.5 − 2) ÷ (${n1(V.ke)} − 2) = ${n2(V.justifiedPb)}x`, `₹${n0(mv('jpb').value)}: earnings alone support almost nothing`],
        ['5. Assets', `Net asset value at 30-Sep (owners' book + Q1 + NSE re-mark): ₹${n0(nav)} cr = ₹${n1(navPs)} a share; price ${n2(pNav)}x NAV`, `Target = ${n2(V.tp / navPs)}x NAV; holdcos usually trade below NAV`],
        ['6. Street', 'No coverage', 'Nothing to compare'],
      ],
      derivationSource: `Screener.in prices to ${ASOF_TXT}; owners' book (AR FY26; GAM FY27-28E incl. the NSE re-mark); peers from Screener P/B charts scaled to the NSE close; GAM Research.`,
      crossNote: `**What the cross-checks tell us.** Justified P/B (₹${n0(mv('jpb').value)}) and residual income (₹${n0(mv('ri').value)}) value IFCI's *earnings*: at ~2% ROE against 13.1% cost of equity they are worth a small fraction of book, and at ₹${n1(price)} the market prices a long-run ROE of ~{{dcf.impliedRoe|pct0}}, which IFCI has never earned. They are not the right yardstick for a holding company, so we do not lean on them. The relevant cross-check is assets: net asset value ₹${n1(navPs)} a share with NSE at market. Our target is ${n2(V.tp / navPs)}x NAV, a ${Math.round((1 - V.tp / navPs) * 100)}% discount; the price is a ${Math.round((pNav - 1) * 100)}% premium.`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity rows (not used for the target)', head: ['Case', 'Multiple', 'Value (₹)', 'vs CMP'], wide: [0], rows: [
      ...SENS.map((r, i) => (i === 0 ? { hl: true, cells: [`**${r.label}**`, `${r.mult}x`, `**${r.tp}**`, up(r.tp)] } : [r.label + (r.flag ? ' (flagged)' : ''), `${r.mult}x`, String(r.tp), up(r.tp)])),
    ], source: `GAM Research (IFCI.mult.js). Values = multiple × Sep-28E book ₹${n1(bvSep28)}, rounded to ₹1. Every row is below the price; the no-factor row is the highest.` } },
    { exhibit: { type: 'table', title: 'Cross-check: net asset value and what the price implies (₹ crore unless stated)', head: ['Item', 'Value', 'Per share (₹)'], rows: [
      ['Owners\' equity, Mar-26', n0(K26.equityOwners), n1(K26.equityOwners / shares)],
      ['+ Q1FY27 owners\' profit and OCI', n0(X.QC.patOwners + 23.67), n1((X.QC.patOwners + 23.67) / shares)],
      ['+ NSE re-mark to ₹1,763.05, owners\' share after 14.95% tax', n0(remarkOwners), n1(remarkOwners / shares)],
      { hl: true, cells: ['**Net asset value, 30-Sep-2026**', `**${n0(nav)}**`, `**${n1(navPs)}**`] },
      ['Market value at ₹' + n1(price), n0(mcap), n1(price)],
      ['Premium paid over NAV', n0(mcap - nav), n1(price - navPs)],
      ['= value implied for SHCIL above its book (100%)', n0(impliedShcilPremium), `~${Math.round(impliedShcilPremium / shcilCorePat)}x SHCIL's ~₹${n0(shcilCorePat)} cr non-NSE profit`],
      ['NAV + SHCIL non-NSE profit at 20x (IFCI share, no book offset: generous)', n0(corePe(20)), n1(corePe(20) / shares)],
    ], source: 'AR FY26; Q1FY27 results; Screener (NSE close); GAM arithmetic. SHCIL non-NSE profit = FY26 PAT less dividend income after ~25% tax (approximation). The 20x row adds value on top of book without removing the book of that business, so it overstates.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile × the same move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `NSE held at the 30-Sep price; owners' profit ~₹240 cr a year; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the same move).`],
    ], source: 'GAM Research. Not modelled: NSE price moves (each ₹100 ≈ ₹' + n1(SH.nseSharesApprox * 100 * (1 - X.TAX) * SH.stake / 100 / shares) + ' of IFCI book a share), a consolidation swap ratio, more GoI equity.' } },
    { exhibit: { type: 'table', title: `Peers: trailing P/B vs own medians at the ${ASOF_TXT} close`, head: ['Company', 'Set', 'P/B (x)', 'Median since Apr-2024', 'Move', 'Five-year median', 'Move'], rows: [...GOV, ...TEN].map(s => P[s]).map(p => [shortName(p.symbol), GOV.includes(p.symbol) ? 'Gov. financiers (base)' : 'Ten lenders (sensitivity)', f1(p.pb), f1(p.pbMedW), p.pbVsW != null ? pc(p.pbVsW) : 'n.a.', f1(p.pbMed5), p.pbVs5 != null ? pc(p.pbVs5) : 'n.a.']).concat([['**Median, government financiers**', '', '', '', `**${pc1(FAC.gov_W)}**`, '', `**${pc1(FAC.gov_5)}**`], ['**Median, ten lenders**', '', '', '', `**${pc1(FAC.ten_W)}**`, '', `**${pc1(FAC.ten_5)}**`]]), source: 'Screener.in P/B charts (weekly), scaled to the NSE close; medians of positive weekly points. IREDA listed Nov-2023: no five-year median.' } },
  ],
};

module.exports = { valuation };
