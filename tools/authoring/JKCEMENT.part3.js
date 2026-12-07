// JK Cement report, part 3: the business-line build (grey volume × realisation, white volume × revenue per tonne,
// EBITDA per tonne), white cement / putty / paints / UAE, moat.
const X = require('./JKCEMENT.ctx');
const { F, SA, QS, Q1, bld, EPT, MULT, shares, n0, n1, NCI, yr } = X;
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple
const greyVolSep = (bld[1].gv + bld[2].gv) / 2;

const grey = {
  id: 'grey', nav: 'Cement economics', kicker: 'The core business', title: `EBITDA per tonne is the story: ~₹1,000 in FY25-26 (Screener basis), ₹${n0(Q1.ebitdaPerT)} in Q1FY27; we use ₹${bld.map(r => n0(r.ept)).join(' / ')}`,
  blocks: [
    { p: `We forecast JK Cement as one consolidated business built from its lines: grey volume × grey realisation, plus white cement and putty volume × white revenue per tonne (which includes the UAE unit and paints sold on the putty platform), plus other operating revenue (incentives and the like, ~2.4% of net sales); EBITDA = total volume × EBITDA per tonne (Screener operating profit, before other income). The company does not disclose profit by line, so we do not split EBITDA. Grey volume follows capacity: ${n1(bld[0].gv)} MT in FY27E (+${n1((bld[0].gv / yr('FY26').greyMt - 1) * 100)}%; guide 22.5-23 MT), ${n1(bld[1].gv)} MT in FY28E and ${n1(bld[2].gv)} MT in FY29E as capacity reaches 40 MTPA. EBITDA per tonne was ₹${n0(EPT.FY25)} in FY25 and ₹${n0(EPT.FY26)} in FY26; Q1FY27 printed ₹${n0(Q1.ebitdaPerT)} with ₹50-60 cr of maintenance pulled forward.` },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: FY21 peak, FY23 trough, ~₹1,000 since FY25', unit: '₹ per tonne sold (Screener basis; FY21-24 on standalone volume)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes (AR; presentations); GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA per tonne: seasonal, lowest in the monsoon quarter', unit: '₹ per tonne (Screener basis)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in; company volumes as cited in segments.json' },
    ] },
    { exhibit: { type: 'table', title: 'The business-line build (checked against the model)', head: ['', 'FY25', 'FY26', ...F.years], rows: [
      ['Grey volume (MT, consolidated)', ...['FY25', 'FY26'].map(f => n1(yr(f).greyMt)), ...bld.map(r => n1(r.gv))],
      ['Grey realisation (₹/t)', ...['FY25', 'FY26'].map(f => n0(yr(f).greyNsr)), ...bld.map(r => n0(r.gn))],
      ['White cement and putty volume (MT)', ...['FY25', 'FY26'].map(f => n1(yr(f).whiteMt)), ...bld.map(r => n1(r.wv))],
      ['White revenue per tonne (₹, incl. UAE and paints)', ...['FY25', 'FY26'].map(f => n0(yr(f).whiteRevPerT)), ...bld.map(r => n0(r.wr))],
      ['Revenue from operations (₹ cr)', ...['FY25', 'FY26'].map(f => n0(yr(f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹, Screener basis)', ...['FY25', 'FY26'].map(f => n0(yr(f).ebitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...['FY25', 'FY26'].map(f => `**${n0(yr(f).screenerEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
    ], source: 'Q4FY26 presentation (consolidated grey and white net sales and volumes), Screener.in; GAM estimates. Revenue = grey + white net sales × (1 + other operating revenue %).' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹100', `±₹${perT(100)} cr`, `±₹${perSh(100)}`],
      ['Grey volume ±1 MT (at ~₹1,100/t)', `±₹${n0(1 * 1100 / 10)} cr`, `±₹${n0(1 * 1100 / 10 * MULT.base / shares)}`],
      ['Grey price ±1% (~₹50/t) with costs unchanged', `±₹${n0(50 * greyVolSep / 10)} cr`, `±₹${n0(50 * greyVolSep / 10 * MULT.base / shares)}`],
      ['Incentives ±₹50 cr a year', '±₹50 cr', `±₹${n0(50 * MULT.base / shares)}`],
      ['Multiple ±1x', '–', `±₹${n0(1 * (bld[1].ebitda + bld[2].ebitda) / 2 / shares)}`],
    ], source: 'GAM Research' } },
    { callout: `**Our view:** our ₹${n0(bld[1].ept)}/t for FY28E assumes fuel normalises after the West Asia shock, green power and the Mahan coal block start to help, paints earns a small margin and incentives rise; against that, Jaisalmer and the new grinding units start up into a Rajasthan market where rivals also add capacity. The street sits at ~₹1,050-1,190. Each ₹100/t is worth ~₹${perSh(100)} a share.` },
  ],
};

const white = {
  id: 'white-paints', nav: 'White cement, putty, paints & UAE', kicker: 'Beyond grey', title: 'White cement and putty are the niche; paints has reached break-even; the UAE plant was hit by the war',
  blocks: [
    { p: `**White cement and putty.** JK is India's No. 2 white cement maker after UltraTech's Birla White and sells the leading wall-putty brand. FY26 standalone white and putty sales rose 11% to 1.80 MT; consolidated white net sales were ₹3,216 cr (+11%). Management does not disclose its margin and says white cement profitability "has been coming down because of increased competition" but "should not further reduce" (Q4FY26 call). In Q1FY27 white net sales rose 24% (consolidated) because imports from the UAE stopped during the war; management calls this temporary as imports return. The 0.6 MTPA Nathdwara putty plant (₹195 cr) was due in Q2FY27, cutting reliance on toll manufacturers.` },
    { p: `**Paints (JK Maxx, Acro).** Entered to keep putty dealers, with the board capping capital at ₹600 cr. Revenue ₹380 cr with an EBITDA loss of ₹40 cr+ in FY26 (Q4FY26 call), ₹125 cr at break-even in Q1FY27; FY27 guide ₹500-550 cr at break-even, FY28 aim 5-7% margin. Start-up losses: the PLAYBOOK's rule is to value them as the present value of losses to break-even. Here break-even is reached in FY27 on guidance (and in Q1FY27 in fact), so the remaining losses are close to nil; paints stays inside consolidated EBITDA at the group multiple, and we say so rather than value it separately. **UAE (JK Cement Works Fujairah).** White cement, clinker and dry-mix; turnover AED 272 mn (₹656 cr) in FY26 at a small profit before tax (AED 4.3 mn); in Q1FY27 it lost about half its normal volume because ships were unavailable and now sells only in the GCC (Q1FY27 call). **Saifco (60%).** 0.42 MTPA in Kashmir, loss-making; minorities ₹${n0(NCI)} cr.` },
    { exhibit: { type: 'table', title: 'Parts outside grey cement and how we treat them', head: ['Part', 'What we know', 'How we value it'], wide: [1, 2], rows: [
      ['White cement and putty (India)', '1.80 MT in FY26; margin not disclosed, falling with competition', 'Inside consolidated EBITDA per tonne'],
      ['Paints', '₹380 cr revenue, ₹40 cr+ loss (FY26); break-even from Q1FY27', 'Inside EBITDA; PV of losses to break-even ≈ nil'],
      ['UAE white cement plant', '₹656 cr turnover, small profit (FY26); war-hit in FY27', 'Inside EBITDA; lower white volume in FY27E'],
      ['Saifco (60%)', '0.42 MTPA; small losses', `Inside EBITDA; minorities ₹${n0(NCI)} cr deducted at book`],
      ['RMC', '17 plants (Jul-26); ~₹250 cr revenue in FY27 at 4-7% margin', 'Inside EBITDA'],
      ['Coal blocks (Mahan, West of Shahdol)', 'Mahan to supply from end-FY28', 'Capex in net debt; benefit only partly in FY29E per-tonne'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real niche in white cement and putty; a regional grey business with no wide moat',
  blocks: [
    { verdicts: [
      ['White cement and putty', 'Moderate-Strong', 'Near-duopoly with Birla White; leading putty brand; ~91,000 dealers and retailers (Q1FY27 presentation).', 'Steadier, higher-value sales; but margins falling with competition and imports.'],
      ['Grey cost position', 'Moderate', 'Green power 53.5%, WHRS 119 MW, split grinding units near markets; Central India on domestic coal; but North and South depend on petcoke.', 'Cost is competitive, not lowest-in-class.'],
      ['Regional position', 'Moderate', 'Strong in Rajasthan and the North; growing share in Central India; small in the South (4.5 MTPA).', 'Share gains need new plants; North and South capacity-capped.'],
      ['Pricing power', 'Weak', 'Grey realisation +1.3% in FY26 (₹4,773 → ₹4,836/t, consolidated); peers said JK pushed Central India volume (raised on the Q4FY26 call; denied).', 'Margins follow fuel and regional supply.'],
      ['Execution', 'Strong', '6 MTPA commissioned in FY26 on time; Panna about ₹300 cr under budget (Q4FY26 call).', 'Builds capacity at a reasonable cost.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 presentations and calls' },
    { callout: '**Honest verdict:** JK Cement is a good operator with one genuine niche (white cement and putty) attached to a grey cement business that is regional and capital-hungry. ROCE of 14-16% since FY24 (Screener) is a little above the cost of capital; a wide moat would show up as returns well above it. The niche is narrowing as UltraTech pushes Birla White and imports return.' },
  ],
};

module.exports = { grey, white, moat };
