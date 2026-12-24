// UCO Bank report, part 3: loan franchise and mix, spread and NIM, asset quality and credit cost, deposits and funding.
const X = require('./UCOBANK.ctx');
const { SG, F, fin, fi, n0, n1, n2, pc1, Q1, QK, AK, G27 } = X;
const qx = QK.map(q => q.q), qv = k => QK.map(q => q[k] ?? null);
const Sq = SG.quarterly, Sa = SG.annual, RM = SG.retailMix.rows, NP = SG.segmentNpa.rows;
const yoy = k => pc1((Sq[2][k] / Sq[0][k] - 1) * 100);
const i23 = fi('FY23'), yrs = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], ix = yrs.map(fi);
const r2 = v => Math.round(v * 100) / 100;

const franchise = {
  id: 'franchise', nav: 'Loan book & mix', kicker: 'Franchise', title: 'Growth of 21% a year, led by retail, farm and small-business loans (two-thirds of the book)',
  blocks: [
    { p: `Gross advances grew ${Q1.advancesGrowth}% in the year to Jun-2026 to ₹${n0(Q1.grossAdvances)} cr, well above the 12-14% guidance and the system. Growth came from the RAM book (retail, agriculture and MSME), which grew 25.3% and is now ${Q1.ramShare}% of domestic advances, inside the 62-65% target: retail +${Q1.retailGrowth}% (home loans +${Q1.homeLoanGrowth}%, vehicle loans +${Q1.vehicleLoanGrowth}%), agriculture +${Q1.agriGrowth}%, MSME +${Q1.msmeGrowth}%. Domestic corporate loans grew ${yoy('corporate')}, with NBFCs the largest single industry exposure (₹29,231 cr, 11.9% of advances). Management will keep RAM at ~65% and "grow more than the industry" (Q1FY27 call).` },
    { exhibit: { type: 'table', title: 'Gross advances by book, ₹ crore', head: ['Book', 'Mar-25', 'Mar-26', 'Jun-25', 'Jun-26', 'YoY'], rows: [
      ...SG.lines.map(l => [l.name, n0(Sa[0][l.key]), n0(Sa[1][l.key]), n0(Sq[0][l.key]), n0(Sq[2][l.key]), yoy(l.key)]),
      { hl: true, cells: ['**Total gross advances**', `**${n0(Sa[0].total)}**`, `**${n0(Sa[1].total)}**`, `**${n0(Sq[0].total)}**`, `**${n0(Sq[2].total)}**`, `**${yoy('total')}**`] },
    ], source: 'Q4FY26 presentation p6, p8, p33; Q1FY27 presentation p7, p9' } },
    { exhibit: { type: 'table', title: 'Inside retail: home and vehicle loans drive growth (₹ crore)', head: ['Product', 'Jun-25', 'Mar-26', 'Jun-26', 'YoY'], rows: RM.map(r => [r.line, n0(r.Q1FY26), n0(r.Q4FY26), n0(r.Q1FY27), pc1((r.Q1FY27 / r.Q1FY26 - 1) * 100)]), source: SG.retailMix.src } },
    { callout: `**So what:** the growth is real and in the right places for a PSU bank (secured retail, priority-sector farm and MSME loans), but it is running at almost twice deposit growth (+${Q1.depositGrowth}%), which cannot last. We take loan growth down from 21% to {{F.aumGrowth.0|pct}} in FY27E, {{F.aumGrowth.1|pct}} in FY28E and {{F.aumGrowth.2|pct}} in FY29E.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'NIM has held at ~3% because deposits repriced down; guidance of 2.8-2.9% is conservative, but there is little upside',
  blocks: [
    { p: `The bank's global NIM was ${QK[2].nim}% in Q1FY27 (domestic 3.24%), against ${AK.FY26.nim}% for FY26 and ${AK.FY24.nim}% for FY24. Loan yields fell after the 2025 repo cuts (global yield on advances 8.26% in Q1FY26 to 7.79% in Q1FY27), but funding costs fell faster as term deposits repriced (cost of deposits 4.84% to 4.70%, cost of funds 4.73% to 4.36%). Management kept FY27 NIM guidance at ${G27.nim}; retail loans are linked to the repo rate and MCLR was raised only 5bp in July (Q1FY27 presentation p25; call p15-16).` },
    { pair: [
      { type: 'column', title: 'Bank-reported NIM: steady near 3%', unit: 'NII ÷ average interest-earning assets (%), global', x: ['FY24', 'FY25', 'FY26', ...qx], series: [{ name: 'NIM', values: [AK.FY24.nim, AK.FY25.nim, AK.FY26.nim, ...qv('nim')], fmt: 'pct' }], labels: 'all', min: 2, max: 3.5, source: 'Q4FY25 presentation p24; Q4FY26 presentation p24; Q1FY27 presentation p25' },
      { type: 'line', title: 'Our basis: yield and funding cost both drift down', unit: '% of average net advances (yield, NII) or average deposits + borrowings (cost)', x: yrs, series: [{ name: 'All interest ÷ advances', values: ix.map(i => r2(fin.yieldOnAum[i])), fmt: 'pct' }, { name: 'Cost of funds', values: ix.map(i => r2(fin.costOfFunds[i])), fmt: 'pct' }, { name: 'NII ÷ advances', values: ix.map(i => r2(fin.nim[i])), fmt: 'pct' }], labels: 'ends', min: 0, max: 14, source: 'Screener.in (standalone); GAM estimates' },
    ] },
    { callout: `**Our view:** NII ÷ average advances goes from ${n2(fin.nim[fi('FY26')])}% (FY26) to {{F.nim.0|pct}} in FY27E and {{F.nim.2|pct}} by FY29E: loan yields keep falling slowly as the book shifts to home loans, and the bank must pay up for deposits to fund growth. Our measure divides by loans, not by all earning assets, so it reads above the bank's ~3% (about a third of assets at Mar-26 were lower-yielding bonds, cash and other items).` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality & credit cost', kicker: 'Asset quality', title: 'The bad-loan cycle is over: net NPA 0.25%, provisions cover 98%; farm loans carry most of what is left',
  blocks: [
    { p: `Gross NPAs fell from ${AK.FY23.gnpa}% (Mar-23) to ${QK[2].gnpa}% in Jun-2026 and net NPAs from ${AK.FY23.nnpa}% to ${QK[2].nnpa}%. The provision coverage ratio is ${QK[2].pcr}% including written-off loans and ${QK[2].pcrExTwo}% without them, among the highest in the sector. New bad loans are small: fresh slippage was ₹424 cr in Q1FY27 (0.63% annualised) against ₹217 cr of cash recovery and upgrades, and stressed loans above ₹1 cr (SMA) were ₹${n0(Q1.smaOver1cr)} cr, 0.36% of advances. Of the ₹5,667 cr gross NPA stock, ₹3,495 cr is agriculture (8.97% of farm loans), the slow-to-recover part of every PSU bank's book (Q1FY27 presentation p32, p34; call p14).` },
    { exhibit: { type: 'table', title: 'Gross NPA by book, ₹ crore and % of the book', head: ['Book', 'Mar-26 NPA', '% of book', 'Jun-26 NPA', '% of book'], rows: [
      ['Retail', n0(NP[0].npa), `${NP[0].pct}%`, '581', '0.81%'],
      ['Agriculture', n0(NP[1].npa), `${NP[1].pct}%`, '3,495', '8.97%'],
      ['MSME', n0(NP[2].npa), `${NP[2].pct}%`, '1,446', '3.06%'],
      ['Corporate', n0(NP[3].npa), `${NP[3].pct}%`, '145', '0.17%'],
    ], source: 'Q4FY26 presentation p33; Q1FY27 presentation p34' } },
    { pair: [
      { type: 'line', title: 'Gross and net NPA: halved in three years', unit: '% of advances', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Gross NPA', values: [AK.FY23.gnpa, AK.FY24.gnpa, AK.FY25.gnpa, AK.FY26.gnpa, QK[2].gnpa], fmt: 'pct' }, { name: 'Net NPA', values: [AK.FY23.nnpa, AK.FY24.nnpa, AK.FY25.nnpa, AK.FY26.nnpa, QK[2].nnpa], fmt: 'pct' }], labels: 'ends', min: 0, max: 5.5, source: 'Q4FY24-Q1FY27 presentations; Screener.in quarters (Mar-23)' },
      { type: 'column', title: 'Credit cost: provisions ÷ average advances', unit: 'All provisions excluding tax ÷ average net advances (%)', x: yrs, series: [{ name: 'Credit cost', values: ix.map(i => r2(fin.creditCost[i])), fmt: 'pct' }], labels: 'all', min: 0, max: 1.4, source: 'Bank presentations (provisions); GAM estimates' },
    ] },
    { callout: `**Our view:** with ₹1,900 cr of ECL buffer built by Mar-26 (60% of the need, the rest over 4-5 quarters, call p15) and the 2027 ECL switch largely pre-funded, we keep credit cost at {{F.creditCost.0|pct}} in FY27E (guidance ${G27.creditCost}; 0.39% annualised in Q1) and {{F.creditCost.1|pct}} after. The risk is the agriculture book and the fast-growing MSME and vehicle loans once they season.` },
  ],
};

const funding = {
  id: 'funding', nav: 'Deposits & funding', kicker: 'Funding', title: 'Deposits are the constraint: growth of 11% against loans at 21%, and the CD ratio is at the top of its range',
  blocks: [
    { p: `Deposits were ₹${n0(Q1.deposits)} cr in Jun-2026 (+${Q1.depositGrowth}% YoY, inside the ${G27.depositGrowth} guidance). Current deposits grew 16.2% and savings 11.8%, so the domestic CASA ratio was ${QK[2].casa}% (₹${n0(Q1.casaDomestic)} cr), below the ${G27.casa} target and down from ${QK[1].casa}% at Mar-26 (quarter-end CASA is seasonally high in March). The credit-to-deposit ratio reached ${Q1.cdRatio}%, the top of the ${G27.cdRatio} target: from here loans can only grow as fast as deposits. Management's answer is digital: ~70% of fixed deposits are now opened digitally, and it is launching bundled CASA products (call p3, p10-11).` },
    { exhibit: { type: 'table', title: 'Funding at a glance', head: ['', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], rows: [
      ['Deposits (₹ crore)', n0(AK.FY24.deposits), n0(AK.FY25.deposits), n0(AK.FY26.deposits), n0(Q1.deposits)],
      ['Deposit growth (YoY)', pc1((AK.FY24.deposits / AK.FY23.deposits - 1) * 100), pc1((AK.FY25.deposits / AK.FY24.deposits - 1) * 100), pc1((AK.FY26.deposits / AK.FY25.deposits - 1) * 100), `+${Q1.depositGrowth}%`],
      ['Domestic CASA ratio', `${AK.FY24.casa}%`, `${AK.FY25.casa}%`, `${AK.FY26.casa}%`, `${QK[2].casa}%`],
      ['Net advances ÷ deposits', `${n1(AK.FY24.aum / AK.FY24.deposits * 100)}%`, `${n1(AK.FY25.aum / AK.FY25.deposits * 100)}%`, `${n1(AK.FY26.aum / AK.FY26.deposits * 100)}%`, `${n1(Q1.netAdvances / Q1.deposits * 100)}%`],
      ['Cost of funds (bank)', `${AK.FY24.costOfFunds}%`, `${AK.FY25.costOfFunds}%`, `${AK.FY26.costOfFunds}%`, `${QK[2].costOfFunds}%`],
    ], source: 'Q4FY24-Q1FY27 presentations; net advances ÷ deposits is our arithmetic (the bank\'s CD ratio of 82.08% uses gross advances)' } },
    { callout: `**Our view:** loan growth will converge on deposit growth. We grow net advances {{F.aumGrowth.0|pct}} in FY27E (deposits and borrowings fund the gap) and take cost of funds from ${n2(fin.costOfFunds[fi('FY26')])}% (FY26, our basis) to {{F.costOfFunds.0|pct}} in FY27E and {{F.costOfFunds.2|pct}} in FY29E, i.e. no further help from repricing.` },
  ],
};

module.exports = { franchise, spread, quality, funding };
