// Torrent Power report, part 2b: the distribution business, and the gas and coal fleet (incl. Nabha).
const X = require('./TORNTPOWER.ctx');
const { C, D, SA, yr, A26, QS, F, gen, n0, n1, pc1 } = X;
const B = C.business;
const F25 = yr('FY25'), cities = ['Ahmedabad', 'Surat', 'DNH&DD', 'Dahej', 'Bhiwandi', 'Agra', 'SMK'];
const lbl = c => ({ SMK: 'Shil-Mumbra-Kalwa', 'DNH&DD': 'DNH&DD' }[c] || c);
const fy5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const P22 = { plfSugen: 44.31, plfUno: 41.09, plfDgen: 0.10, plfAmgen: 76.88 };
const plf = (f, k) => (f === 'FY22' ? P22[k] : yr(f)[k]);

const distribution = {
  id: 'distribution', nav: 'Distribution', kicker: 'The core', title: 'Distribution: losses of 0.5-3.4% in the licensed areas, franchises turned round; Bhiwandi\'s renewal is the open question',
  blocks: [
    { p: `Licensed sales were ${n0(['Ahmedabad', 'Surat', 'DNH&DD', 'Dahej'].reduce((s, c) => s + A26.mu[c], 0))} MU in FY26 (FY25 ${n0(['Ahmedabad', 'Surat', 'DNH&DD', 'Dahej'].reduce((s, c) => s + F25.mu[c], 0))} MU): Ahmedabad and Surat slipped ~1%, DNH&DD grew 2.7%. Losses are the lowest in India and below the regulator's norms in Ahmedabad (3.35% vs 3.74%) and DNH&DD (1.48% vs 1.62%), which earns incentives. Under GERC's MYT 2024 regulations (FY26-FY30) the return moved to a return-on-capital method, with RoE up to 15.5% on assets capitalised from 1-Apr-2025 subject to milestones; the FY27 tariff order came on 25-Mar-2026. The regulator owes Torrent ₹2,348 cr of accrued regulatory gap at Mar-26, and a further ₹1,053 cr of carrying cost is disputed and not booked (upside if won). Regulated equity is not disclosed; Elara estimates ~₹5,920 cr and Motilal Oswal ₹5,823 cr for the licensed areas.` },
    { p: `${B.franchise} The franchise model is Torrent's edge: it takes over a state utility's worst-performing area, invests in meters and network, and keeps the margin between collections and the input rate it pays the state utility. Loss cuts are the profit, so the gains slow as losses approach the floor: Bhiwandi went from 10.03% to 9.11% in FY26, Agra from 8.63% to 8.42%, Shil-Mumbra-Kalwa from 27.96% to 23.74%. Dholera/MBSIR is licensed but contested by GUVNL and UGVCL; Uttar Pradesh's privatisation plans are an option we do not model.` },
    { exhibit: { type: 'table', title: 'Distribution areas: volumes and losses', head: ['Area', 'Type', 'FY25 MU', 'FY26 MU', 'Growth', 'FY25 loss', 'FY26 loss', 'FY26 norm'], rows: cities.map(c => [lbl(c), ['Bhiwandi', 'Agra', 'SMK'].includes(c) ? 'Franchise' : 'Licence', n0(F25.mu[c]), n0(A26.mu[c]), pc1((A26.mu[c] / F25.mu[c] - 1) * 100), F25.loss[c].toFixed(2) + '%', A26.loss[c].toFixed(2) + '%', A26.lossNorm[c] != null ? A26.lossNorm[c].toFixed(2) + '%' : '–']), source: 'AR FY26 MD&A (sales; actual and normative T&D losses). Franchise contracts: Bhiwandi to Jan-2027, Agra to 2030, Shil-Mumbra-Kalwa to 2040 (AR FY26 note 70).' } },
    { pair: [
      { type: 'column', title: 'T&D PBDIT: +12.5% a year in FY23-26; we model +6-7%', unit: 'Segment PBDIT (₹ crore)', x: ['FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'PBDIT', values: [...['FY23', 'FY24', 'FY25', 'FY26'].map(f => yr(f).tdEb), ...F.seg.td.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Annual reports (segment notes); GAM estimates' },
      { type: 'hbar', title: 'Franchise losses: from 48-59% at takeover to 8-24%', unit: 'T&D loss FY26 (%)', x: ['Agra (59% AT&C at takeover)', 'Bhiwandi (58%)', 'Shil-Mumbra-Kalwa (48%)'], series: [{ name: 'FY26 loss', values: [A26.loss.Agra, A26.loss.Bhiwandi, A26.loss.SMK], fmt: 'n2' }], labels: 'all', source: 'AR FY26; Q1FY27 presentation' },
    ] },
    { callout: `**What we assume:** T&D PBDIT of ₹${F.seg.td.adjEbitda.map(n0).join(' / ')} cr in FY27-29E (+6-7% a year, vs +8% / +17% / +13% in FY24-FY26): regulated equity grows with ~₹2,000 cr a year of network capex, Khavda and Solapur add ~₹100 cr, loss incentives continue but do not repeat FY25-26's step. **Bhiwandi** is the risk: ~3,740 MU, the largest franchise; the 2016 renewal was signed about seven weeks before the old term ended, and management says there is no automatic extension. We assume renewal; our bear case drops it (we estimate ₹600-800 cr of EBITDA; the split is not disclosed).` },
  ],
};

const thermal = {
  id: 'thermal', nav: 'Gas & coal plants', kicker: 'Thermal', title: 'Gas and coal: 2.7 GW of gas that runs when LNG is cheap; AMGEN to 2030; Nabha buys ~₹1,000 cr of contracted EBITDA at ~7x',
  blocks: [
    { p: `${B.gas} Of 2,730 MW of gas, 1,163 MW is tied to long-term buyers (mostly Torrent's own discoms, which pay fixed charges whether or not the plants run); ~1.5-1.6 GW is free to sell merchant or under the government's peak-demand schemes (NVVN tenders in FY24-FY26; Section 11 orders). When power does not pay for spot LNG, Torrent sells the LNG instead: ${B.lng}` },
    { exhibit: { type: 'table', title: 'Thermal plants: load factors (%)', head: ['Plant', 'MW', 'Fuel / buyer', ...fy5, 'Q1FY26', 'Q1FY27'], rows: [
      ['SUGEN', '1,147.5', 'RLNG; 835 MW own discoms + 50 MW MPPTCL', ...fy5.map(f => n1(plf(f, 'plfSugen'))), n1(QS[0].plfSugen), n1(QS[1].plfSugen)],
      ['UNOSUGEN', '382.5', 'RLNG; 278 MW own discoms', ...fy5.map(f => n1(plf(f, 'plfUno'))), n1(QS[0].plfUno), n1(QS[1].plfUno)],
      ['DGEN', '1,200', 'RLNG; no long-term buyer', ...fy5.map(f => n1(plf(f, 'plfDgen'))), n1(QS[0].plfDgen), n1(QS[1].plfDgen)],
      ['AMGEN', '362', 'Domestic coal; own discom (to Dec-2030)', ...fy5.map(f => n1(plf(f, 'plfAmgen'))), n1(QS[0].plfAmgen), n1(QS[1].plfAmgen)],
      ['Nabha', '1,400', 'Coal (SECL/NCL); PSPCL 25-year PPA', '–', '–', '–', '–', '–', '–', 'from 25-Jun'],
    ], source: 'AR FY24-FY26 (operating tables); Q1FY27 presentation' } },
    { pair: [
      { type: 'stacked', title: 'Generation PBDIT: ₹1,148-1,654 cr, then Nabha', unit: 'Segment PBDIT (₹ crore)', x: ['FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Existing fleet', values: [...['FY23', 'FY24', 'FY25', 'FY26'].map(f => yr(f).genEb), ...gen.map(g => g.exEb)], fmt: 'num' }, { name: 'Nabha', values: [0, 0, 0, 0, ...gen.map(g => Math.round(g.nabE))], fmt: 'num' }], labels: 'none', source: 'Annual reports; GAM estimates (genBuild)' },
      { type: 'column', title: 'Q1FY27: gas load factor 31.7% → 19.3% as spot LNG hit ~US$20', unit: 'Plant load factor (%)', x: ['Gas fleet', 'AMGEN (coal)', 'Wind', 'Solar'], series: [{ name: 'Q1FY26', values: ['plfGas', 'plfAmgen', 'plfWind', 'plfSolar'].map(k => QS[0][k]), fmt: 'n1' }, { name: 'Q1FY27', values: ['plfGas', 'plfAmgen', 'plfWind', 'plfSolar'].map(k => QS[1][k]), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { p: `${B.coal} At ₹6,889 cr for ~₹1,000 cr of annual EBITDA, Torrent paid ~6.9x EBITDA for a contracted, available plant: cheaper than its own ${n1(X.MULT.base)}x and, financed with ~7.6% debt, accretive from the first full year (~₹1,000 cr EBITDA less ~₹325 cr depreciation and ~₹520 cr interest). It also adds ~₹6,500 cr of debt and a single-buyer exposure to PSPCL, a state utility with a history of late payments.` },
    { callout: `**What we assume:** the existing fleet earns ₹${gen.map(g => n0(g.exEb)).join(' / ')} cr of PBDIT in FY27-29E (FY26 ₹${n0(A26.genEb)} cr): Q1FY27's spot-LNG squeeze lasts into Q2, then JERA and BP term cargoes from 2027 and a looser LNG market lift merchant gas and RLNG sales back towards the FY24-FY26 range, not to FY23's peak. Nabha ₹${gen.map(g => n0(g.nabE)).join(' / ')} cr (FY27E is 280 days). RLNG trading margins were thin in FY25-FY26 (₹104 cr and ₹47 cr on revenue less purchases); the gain shows up in fixed-cost recovery when the plants run.` },
  ],
};

module.exports = { distribution, thermal };
