// ICICI Lombard report, part 3: underwriting (claims and costs), distribution and growth, investments and accounting basis.
const X = require('./ICICIGI.ctx');
const { C, K, Q1, SG, AS, F, n0, n1, oneOffPat } = X;
const QA = SG.quarterly.find(q => q.q === 'Q1FY26'), QB = SG.quarterly.find(q => q.q === 'Q1FY27');
const DECK = 'Company investor presentations Q4FY26 and Q1FY27; MOSL and Emkay Q1FY27 notes';

const underwriting = {
  id: 'underwriting', nav: 'Claims & costs', kicker: 'Underwriting', title: `Claims ratio ${Q1.lossRatio}% in Q1FY27, the worst since the Delta wave; 3.8 points were one-offs, the rest was health and fire`,
  blocks: [
    { p: `The claims ratio (net incurred claims ÷ net earned premium) was 70.8% in FY24, 70.6% in FY25 and 71.1% in FY26, then ${Q1.lossRatio}% in Q1FY27 (${Q1.lossRatioPrev}% a year earlier). Two items explain about half of the jump: two large fire claims (₹${Q1.fireLoss} cr, 1.0 point of combined ratio) and ₹${Q1.motorTpReserve} cr of extra motor third-party reserves after the Supreme Court's 11-Jun-2026 ruling that compensation for a homemaker victim must assume at least ₹30,000 a month (2.8 points; Emkay 16-Jul-2026). The rest is real: health claims ${QB.lossHealth}% vs ${QA.lossHealth}% (the industry also saw higher claims incidence, MOSL), motor OD ${QB.lossMotorOd}% vs ${QA.lossMotorOd}%. Costs were mixed: commission rose to ${Q1.commissionRatio}% of net written premium while operating expenses fell 1.3 points to ${Q1.opexRatio}% (MOSL 15-Jul-2026). Combined ratio ${Q1.combinedRatio}%, ${Q1.combinedRatioExOneOffs}% before the two items (${Q1.combinedRatioPrev}% in Q1FY26).` },
    { pair: [
      { type: 'column', title: 'Underwriting result: a loss every year', unit: '₹ crore; FY27-29E GAM', x: 'fin.labels', series: [{ name: 'Underwriting result', ref: 'kpi.uwResult', fmt: 'num' }], labels: 'all', from: 'FY20', source: `MOSL 15-Jul-2026 (history); GAM estimates` },
      { type: 'line', title: 'Claims and expense ratios, with our forecasts', unit: 'Claims ÷ NEP and (commission + opex) ÷ NWP (%); FY27-29E GAM', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Claims ratio', values: [75.1, 72.4, 70.8, 70.6, 71.1, Q1.lossRatio, ...AS.lossRatio], fmt: 'pct' }, { name: 'Expense ratio', values: [33.8, 32.1, 32.5, 32.2, 32.3, Q1.commissionRatio + Q1.opexRatio, ...AS.expenseRatio], fmt: 'pct' }], labels: 'all', min: 25, max: 80, source: `${DECK}; GAM estimates` },
    ] },
    { callout: `**Our forecast.** We carry Q1 in full: FY27E claims ratio ${AS.lossRatio[0]}% (an underlying ~71.3%, the FY26 level, plus the one-offs), then ${AS.lossRatio[1]}% and ${AS.lossRatio[2]}% as fire normalises and pricing catches up with the court ruling. Expenses ease from ${AS.expenseRatio[0]}% to ${AS.expenseRatio[2]}% of NWP. Combined ratio {{F.combinedRatio.0|pct}} / {{F.combinedRatio.1|pct}} / {{F.combinedRatio.2|pct}}, between Emkay (104.5 / 102.6 / 101.2%) and HSIE (106% / 104% for FY27-28E). Underwriting stays a loss: ₹{{F.uwResult.0|num}} / {{F.uwResult.1|num}} / {{F.uwResult.2|num}} cr. Each point of combined ratio is ~₹215 cr of FY28E profit after tax (~7%).` },
  ],
};

const growth = {
  id: 'growth', nav: 'Distribution & growth', kicker: 'Growth', title: 'Premium +10% in Q1FY27: motor and retail health up strongly, commercial lines down 14% by choice',
  blocks: [
    { p: `Gross written premium rose 10.0% to ₹${n0(Q1.gwp)} cr in Q1FY27 and gross direct premium 7.5% to ₹${n0(Q1.gdpi)} cr, against industry growth of ${Q1.industryGrowth}%. By line: motor +14.0% (₹${n0(QB.motor)} cr; new-vehicle sales from non-OEM channels, especially two-wheelers and commercial vehicles), health +24.2% (₹${n0(QB.health)} cr; individual +61.4%, group employer-employee +21.4%), property and casualty −13.8% (fire −32.1%) (q1deck p.7-9). The company says it will not follow "irrational" fire pricing; SME business is now over a third of commercial lines (MOSL). Long-term policies were 53.4% of retail health vs 31.8% a year earlier, and the share of new health policies with a sum insured of ₹10 lakh or more rose to 96.4% (q1deck p.8; MOSL).` },
    { pair: [
      { type: 'column', title: 'Q1 premium by line, YoY', unit: 'GDPI (₹ crore)', x: ['Motor', 'Health, travel, PA', 'Property & casualty'], series: [{ name: 'Q1FY26', values: [QA.motor, QA.health, QA.pnc], fmt: 'num' }, { name: 'Q1FY27', values: [QB.motor, QB.health, QB.pnc], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.7-9' },
      { type: 'column', title: 'Our premium forecast', unit: 'GWP (₹ crore); FY27-29E GAM', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'GWP', values: [K.FY24.gwp, K.FY25.gwp, K.FY26.gwp, ...F.gwp], fmt: 'num' }], labels: 'all', source: `${DECK}; GAM estimates` },
    ] },
    { callout: `**Our view.** GWP growth of ${AS.gwpGrowth.join('% / ')}% (FY27-29E): motor and retail health carry FY27 while fire shrinks; from FY28 commercial pricing should stop falling (management saw "early signs of recovery", MOSL). MOSL (+11.6% / +12.7%) and Emkay (+9.9% / +13.3%) are close; we do not assume share gains in group health or crop.` },
  ],
};

const invest = {
  id: 'investments', nav: 'Investments & accounting', kicker: 'Investments and accounting', title: 'A ₹60,579 cr book earning ~8%: realised gains halved in Q1FY27, and the company stays on Indian GAAP this year',
  blocks: [
    { p: `Investment income was ₹${n0(Q1.invInc)} cr in Q1FY27 vs ₹${n0(Q1.invIncPrev)} cr, as realised capital gains (net of impairments) fell to ₹${Q1.capGains} cr from ₹${Q1.capGainsPrev} cr (q1deck p.2). Over a full year the book earned 8.42% in FY25 and 8.47% in FY26 on a realised basis (q4deck p.18). Equities are 18% of the book at cost; under Indian GAAP, unrealised gains and losses sit in a fair value change account outside profit and net worth (a ₹1,008 cr unrealised loss at Mar-2026, a ₹621 cr gain at Jun-2026). Profit therefore moves with markets only through what the company chooses to sell.` },
    { p: '**Accounting basis.** Star Health moved to Ind AS 117 from Q1FY27. ICICI Lombard did not: its Q1FY27 results were audited under AS 25 and IRDAI\'s financial-statement regulations (auditors\' report, 15-Jul-2026), and the company said on the Q1 call that Ind AS implementation is deferred to FY28 (Quartr summary; the transcript itself could not be read). So our history and forecasts are all Indian GAAP. Ind AS would spread acquisition costs and move unrealised gains into profit; Emkay lists "Ind-AS-led earnings" among possible re-rating triggers. We do not model it.' },
    { callout: `**Which profit do we value?** Reported Indian GAAP profit, as every broker does for ICICI Lombard. FY27E (₹{{F.pat.0|num}} cr) includes Q1's one-offs (₹${n0(oneOffPat)} cr after tax at our rate); excluding them is a sensitivity row in the valuation. The yield we assume (${AS.investmentYield.join('% / ')}%) includes realised gains at about the FY25-FY26 pace.` },
  ],
};

module.exports = { underwriting, growth, invest };
