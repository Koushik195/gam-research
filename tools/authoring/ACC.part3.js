// ACC report, part 3: cement economics (volume × revenue per tonne × EBITDA per tonne), the merger and the MSA, moat.
const X = require('./ACC.ctx');
const { F, SA, QS, Q1, bld, EPT, MULT, shares, n0, n1, price, V, SWAP, SWAPV, AMB, MSA_XS, BAL, CL, yr } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple
const yrs = ['CY21', 'FY24', 'FY25', 'FY26'];

const cement = {
  id: 'cement', nav: 'Cement economics', kicker: 'The core business', title: `EBITDA per tonne is the story: ₹${n0(EPT.CY21)} (CY21) → ₹${n0(EPT.FY26)} (FY26), ₹${n0(Q1.ebitdaPerT)} in Q1FY27; we use ₹${bld.map(r => n0(r.ept)).join(' / ')}`,
  blocks: [
    { p: `We forecast ACC as one consolidated business: cement sales volume × revenue per tonne gives revenue; volume × EBITDA per tonne (Screener's operating profit, ₹8 cr above the company's operating EBITDA in FY26) gives EBITDA. Revenue per tonne includes RMX and government grants, so it is not a cement price. Volume: ${n1(bld[0].vol)} MT in FY27E (${n1((bld[0].vol / yr('FY26').salesMt - 1) * 100)}%, after a −7% first quarter and with ~3 MTPA of old units shut), ${n1(bld[1].vol)} MT in FY28E and ${n1(bld[2].vol)} MT in FY29E as Salai Banwa and Kalamboli ramp up. EBITDA per tonne: ₹${n0(EPT.CY21)} in CY21, ₹${n0(EPT.FY24)} in FY24, ₹${n0(yr('FY25').normEbitdaPerT)} in FY25 (₹${n0(EPT.FY25)} with the one-time Gagal refund), ₹${n0(EPT.FY26)} in FY26 and ₹${n0(Q1.ebitdaPerT)} in Q1FY27.` },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: halved from CY21 to Q1FY27; we assume a partial recovery', unit: '₹ per tonne sold (Screener basis; FY25 ex one-time grants)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [EPT.CY21, EPT.FY24, yr('FY25').normEbitdaPerT, EPT.FY26, Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes; FY25 ex ₹649 cr of one-time grants (AR FY26 note 30); GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA per tonne: ₹457-846 in the last six quarters', unit: '₹ per tonne (Screener basis)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in; company volumes (Q2FY26 derived)' },
    ] },
    { exhibit: { type: 'table', title: 'The cement build (checked against the model)', head: ['', ...yrs, ...F.years], rows: [
      ['Sales volume (MT, consolidated)', ...yrs.map(f => n1(yr(f).salesMt)), ...bld.map(r => n1(r.vol))],
      ['Revenue per tonne (₹)', ...yrs.map(f => n0(yr(f).revPerT)), ...bld.map(r => n0(r.nsr))],
      ['Revenue (₹ cr)', ...yrs.map(f => n0(yr(f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹, Screener basis)', ...yrs.map(f => n0(yr(f).ebitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...yrs.map(f => `**${n0(yr(f).screenerEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
      ['Memo: EBITDA excl. one-time grants (₹ cr)', ...yrs.map(f => n0(yr(f).normEbitda)), '–', '–', '–'],
    ], source: 'AR FY24 and AR FY26 (volumes), Screener.in; GAM estimates.' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value (house-rule basis)', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹100', `±₹${perT(100)} cr`, `±₹${perSh(100)}`],
      ['Volume ±2 MT (at ~₹700/t)', `±₹${n0(2 * 700 / 10)} cr`, `±₹${n0(2 * 700 / 10 * MULT.base / shares)}`],
      ['Cement price ±1% (~₹60/t) with costs unchanged', `±₹${perT(60)} cr`, `±₹${perSh(60)}`],
      ['Back to the FY24 level (₹868/t) in FY28-29E', `+₹${n0((868 - (bld[1].ept + bld[2].ept) / 2) * volSep / 10)} cr`, `+₹${n0((868 - (bld[1].ept + bld[2].ept) / 2) * volSep / 10 * MULT.base / shares)}`],
      ['Multiple ±1x', '–', `±₹${n0(1 * (bld[1].ebitda + bld[2].ebitda) / 2 / shares)}`],
    ], source: 'GAM Research. If the merger completes, these sensitivities pass through Ambuja\'s value instead (3.28 Ambuja shares per ACC share).' } },
    { callout: `**Our view:** ₹${n0(bld[1].ept)}/t for FY28E assumes ACC keeps part of the platform's ~₹250/t cost cut and restarts some of its shut units; MOFSL has ₹623. Management guides only group cost. Each ₹100/t is worth ~₹${perSh(100)} a share on the house multiple.` },
  ],
};

const structure = {
  id: 'structure', nav: 'The merger & the MSA', kicker: 'Group structure', title: `The merger: 3.28 Ambuja shares per ACC share; ACC trades ${n1(SWAPV.disc)}% below that, so the swap, not ACC's own EBITDA, sets the price`,
  blocks: [
    { p: `**The scheme.** Ambuja's and ACC's boards approved the amalgamation of ACC into Ambuja on 22-Dec-2025 (appointed date 1-Jan-2026): ACC shareholders get 328 Ambuja shares for every 100 ACC shares; Ambuja's own 9.40 cr ACC shares are cancelled. SEBI's no-objection came on 4-Jun-2026 and the application to the NCLT (Ahmedabad) on 29-Jun-2026 (Q1FY27 release); the tribunal's order of 29-Jul-2026 convened the shareholder meetings, held on 29-Sep-2026. The company expects completion during FY27, subject to the tribunal's sanction. On 30-Sep-2026 ACC was still listed and no Ambuja shares had been issued.` },
    { exhibit: { type: 'table', title: 'What the swap says ACC is worth (₹ per ACC share)', head: ['Basis', 'Ambuja (₹)', '× 3.28 = ACC (₹)', 'vs ACC price'], rows: [
      ['Ambuja\'s NSE close, 30-Sep-2026', n0(AMB.price), n0(SWAPV.mkt), X.pc((SWAPV.mkt / price - 1) * 100)],
      ['GAM target for Ambuja (published, 30-Sep-2026 basis)', n0(AMB.tp), n0(SWAPV.tp), X.pc(SWAPV.up)],
      ['GAM bull / bear for Ambuja', `${n0(AMB.bull)} / ${n0(AMB.bear)}`, `${n0(SWAPV.bull)} / ${n0(SWAPV.bear)}`, `${X.pc((SWAPV.bull / price - 1) * 100)} / ${X.pc((SWAPV.bear / price - 1) * 100)}`],
      { hl: true, cells: ['**Our ACC target (house rule, EV/EBITDA)**', `~${n0(X.impliedAmb)} needed`, '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}}'] },
    ], source: 'Scheme terms (Adani release, 22-Dec-2025); NSE closes 30-Sep-2026; GAM Research Ambuja initiation (30-Sep-2026 basis).' } },
    { p: `**How to read it.** ACC's price has followed Ambuja's since the swap ratio was announced: on weekly closes from late Dec-2025 ACC traded 0-5% below 3.28 Ambuja shares (it was 3% above them in early Dec-2025), and on 30-Sep-2026 the gap was ${n1(SWAPV.disc)}%, a typical arbitrage spread for a deal awaiting a tribunal. That makes the swap value the market's anchor. Our house-rule value (EV/EBITDA on ACC's own history) is much higher, because ACC's own multiple has fallen from ${n1(X.OWN.med)}x (median since Apr-2021) to ${n1(X.fwdEvNow)}x FY28E, far more than the sector's ${X.pc1(X.sectorMv)}. If the merger completes as expected, an ACC holder ends up with 3.28 Ambuja shares, and our ACC target is reached only if Ambuja reaches ~₹${n0(X.impliedAmb)}, against our Ambuja target of ₹${n0(AMB.tp)}. If the merger were delayed or blocked, ACC's own value would matter, and the house rule says it is cheap.` },
    { exhibit: { type: 'table', title: 'The MSA and the money ACC lends its parent', head: ['Item', 'FY25 / Mar-25', 'FY26 / Mar-26'], rows: [
      ['Sales of goods to Ambuja (₹ cr, standalone)', '2,928', '3,361'],
      ['Purchases of goods from Ambuja (₹ cr, standalone)', '3,077', '4,011'],
      ['Purchases of traded goods, all sources (₹ cr, consolidated)', '4,080', '6,777'],
      ['Receivable from Ambuja at year-end (₹ cr)', n0(BAL.receivableAmbujaMar25), n0(BAL.receivableAmbuja)],
      ['Advances to suppliers incl. MSA advances (₹ cr)', '1,265', n0(BAL.msaAdvances)],
      ['Operating cash flow (₹ cr, consolidated)', '1,711', '−1,364'],
    ], source: 'AR FY26 (notes 18, 33, 48), Screener.in cash flow. ICDs from ACC to Ambuja at 8% within shareholder-approved limits (Q1FY27 call); the CEO said the receivable would be settled against ICDs (Q4FY26 call).' } },
    { callout: `**So what:** the MSA moves volume, margin and cash between ACC and its parent at group-set prices. In FY26 it moved ~₹${n0(MSA_XS)} cr of ACC's cash to Ambuja (~₹${n0(MSA_XS / shares)} an ACC share). We keep that in working capital in our base (as the engine does) and show it as cash in a sensitivity row. For ACC's minorities the merger ends the conflict: they become owners of the whole platform at 3.28 Ambuja shares each.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a great brand and national reach; old plants and no control over its own pricing; no moat in the numbers',
  blocks: [
    { verdicts: [
      ['Brand and reach', 'Strong', 'India\'s oldest cement brand (1936); trade share 81%, premium 44% of trade; RMX in 119 plants.', 'Supports price in retail markets.'],
      ['Plants', 'Weak-Moderate', 'Several of the industry\'s oldest kilns; ~3 MTPA shut for want of upgrades (BOBCAPS); new grinding at Salai Banwa and Kalamboli.', 'Higher cost than the platform\'s best plants.'],
      ['Cost position', 'Improving (group)', 'Power ₹5.6/kWh, green power 31%, lead 254 km (Q1FY27); the platform targets ≤ ₹4,000/t by FY28.', 'Savings are the group\'s; transfer prices decide ACC\'s share.'],
      ['Independence', 'None', 'Run by Ambuja\'s CEO and CFO; MSA volumes and prices set by the group; cash lent to the parent.', 'Minority holders depend on the parent\'s fairness.'],
      ['Pricing power', 'Weak', 'Cement realisation −1% YoY in Q1FY27 (MOFSL); prices follow regional supply.', 'Margins follow the cycle.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'ACC Q1FY27 release and call; AR FY26; MOFSL and BOBCAPS (Jul-2026)' },
    { callout: `**Honest verdict:** a great brand inside someone else's business. A moat would show up as returns above the cost of capital; ACC's ROCE fell to 11% in FY26 (Screener) and our FY27-29E ROE is ${F.roe.map(v => n1(v) + '%').join(' / ')}. Whatever moat the platform has (scale, group power and logistics) belongs to Ambuja; ACC's holders get it only through the merger.` },
  ],
};

module.exports = { cement, structure, moat };
