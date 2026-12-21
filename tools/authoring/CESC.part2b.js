// CESC report, part 2b: Kolkata (the licence and its plants), the thermal subsidiaries, and the other distribution areas.
const X = require('./CESC.ctx');
const { F, SA, yr, A26, QS, CLB, n0, n1 } = X;
const fy = ['FY23', 'FY24', 'FY25', 'FY26'], q1 = QS.find(q => q.q === 'Q1FY27'), q0 = QS.find(q => q.q === 'Q1FY26');
const sx = [...fy, ...F.years], hist = k => fy.map(f => yr(f)[k]);

const kolkata = {
  id: 'kolkata', nav: 'Kolkata licence', kicker: 'Core business', title: `Kolkata: ₹${n0(A26.kolEb)} cr of EBITDA from a licence to 2038; losses beat the norm, but regulatory income is shrinking`,
  blocks: [
    { p: `The standalone company (Kolkata distribution plus Budge Budge and Southern) earned EBITDA of ₹${hist('kolEb').map(n0).join(' / ')} cr in FY23-FY26 on sales of ${hist('kolMu').map(n0).join(' / ')} MU, and profit of ₹${hist('kolPat').map(n0).join(' / ')} cr. Distribution losses fell from ${yr('FY23').kolLoss}% to ${A26.kolLoss}% (Q1FY27 ${q1.kolLoss}%) against norms of 9% to 8%: each point below the norm is worth roughly ₹65-95 cr a year (1% of ~12,800 MU bought or generated, valued between the cost of power and the ~₹7.3 tariff), before any sharing of the gain the regulator requires. Budge Budge ran at ${hist('plfBbgs').join('% / ')}% load factor; Southern, an old 135 MW plant, at ${hist('plfSgs').join('% / ')}% (80.9% in Q1FY27). The weak spot is regulatory income: standalone ₹1,135 cr in FY25, ₹535 cr in FY26 and ₹${q1.kolReg} cr in Q1FY27 (₹${q0.kolReg} cr), as surcharges recover more of the cost in the year it is incurred and the FY26 accounts took a ₹576 cr consolidated discounting charge.` },
    { pair: [
      { type: 'column', title: 'Kolkata sales: ~5% a year', unit: 'Units sold (MU)', x: fy, series: [{ name: 'MU', values: hist('kolMu'), fmt: 'num' }], labels: 'all', source: 'Q4FY24 and Q4FY26 presentations' },
      { type: 'line', title: 'Kolkata T&D loss vs the regulator\'s norm', unit: 'Loss (%)', x: [...fy, 'Q1FY27'], series: [{ name: 'Actual', values: [...hist('kolLoss'), q1.kolLoss], fmt: 'n2' }, { name: 'Norm', values: [null, 9, 8.5, 8, null], fmt: 'n1', grey: true }], labels: 'all', min: 4, max: 10, source: 'Presentations; AR FY26 (norms FY24-26)' },
    ] },
    { p: `**Our forecast.** Kolkata EBITDA (company basis, incl. its other and regulatory income) ₹${F.seg.kol.adjEbitda.map(n0).join(' / ')} cr in FY27-29E: an underlying ₹${CLB.kolExReg.map(n0).join(' / ')} cr growing ~5% a year with the regulated equity, plus regulatory income of ₹${CLB.kolReg.map(n0).join(' / ')} cr, falling as the backlog is recovered. Revenue grows ${CLB.kolRevGrowth.join('% / ')}% (units +3-4%, no base-tariff increase assumed until the next control period).` },
    { callout: '**The Kolkata debate:** the street pays 1.9-2.7x book for it. That is fair only if the ~15.5-16.5% allowed return is earned in cash. Standalone return on net worth was 8.7% in FY26 (AR) because a large part of the book is regulatory assets that earn carrying cost, not cash, and because true-ups arrive four years late. We value Kolkata inside the company\'s book at CESC\'s own historical P/B, which already reflects that history.' },
  ],
};

const thermal = {
  id: 'thermal', nav: 'Thermal subsidiaries', kicker: 'Generation', title: 'Haldia and Dhariwal: ₹1,600 cr of EBITDA from 1.2 GW of coal; Dhariwal\'s better tariffs are medium-term contracts',
  blocks: [
    { p: `Haldia (600 MW) sells everything to CESC under a long-term PPA and runs flat out (load factor ${hist('plfHaldia').join('% / ')}%; ${q1.plfHaldia}% in Q1FY27): EBITDA ₹${hist('haldiaEb').map(n0).join(' / ')} cr in FY23-FY26. Dhariwal (600 MW, Maharashtra) has been the problem child: built without a full set of contracts, it now sells 225 MW under medium-term PPAs (Adani Electricity Mumbai, Tata Power, NPCL), 100 MW to Tamil Nadu and 171 MW to Noida Power. EBITDA rose from ₹${n0(yr('FY23').dhariwalEb)} cr (FY23) to ₹${n0(A26.dhariwalEb)} cr (FY26) as new medium-term PPAs replaced cheaper sales: ICICI Securities puts it at 250 MW at ₹5.46/unit for two years (vs ~₹4 before); CARE says the 225 MW of medium-term PPAs are at more than ₹5/unit. Crescent (40 MW, washery rejects): ₹${hist('crescentEb').map(n0).join(' / ')} cr.` },
    { pair: [
      { type: 'line', title: 'Load factors: Haldia full, Dhariwal 80-87%', unit: 'PLF (%)', x: [...fy, 'Q1FY27'], series: [{ name: 'Haldia', values: [...hist('plfHaldia'), q1.plfHaldia], fmt: 'n1' }, { name: 'Dhariwal', values: [...hist('plfDhariwal'), q1.plfDhariwal], fmt: 'n1' }, { name: 'Budge Budge', values: [...hist('plfBbgs'), q1.plfBbgs], fmt: 'n1' }], labels: 'last', min: 50, max: 100, source: 'Presentations; AR FY26' },
      { type: 'stacked', title: 'Thermal subsidiaries\' EBITDA: Dhariwal\'s step-up fades in FY29E', unit: 'EBITDA (₹ crore)', x: sx, series: [{ name: 'Haldia', values: [...hist('haldiaEb'), ...CLB.haldia], fmt: 'num' }, { name: 'Dhariwal', values: [...hist('dhariwalEb'), ...CLB.dhariwal], fmt: 'num' }, { name: 'Crescent', values: [...hist('crescentEb'), ...CLB.crescent], fmt: 'num' }], labels: 'none', source: 'Presentations; GAM estimates (clusterBuild)' },
    ] },
    { p: `**Our forecast:** Haldia ₹${CLB.haldia.map(n0).join(' / ')} cr (regulated, flat), Dhariwal ₹${CLB.dhariwal.map(n0).join(' / ')} cr (the sources disagree on when the better tariff started: ICICI Securities (May-2026) says effective Apr-2025 for two years; the annual report says the 225 MW of PPAs were entered in FY26; CARE (Aug-2026) says they were signed in Q1FY27. We take the later date, hold the tariff through FY28E and assume a modest re-pricing in FY29E. If ICICI Securities\' date is right, the re-pricing comes a year earlier: each ₹1/unit on 225 MW is ~₹160 cr of EBITDA), Crescent ₹${n0(CLB.crescent[0])} cr. Q1FY27: Haldia ₹${q1.haldiaEb} cr (₹${q0.haldiaEb} cr), Dhariwal ₹${q1.dhariwalEb} cr (₹${q0.dhariwalEb} cr).` },
  ],
};

const distribution = {
  id: 'distribution', nav: 'Other distribution', kicker: 'Distribution', title: 'Noida and Chandigarh grow; the franchises are thin; Malegaon has lost money every year',
  blocks: [
    { p: `Noida Power (72.73%) is the jewel outside Kolkata: units ${hist('noidaMu').map(n0).join(' / ')} MU in FY23-FY26, losses ${hist('noidaLoss').join('% / ')}%, EBITDA ₹${hist('noidaEb').map(n0).join(' / ')} cr. Its licence runs to Jun-2029 (CARE): renewal is the base case for any licensee in good standing, but it is a date inside our forecast horizon. Chandigarh (from Feb-2025) earned ₹${n0(A26.cpdlEb)} cr in its first full year with losses of ${A26.cpdlLoss}% (12.5% at takeover). The Rajasthan franchises (Kota, Bharatpur, Bikaner) earn ₹${hist('rajEb').map(n0).join(' / ')} cr on ~2,400 MU. Malegaon is a failure so far: losses of ${hist('malegaonLoss').join('% / ')}% and EBITDA of ₹${hist('malegaonEb').map(n0).join(' / ')} cr; CARE expects CESC to keep supporting it.` },
    { pair: [
      { type: 'stacked', title: 'Other distribution EBITDA', unit: 'EBITDA (₹ crore)', x: sx, series: [{ name: 'Noida', values: [...hist('noidaEb'), ...CLB.noida], fmt: 'num' }, { name: 'Chandigarh', values: [...fy.map(f => yr(f).cpdlEb || 0), ...CLB.cpdl], fmt: 'num' }, { name: 'Rajasthan franchises', values: [...hist('rajEb'), ...CLB.raj], fmt: 'num' }, { name: 'Malegaon', values: [...hist('malegaonEb'), ...CLB.malegaon], fmt: 'num' }], labels: 'none', source: 'Presentations; GAM estimates (clusterBuild)' },
      { type: 'line', title: 'Malegaon: losses of 36-40% six years in', unit: 'AT&C / distribution loss (%)', x: [...fy, 'Q1FY27'], series: [{ name: 'Malegaon', values: [...hist('malegaonLoss'), q1.malegaonLoss], fmt: 'n1' }], labels: 'all', min: 0, max: 50, source: 'Presentations' },
    ] },
    { p: `**Our forecast:** Noida ₹${CLB.noida.map(n0).join(' / ')} cr, Chandigarh ₹${CLB.cpdl.map(n0).join(' / ')} cr, Rajasthan ₹${CLB.raj.map(n0).join(' / ')} cr, Malegaon ₹${CLB.malegaon.map(n0).join(' / ')} cr (losses narrow slowly). Q1FY27: Noida ₹${q1.noidaEb} cr (₹${q0.noidaEb} cr), Chandigarh ₹${q1.cpdlEb} cr, Rajasthan ₹${q1.rajEb} cr (loss 9.21% vs 12.78%), Malegaon ₹${q1.malegaonEb} cr.` },
  ],
};

module.exports = { kolkata, thermal, distribution };
