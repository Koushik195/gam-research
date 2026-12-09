// COFORGE report, part 4: the street and the valuation (derivation, sector factor peer by peer, sensitivities, scenarios).
const X = require('./COFORGE.ctx2');
const { streetBlocks } = require('./valuation-blend');
const { V, F, n0, n1, pc1, rup, shortDate, ASOF_TXT, W5, CIG, ENC, price, eps, epsSep28, peMult, evMult, ebitdaSep28, mv, F5A, F5R, F5X, F5S, FCA, FEA, FEV5, F5, FC, FE, K5, K5EV, KC, KE, MULT, SENS, ST, CONS, withTp, tps, medTp, avgTp, nBuy, nHold, nSell, rating, justified, impliedG, roeFwd, shortName, byFy, fwdAdj, usdGrowth, ebitM, UB, EPS26ADJ, epsCagrFwd, troughs, FY26, Q1 } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`;

const street = {
  id: 'street', nav: 'The street', kicker: 'Consensus', title: `The street: ${nBuy} of ${ST.length} positive, median target ₹${n0(medTp)}; even the bulls pay only 27-29x FY28E`,
  blocks: [
    { p: `After Q1FY27 (28-29 Jul 2026) brokers raised targets: Motilal Oswal ₹2,200 (29x FY28E, from 26x; top pick), Prabhudas Lilladher ₹2,120 and Choice ₹2,050 (28x FY28E), Kotak Neo ₹2,000, ICICI Direct ₹1,950 (~27x FY28E), Equirus ₹1,930, Morgan Stanley ₹1,700 (unchanged). HDFC Securities' retail desk moved to Hold (19-Aug-2026) after its ₹1,976 base case was reached. BOBCAPS stayed at Sell with ₹1,187 (14.8x Jun-28E), arguing Encora was still expensive and the sellers' block is an overhang. Median target ₹${n0(medTp)} (${tps.length} targets), average ₹${n0(avgTp)}; ${nBuy} positive, ${nHold} hold, ${nSell} sell.` },
    { exhibit: { type: 'tiles', title: 'What the market is paying (30-Sep-2026)', tiles: [
      { k: 'Price', v: `₹${n0(price)}`, d: 'NSE close, 30-Sep-2026' },
      { k: 'P/E on our FY27E', v: `${n1(price / eps[0])}x`, d: `consensus EPS ₹${CONS.epsFY27E}` },
      { k: 'P/E on our FY28E', v: `${n1(price / eps[1])}x`, d: `consensus EPS ₹${CONS.epsFY28E}` },
      { k: 'P/E on our Sep-28E', v: `${n1(price / epsSep28)}x`, d: `our multiple ${peMult}x` },
      { k: 'EV/EBITDA FY28E', v: `${n1(FEV5.now)}x`, d: `five-year median ${n1(FEV5.med)}x forward` },
    ] } },
    { callout: `**Where we differ:** not on earnings (our FY28E EPS ₹${n1(eps[1])} vs consensus ₹${CONS.epsFY28E}) but on the multiple. The bulls' 27-29x FY28E is roughly Coforge's own five-year median applied as if the sector had not de-rated. TCS, Infosys, Wipro and LTM trade 38-53% below their five-year median P/E; Coforge only ${Math.abs(F5.own.move)}% below. The house rule applies the sector's move to every name; on it, Coforge's premium is already priced.` },
  ],
};

const factorTable = { exhibit: { type: 'table', title: `Sector factor peer by peer: trailing multiple at the ${ASOF_TXT} close vs own median over each window`, head: ['Peer', 'P/E now', 'Five-year median', 'Move', 'EV/EBITDA now', 'Five-year median', 'Move', 'P/E move since Cigniti (May-24)', 'P/E move since Encora (Dec-25)'], rows: [
  ...F5.rows.map((r, i) => { const c = FC.rows[i], e = FE.rows[i], tag = r.s === 'COFORGE' ? ' (itself, excluded)' : r.s === 'TECHM' ? ' (excluded: FY24 trough)' : '';
    return [`${shortName(r.s)}${tag}`, n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv), pc1(c.move), pc1(e.move)]; }),
  { hl: true, cells: ['**Median of the eight peers**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`, `**${pc1(FC.pe)}**`, `**${pc1(FE.pe)}**`] },
], source: 'Screener.in trailing P/E and EV/EBITDA charts (positive points, weekly) and asof-peers.js at the 30-Sep-2026 close; five-year window from 30-Sep-2021. Reproduces the set factors (-34.45% P/E, -36.85% EV/EBITDA).' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}, a ${rating}`,
  blocks: [
    ...streetBlocks('COFORGE', {
      rating,
      streetIntro: 'Every broker that discloses a method values Coforge on **P/E**, on FY28E or Jun-28E. We use the same method on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'Execution is priced; the sector de-rating is not; governance and the seller block add risk',
      streetSource: 'Broker PDFs (ICICI Direct 28-Jul, BOBCAPS 29-Jul, HDFC Securities 19-Aug-2026); Business Today (28-29 Jul 2026), investmentguruindia.com and kotakneo.com for the others. n.d. = not disclosed.',
      derivationIntro: `We start from Coforge's own one-year-forward P/E and adjust it only for how far the IT sector has de-rated (PLAYBOOK 7c): own median × (1 + the peers' median move over the same window). No blend with Coforge's own move, no growth uplift. The house window is five years; the deal windows are sensitivities.`,
      derivation: [
        ['1. Share basis', `Screener's prices and EPS are on the post-split basis (1:5, record date 4-Jun-2025): FY24 EPS ₹26.14 = pre-split ₹130.7 ÷ 5; the weekly price series has no break in Jun-2025. The close (₹${n0(price)}), EPS forecasts and forward P/E are all on 44.25 cr shares (33.58 cr at Mar-26 + 9.38 cr Encora + ~1.27 cr Cigniti; Jun-26 equity capital ₹88.5 cr at FV ₹2)`, 'One basis throughout'],
        ['2. Which window', `Cigniti was ~12% of revenue and cost 3.8% more shares; Encora is ~21% of FY27E revenue and ~21% of the shares but EPS-accretive per management (Acquisitions chapter). Neither breaks the per-share earnings base, so the five-year window stands (1-Dec decision: publish on the rule, post-break window as a sensitivity)`, 'Five years, from Apr-2021'],
        ['3. Its own history', `House forwardMedian from Apr-2021: ${n1(F5R.med)}x on reported EPS (58 points; trough years: ${troughs.length ? troughs.join(', ') : 'none'}). FY26 reported EPS carried a ₹181 cr tax credit, a ₹70 cr discontinued gain and ₹226 cr of exceptional costs; FY23-25 had small exceptional costs. On EPS before one-offs the median is ${n1(F5A.med)}x (25th-75th percentile ${n1(F5A.p25)}-${n1(F5A.p75)}x; range ${n1(F5A.min)}-${n1(F5A.max)}x)`, `${n1(F5A.med)}x before applying the sector move`],
        ['4. Sector factor, same window', `The eight IT peers' trailing P/E on ${ASOF_TXT} vs their own five-year median: ${F5.used.map(fr).join(', ')}: median ${pc1(F5.pe)}. Coforge itself (${pc1(F5.own.move)}) and Tech Mahindra (FY24 trough) excluded`, `${n1(F5A.med)}x × ${K5.toFixed(4)} = ${(F5A.med * K5).toFixed(2)}x → **${peMult}x** (nearest half-turn)`],
        ['5. Sensitivities (not the base)', SENS.slice(1).map(s => `${s.k}: ${s.how} = ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)})`).join('; '), 'Every rule-based variant gives 19-21x; only Coforge\'s own (much smaller) move gives more'],
        ['6. Growth and returns (test)', `We forecast ~${n1(epsCagrFwd)}% EPS growth a year in FY26-29E from ₹${n1(EPS26ADJ)} before one-offs. A Gordon-growth P/E at a ${n1(V.ke)}% cost of equity and ~${n1(roeFwd)}% ROE (book incl. the Encora issue): ${n1(justified(8))}x for 8%, ${n1(justified(10))}x for 10% perpetual growth. The price implies ~${n1(impliedG)}% a year forever`, `${peMult}x is generous on returns; ROE fell from ~24% to ~13% with the deal goodwill`],
      ],
      derivationSource: `Screener.in (P/E history, peers at the ${ASOF_TXT} close), Coforge EPS before one-offs, broker notes, GAM Research`,
      history: { field: 'eps', from: W5, median: Math.round(F5R.med), label: `Five-year median (reported EPS): ${n1(F5R.med)}x`, title: `One-year-forward P/E over five years: our ${peMult}x vs history`, yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr) less net debt gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% below the P/E target: ${evMult}x is Coforge's ${n1(FEV5.med)}x five-year forward median × ${K5EV.toFixed(4)}. The DCF (15-year FCFF, Ke ${n1(V.ke)}%, terminal growth ${X.AS.dcf.terminalGrowth}%, EBITDA margin fading to ${X.AS.dcf.fadeMarginTo}%) gives ₹${n0(mv('dcf').value)}. Both sit below the P/E target, so the target is not the cautious end of our methods. Neither is weighted into it.`,
    }),
    factorTable,
    { exhibit: { type: 'table', title: 'Multiple sensitivities on our Sep-28E EPS (₹' + n1(epsSep28) + ')', head: ['Case', 'Arithmetic', 'Multiple', 'Value (₹)', 'vs CMP'], wide: [0], rows: SENS.map((s, i) => (i === 0 ? { hl: true, cells: [`**${s.k}**`, s.how, `**${s.m}x**`, `**${n0(s.v)}**`, `**${pc1(s.up)}**`] } : [s.k, s.how, `${s.m}x`, n0(s.v), pc1(s.up)])), source: 'GAM Research; same-window factors from sector-factor.js (-32.45% since 2-May-2024, -10.20% since 26-Dec-2025)' } },
    { exhibit: { type: 'table', title: 'Forward P/E by fiscal year (median, EPS before one-offs)', head: ['Year (price dates)', 'Median forward P/E', 'Points'], rows: byFy.map(([k, v, nn]) => [k, `${n1(v)}x`, nn]), source: 'Screener.in prices; GAM forward EPS (actuals for past years, our FY27-28E for the latest points)' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +3 pts and margin +0.8 pt a year vs base; multiple ${MULT.pe.bull}x (75th-percentile forward P/E ${n1(F5A.p75)}x × ${K5.toFixed(4)}).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `USD revenue +${usdGrowth.map(g => n1(g)).join('% / +')}% (organic ${UB.organicGrowthPct.join(' / ')}%); EBIT margin ${ebitM.map(m => n1(m)).join('% / ')}%; interest falls as the loan is repaid; ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3.5 pts and margin −1.2 pts a year vs base; multiple ${MULT.pe.bear}x (25th percentile ${n1(F5A.p25)}x × ${K5.toFixed(4)}).`],
    ], source: 'GAM Research' } },
  ],
};

module.exports = { street, valuation };
