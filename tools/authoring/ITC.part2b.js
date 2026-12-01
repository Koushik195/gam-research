// ITC report, part 2b: industry and the Feb-2026 tax change; tailwind test.
const X = require('./ITC.ctx');
const { C, n0, n1, BL, volIdx, YRS, DV } = X;
const T = C.tax;

const industry = {
  id: 'industry', nav: 'Industry & the tax change', kicker: 'Industry', title: 'The Feb-2026 tax reset: cess out, 40% GST on the retail price and a new specific excise; incidence up ~35%',
  blocks: [
    { p: 'Indian tobacco use is dominated by bidis and chewing tobacco; legal cigarettes are a small share of consumption but most of the tax. ITC is the clear market leader; the other listed makers are Godfrey Phillips (Marlboro under licence, Four Square, Red & White) and VST Industries. Until 31-Jan-2026 a cigarette carried GST at 28% of the transaction value, a GST compensation cess (5% ad valorem plus a specific rate per 1,000 sticks), the National Calamity Contingent Duty (NCCD) and a token basic excise duty. The compensation cess was always meant to end once the states\' compensation loans were repaid; the government used that moment to raise the tax.' },
    { exhibit: { type: 'table', title: 'What changed on 1-Feb-2026 (per 1,000 sticks)', head: ['Category', 'Compensation cess until 31-Jan-2026', 'Central excise from 1-Feb-2026', 'GST'], rows: [
      ['Non-filter, up to 65 mm', '5% + ₹2,076', '₹2,050', '28% of transaction value → 40% of retail price'],
      ['Non-filter, 65-70 mm', '5% + ₹3,668', '₹3,600', 'same'],
      ['Filter, up to 65 mm', '5% + ₹2,076', '₹2,100', 'same'],
      ['Filter, 65-70 mm', '5% + ₹2,747', '₹4,000', 'same'],
      ['Filter, 70-75 mm', '5% + ₹3,668', '₹5,400', 'same'],
      ['Other (longer / non-standard)', '36% + ₹4,170', '₹8,500', 'same'],
      ['NCCD; basic excise duty', 'NCCD; BED ₹5-10', 'NCCD continues; the new excise notification supersedes No. 3/2019-CE', '–'],
    ], source: 'CBIC press release 17-Jul-2017 (last cess revision); excise notification of 31-Dec-2025 under s.5A Central Excise Act (SCC Online, 3-Jan-2026); Business Today (1-Jan and 31-Jan-2026); ITC Q4FY26 deck ("from 28% of transaction value to 40% of retail sale price")' } },
    { p: `**How it flows into ITC's numbers.** (1) *Revenue:* the cess and GST were never in ITC's revenue, but the new excise is, so gross cigarette revenue jumped 81% in Q1FY27 while revenue net of excise fell 25%: we forecast on net revenue. (2) *Price:* the ad valorem 5% cess has gone, but GST moved from 28% of ITC's selling price to 40% of the retail price, and the specific duty is higher for every filter length above 65 mm. Brokers put the overall increase at ~35% (ICICI Direct). ITC raised prices ~22-25% by Q1FY27 in steps and is still raising them (12-13% more needed over two quarters to restore pre-hike EBIT per stick, per ICICI Direct). (3) *Volume:* Q1FY27 volumes fell ~5%, better than the 8-10% the street feared, helped by trade stocking at old prices (ICICI Direct) and more than 30 portfolio moves (new launches across segments, KSFT slims to make down-trading EBIT-neutral, a stronger Longs range, per JM). (4) *Margin:* EBIT margin on net revenue fell from 71% to 62.5% (standalone) because ITC absorbed part of the tax. Our model: volumes ${BL.volumeGrowth.map(v => (v > 0 ? '+' : '') + v + '%').join(' / ')} and net realisation per stick ${BL.realisationGrowth.map(v => (v > 0 ? '+' : '') + v + '%').join(' / ')} in ${YRS.join(' / ')}, so FY29E volumes are ~${n0(100 - volIdx[3])}% below FY26; EBIT margin back to ~69% from FY28E.` },
    { callout: `**Illicit trade.** ITC estimates illicit cigarettes at about a third of the legal industry and a ~₹23,000 cr annual loss to the exchequer; Euromonitor ranks India the 4th largest illicit market. Every rupee of tax widens the price gap with smuggled and duty-evaded packs. Crisil expected industry volumes to fall 6-8% in FY27 (Business Today, 31-Jan-2026). This is the variable we cannot forecast with confidence; it sits in the bear case.` },
    { p: `**FMCG and paper, briefly.** Listed FMCG companies traded ${Math.abs(DV.fmcg.move)}% below their five-year median P/E on 30-Sep-2026 (median of ten peers, ITC excluded): urban demand slowed, West Asia pushed up edible oil, fuel and packaging costs, and quick commerce is changing distribution. Paperboard prices fell in FY25-26 under cheap Chinese and Indonesian imports and costly wood; a minimum import price on virgin multi-layer paperboard ran to 30-Sep-2026 and the DGTR recommended anti-dumping duty on Indonesia (pending the Finance Ministry).` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: consumption growth helps FMCG-Others, but the biggest force on ITC in FY27 is a headwind from tax',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the sector tailwind reach ITC?', head: ['Driver', 'Direction', 'Does it reach ITC?', 'Evidence'], wide: [3], rows: [
      ['Rising consumption, premiumisation, new channels', 'Tailwind', 'Yes, in FMCG-Others', 'Q1FY27 FMCG-Others +12% standalone (+16% ex-staples); e-commerce, quick commerce and modern trade 34% of FMCG sales (FAQ Q10)'],
      ['Cigarette taxation', 'Headwind', 'Fully', 'Incidence +~35% from 1-Feb-2026; Q1FY27 cigarette EBIT −35%'],
      ['Illicit trade', 'Headwind', 'Fully', '~1/3 of the legal market already; new tax widens the arbitrage'],
      ['Commodity costs (West Asia)', 'Headwind', 'Partly', 'Edible oil, fuel, soap noodles, packaging; hedges and inventory cushioned Q1'],
      ['Wheat and leaf prices', 'Mixed', 'Yes', 'Benign wheat hurt atta revenue; ITC\'s own leaf procurement protects cigarette costs'],
      ['Paper import protection', 'Tailwind', 'Yes', 'MIP to 30-Sep-2026; ADD on Indonesia recommended'],
      ['FMCG sector de-rating', 'Headwind for the multiple', 'Yes', 'FMCG peers −27.4% vs five-year medians; ITC itself −32.4%'],
    ], source: 'ITC Q1FY27 deck and FAQ; Screener.in; GAM Research' } },
    { callout: '**Verdict:** FY27 is a tax year, not a consumption year, for ITC. The consumer tailwind is real but reaches only the part of the company that makes ~8% of its profit. Our FY27E EBITDA falls ~14%; growth returns in FY28E only if price increases stick without a large shift to illicit packs.' },
  ],
};

module.exports = { industry, tailwind };
