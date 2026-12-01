// United Breweries report, part 6: glossary and statement notes.
const X = require('./UBL.ctx');
const { n0, n1, F, AS0, FY26, Q1, pre, OI } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Case', 'The beer industry\'s volume unit: 12 bottles of 650 ml (7.8 litres)'],
      ['Net sales / gross revenue', `Gross revenue includes the excise duty UBL collects for the states (₹${n0(FY26.excise)} cr, 47% of FY26 gross revenue); net sales are after excise`],
      ['State beverages corporation', 'A state-owned company that is the only wholesale buyer of liquor in its state (Telangana\'s TGBCL, for example); it approves base prices and pays on its own schedule'],
      ['Base price / MRP', 'The ex-brewery price a state allows UBL to charge; excise, margins and taxes are added on top to reach the maximum retail price'],
      ['CBU (contract brewing unit)', 'A third-party brewery that brews UBL brands; UBL reports that business net in one line, so more CBU volume lowers reported revenue per case'],
      ['Sell-in / sell-out', 'Sell-in: what UBL ships to depots and distributors (reported volume). Sell-out: what consumers buy. Q1FY27: +9% / +13% as channel stock was cut 20%'],
      ['Premium / mainstream / strong', 'Premium: Kingfisher Ultra, Ultra Max, Heineken, Heineken Silver, Amstel. Mainstream: Kingfisher lager. Strong beer (above ~5% alcohol): Kingfisher Strong, Smooth'],
      ['AIB taxation', 'Alcohol-in-beverage: excise charged on the alcohol content rather than volume or price slab (Karnataka from 11-May-2026); favours low-alcohol drinks like beer'],
      ['MML', 'Maharashtra Made Liquor: a low-tax spirits category for local makers created in 2025'],
      ['New bottle infusion', 'Buying new glass bottles to top up returned (reused) bottles; costs more than collecting old ones'],
      ['CCI / leniency', 'Competition Commission of India. A company that reports a cartel (leniency applicant) can get its penalty cut: 100% for AB InBev, 40% for UBL, 20% for Carlsberg in the 2021 beer case'],
      ['DRT', 'Debt Recovery Tribunal: it ordered UBL to withhold payments on shares held by Vijay Mallya and related holders'],
      ['Emphasis of matter', 'An auditor\'s note drawing attention to an uncertainty (here the CCI penalty and the Bihar lease) without qualifying the opinion'],
      ['EBITDA (ours vs company)', 'We (and Screener, Motilal Oswal) exclude other income; UBL\'s own EBITDA includes it (FY26 ₹850 cr vs ₹806 cr)'],
      ['EPS before exceptional items', `EPS excluding one-offs such as land gains, severance and labour-code charges; the basis of our multiple history (FY26 ₹${n1(pre[2026])} vs ₹${FY26.eps} reported)`],
      ['Sep-28E EPS', 'The EPS a buyer looks at in September 2027: half FY28E + half FY29E'],
      ['Forward P/E', 'Share price ÷ the next full financial year\'s EPS (house rule: from April a date looks two years ahead, e.g. Apr-2021 → FY23)'],
      ['Trough rule', 'A forward year is left out of the multiple history if its EPS is a loss or below half the best of the previous three years'],
      ['Sector factor / thin-peer-set rule', 'How far the sector\'s P/E (or EV/EBITDA) at 30-Sep-2026 sits from its five-year median, applied to the stock\'s own median. With fewer than three natural peers (alcobev here), the FMCG factor for names outside the set is used'],
      ['DCF / FCFF / Ke', 'Discounted cash flow; free cash flow to the firm; cost of equity (risk-free 6.5% + beta 0.9 × equity premium 6% = 11.9%)'],
    ], source: 'GAM Research' } },
  ],
};

const SPLIT = 'Screener\'s line nets exceptional items';
const statementNotes = {
  'sales@FY21': '−35%: COVID lockdowns closed liquor retail in the peak summer quarter.',
  'ebitdaMargin@FY21': 'Fixed costs on far lower volume.',
  'pat@FY21': '−73%: EPS ₹4.3, the trough of the decade.',
  'sales@FY22': '+38%: recovery from COVID.',
  'cfo@FY22': '₹900 cr: working capital released; net cash peaked at ~₹900 cr.',
  'sales@FY23': '+28%: full recovery and price increases.',
  'ebitdaMargin@FY23': '−3.7pp to 8.2%: glass, barley and freight costs ran ahead of state price approvals.',
  'otherIncome@FY23': `${SPLIT}: −₹32 cr.`,
  'pat@FY23': '−17%: margin squeeze; exceptional items −₹23 cr after tax.',
  'cfo@FY23': 'Negative: inventory and receivables built up.',
  'pat@FY24': '+35%: margins partly recovered.',
  'cfo@FY24': '₹70 cr: receivables jumped ₹907 cr (state corporations).',
  'otherIncome@FY25': `${SPLIT}: −₹26 cr of severance.`,
  'capex@FY26': `₹${n0(FY26.capex)} cr standalone: breweries, can lines, coolers (₹255 cr in FY25).`,
  'dep@FY26': '+17%: coolers, can lines, the leased Ilios brewery.',
  'otherIncome@FY26': `Screener ₹100 cr = other income ₹45 cr + exceptional items +₹55 cr (land gain ₹${n1(FY26.excLandGain)} cr less labour codes ₹${n1(-FY26.excLabourCodes)} cr).`,
  'pat@FY26': '−7% reported; −19% before exceptional items (₹461 cr → ₹374 cr).',
  'eps@FY26': `₹${FY26.eps} reported, ₹${n1(pre[2026])} before exceptional items; dividend ₹10.`,
  'sales@Q2FY26': '−3%: volume −3% (MOSL); Q2 is the monsoon quarter.',
  'sales@Q4FY26': '−3% on volume +4%: revenue per case −6% as more beer came from contract brewers.',
  'otherIncome@Q3FY26': `${SPLIT}: labour codes −₹19 cr.`,
  'otherIncome@Q4FY26': `${SPLIT}: land gain +₹74 cr.`,
  'pat@Q4FY26': 'Includes the ₹74 cr land gain; before it, profit fell sharply (EBITDA margin 6.2%).',
  'sales@Q1FY27': `+7%: volume +${Q1.volumeGrowth}%, price/mix ${Q1.reportedPriceMix}% (underlying +${Q1.underlyingPriceMix}%, contract-brewing drag ~${Q1.cbuDrag}%).`,
  'otherIncome@Q1FY27': '₹51 cr vs ₹11 cr: no breakdown published.',
  'pat@Q1FY27': `−9%: gross margin −155bp (war costs), depreciation +36%, finance cost +106%.`,
  'sales@FY27E': `GAM: volume +${AS0.volume.growth[0]}%, revenue per case +${AS0.revPerUnitGrowth[0]}% (contract-brewing drag offsets price rises).`,
  'ebitdaMargin@FY27E': 'Net war cost of ~₹175-200 cr after recovery; operating leverage.',
  'otherIncome@FY27E': `Q1 ₹51 cr as reported + ₹${n0(OI[0] - Q1.otherIncome)} cr for Q2-Q4 (deposit interest and recurring items); no exceptional items.`,
  'eps@FY27E': `₹${n1(F.eps[0])}: roughly flat on FY26's ₹${n1(pre[2026])} before one-offs.`,
  'eps@FY29E': `₹${n1(F.eps[2])}: first year above FY19's ₹${n1(pre[2019])}.`,
};

module.exports = { glossary, statementNotes };
