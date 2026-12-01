// Godfrey Phillips report, part 2b: industry, the Feb-2026 tax change (consistent with the GAM ITC report) and the tailwind test.
const X = require('./GODFRYPHLP.ctx');
const { C, D, n0, n1, rup, q, P, derate, shortName, SET_FACTOR, CIG_FACTOR, AS, YRS, volF, realF, VOL26 } = X;
const pRow = s => { const p = P[s]; return p ? [shortName(s) + (s === 'GODFRYPHLP' ? ' (the company)' : s === 'VSTIND' || s === 'ITC' ? ' (cigarettes)' : ''), n0(p.mcapCr), n0(p.revenue), `${p.ebitdaMargin}%`, n1(p.pe), derate[s] == null ? '–' : `${derate[s] >= 0 ? '+' : '−'}${Math.abs(Math.round(derate[s]))}%`, n1(p.evEbitda), `${p.roe}%`] : null; };

const industry = {
  id: 'industry', nav: 'Industry & the tax change', kicker: 'Industry', title: 'The Feb-2026 tax reset: cess out, 40% GST on the retail price and a new specific excise; king-size sticks pay the top rate',
  blocks: [
    { p: rup(D.industry.structure) },
    { exhibit: { type: 'table', title: 'What changed on 1-Feb-2026 (per 1,000 sticks; same table as our ITC report)', head: ['Category', 'Compensation cess until 31-Jan-2026', 'Central excise from 1-Feb-2026', 'GST'], rows: [
      ['Non-filter, up to 65 mm', '5% + ₹2,076', '₹2,050', '28% of transaction value → 40% of retail price'],
      ['Non-filter, 65-70 mm', '5% + ₹3,668', '₹3,600', 'same'],
      ['Filter, up to 65 mm', '5% + ₹2,076', '₹2,100', 'same'],
      ['Filter, 65-70 mm', '5% + ₹2,747', '₹4,000', 'same'],
      ['Filter, 70-75 mm', '5% + ₹3,668', '₹5,400', 'same'],
      ['Other (longer, incl. king size, and non-standard)', '36% + ₹4,170', '₹8,500', 'same'],
      ['NCCD; basic excise duty', 'NCCD; BED ₹5-10', 'NCCD continues; the new notification supersedes No. 3/2019-CE', '–'],
    ], source: 'CBIC press release 17-Jul-2017 (last cess revision); excise notification of 31-Dec-2025 (SCC Online, 3-Jan-2026); Business Today (1-Jan and 31-Jan-2026); ITC Q4FY26 deck. The new schedule has no slab above 75 mm, so king-size filters fall in "other"' } },
    { p: `**How it flows into Godfrey's numbers.** (1) *Revenue:* the cess and GST were never in revenue, but the new excise is, so Godfrey's excise line went from ₹${n0(q('Q1FY26').excise)} cr to ₹${n0(q('Q1FY27').excise)} cr and gross revenue more than doubled while revenue net of excise fell 19%; we forecast on net revenue. (2) *Price:* industry retail prices rose 15-20% across most brands in February (Business Today, 18-Feb-2026); Marlboro Compact reportedly went from ₹9.50 to ₹11.50 a stick and pocket Marlboro from ₹70 to ₹85 by May (Angel One, 19-May-2026). Brokers put the rise in tax incidence at ~35% (ICICI Direct, for ITC), so price increases so far are below tax-neutral. (3) *Volume:* Godfrey's domestic volume fell only 1.9% in Q1FY27 (ITC ~5%), helped by its "balanced pricing strategy" that phases increases. (4) *Margin:* net realisation per stick fell ~8% and the cigarette segment result 54%. Marlboro and other king-size variants pay the top excise slab (₹8,500 per 1,000); Godfrey does not disclose its length mix, so we cannot measure how much of its volume sits there. Our model: volume ${AS.businessLines.volumeGrowth.map(v => (v > 0 ? '+' : '') + v + '%').join(' / ')} and realisation per stick ${AS.businessLines.realisationGrowth.map(v => (v > 0 ? '+' : '') + v + '%').join(' / ')} in ${YRS.join(' / ')}: FY29E volume ${n0(volF[2])} million a month (FY26 ${n0(VOL26)}) at ~₹${n1(realF[2])} a stick (FY26 ₹1.73).` },
    { callout: `**Illicit trade.** ${rup(C.illicit.text)} Godfrey's chair wrote that the new structure "has inadvertently led to growth of illicit tobacco trade" (AR FY26). After the FY13-FY17 tax increases legal industry volumes fell for years. This is the variable we cannot forecast with confidence; it drives our bear case.` },
    { exhibit: { type: 'table', title: 'Listed cigarette and FMCG peers at the 30-Sep-2026 close (trailing)', head: ['Company', 'Market value (₹ cr)', 'Revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: ['GODFRYPHLP', 'ITC', 'VSTIND', 'HINDUNILVR', 'NESTLEIND', 'BRITANNIA', 'TATACONSUM', 'MARICO', 'DABUR', 'GODREJCP', 'COLPAL', 'EMAMILTD', 'PGHH', 'GILLETTE'].map(pRow).filter(Boolean), source: 'Screener.in, trailing multiples scaled to the NSE close on 30-Sep-2026 (asof-peers.js); revenue net of excise; Nestlé India has no usable five-year P/E median on Screener' } },
    { callout: `**So what:** Godfrey trades at a premium to both cigarette peers (ITC ${n1(P.ITC.pe)}x, VST ${n1(P.VSTIND.pe)}x trailing) and is the only name here above its own five-year median P/E. The FMCG set is ${Math.abs(SET_FACTOR)}% below its medians and the two cigarette peers ${Math.abs(CIG_FACTOR)}% below theirs. The market is still paying for the FY22-26 growth.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: rising consumption and premiumisation helped Godfrey for four years; in FY27 the biggest force is a tax headwind',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the sector tailwind reach Godfrey?', head: ['Driver', 'Direction', 'Does it reach Godfrey?', 'Evidence (to 30-Sep-2026)'], wide: [3], rows: [
      ['Premiumisation and king-size growth', 'Tailwind until Jan-2026', 'Yes', 'Realisation per stick ₹1.50 → ₹1.73 (FY22-26); Marlboro and Four Square gained'],
      ['Cigarette taxation (Feb-2026)', 'Headwind', 'Fully, and more than ITC', 'Excise ₹327 cr → ₹2,614 cr a quarter; segment result −54% in Q1FY27'],
      ['Illicit trade', 'Headwind', 'Fully', '~26% of the market already; the price gap widens with each tax rise'],
      ['Leaf export demand', 'Mixed', 'Yes, through PMI affiliates', 'FY25 +67%; H1FY26 −15%; Q1FY27 −42% ("geopolitical factors")'],
      ['Distribution expansion', 'Tailwind', 'Yes', 'Direct outlets +21% in FY26 to ~10 lakh; reach >15 lakh outlets'],
      ['FMCG sector de-rating', 'Headwind for the multiple', 'Not yet', `FMCG set ${SET_FACTOR}% vs five-year medians; Godfrey ${derate.GODFRYPHLP >= 0 ? '+' : '−'}${Math.abs(Math.round(derate.GODFRYPHLP))}%`],
    ], source: 'Company decks and AR FY26; Screener.in; GAM Research' } },
    { callout: '**Verdict:** FY22-26 was the best stretch in Godfrey\'s modern history, and most of the drivers were real: share gains, distribution, premium mix and exports. FY27 is a tax year. Godfrey chose volume over price in Q1; the payoff depends on how quickly it can raise prices without losing smokers to ITC or to illicit packs.' },
  ],
};

module.exports = { industry, tailwind, _u: C };
