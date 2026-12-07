// Titan report, part 3: jewellery (India), international and Damas, the other businesses, moat scorecard.
const X = require('./TITAN.ctx');
const { C, D, F, SA, SQ, n0, n1, pc, Q1, FY26, DM, seg, AJ } = X;
const Fy = F.years, FB = C.fy26Business;
const r1 = v => Math.round(v * 10) / 10;
const segRows = k => { const s = seg(k); return [s.name, n0(s.base), ...s.rev.map(n0), s.growth.map(g => pc(g)).join(' / '), s.margin.map(m => `${m}%`).join(' / '), s.ebit.map(n0).join(' / ')]; };
const fy = l => SA.find(r => r.fy === l);

const jewellery = {
  id: 'jewellery', nav: 'Jewellery (India)', kicker: 'Segment 1', title: 'Jewellery, India: growth now rides on ticket size; the margin sits at 11%',
  blocks: [
    { p: `Domestic jewellery (Tanishq, Mia, Zoya and CaratLane) earned ₹${n0(FB.jwlIndia.rev)} cr of income and ₹${n0(FB.jwlIndia.ebit)} cr of EBIT in FY26 (${FB.jwlIndia.margin}% margin), up from ₹${n0(FB.jwlIndia.revFY25)} cr and ₹${n0(FB.jwlIndia.ebitFY25)} cr. In Q1FY27 it grew ${pc((Q1.tmz.rev + Q1.caratlane.rev) / (11217 + 1026) * 100 - 100)}: Tanishq, Mia and Zoya +${Q1.tmz.growthPct}% with same-store retail sales +${Q1.tmz.sssgPct}%, CaratLane +${Q1.caratlane.growthPct}%. Coins grew ${Q1.tmz.coinsGrowthPct}%, plain gold ${Q1.tmz.plainGoldGrowthPct}% and studded ${Q1.tmz.studdedGrowthPct}%.` },
    { pair: [
      { type: 'column', title: 'Tanishq, Mia, Zoya: quarterly income', unit: 'Income excl. bullion (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Income', values: SQ.map(q => q.tmzRev), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (business view)' },
      { type: 'column', title: 'CaratLane: margin up from 7.5% (FY24) to 9.9% (FY26)', unit: 'CaratLane income (₹ crore) and EBIT', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Income', values: ['FY24', 'FY25', 'FY26'].map(l => fy(l).caratlaneRev), fmt: 'num' }, { name: 'EBIT', values: ['FY24', 'FY25', 'FY26'].map(l => fy(l).caratlaneEbit), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { bullets: [
      `**What the Q1 margin really was.** Reported EBIT margin for Tanishq, Mia and Zoya was ${Q1.tmz.marginPct}%. It includes ₹${n0(Q1.dutyGain.tmz)} cr of customs-duty gain and a mark-to-market gain worth 75-80bp that management expects to reverse in two to three quarters. Before both, the margin was ${Q1.tmz.normalisedMarginPct}%, against ${Q1.tmz.normalisedMarginQ1FY26Pct}% a year earlier: about 40bp lower, despite 38% growth.`,
      `**Why the margin does not expand.** Coins and plain gold are growing faster than studded jewellery; exchange offers and competitors' discounts cost money; and a dearer gold price means the fixed making charge is a smaller share of the bill. Management's levers are lower-carat (18k and 14k) jewellery, sourcing and a studded push, with "more fruit in the second half".`,
      `**Guidance.** Jewellery growth of 15-20% a year over three to five years and an EBIT margin around 11%. For FY30: about 2x income and 1.9x EBIT on FY26, which implies a margin slightly below today's.`,
      `**CaratLane** (income ₹${n0(FB.caratlane.rev)} cr, +34%) reached a 10.1% margin before one-offs in Q1FY27; management sees it settling near 10%.`,
    ] },
    { exhibit: { type: 'table', title: 'Our jewellery (India) forecast (₹ crore)', head: ['', 'FY26', ...Fy, 'Growth', 'EBIT margin', 'EBIT'], rows: [segRows('jwlIn')], source: 'Company (FY26, business view adjusted to the reported segment); GAM estimates. FY27E margin includes the ₹407 cr duty gain booked in Q1.' } },
    { callout: `**Our assumptions.** FY27E +${AJ.segments[0].growth[0]}%: Q1 was +38%, we assume about +25% in Q2 (easy base; brokers expect 25-30%) and about +5% in the second half, when the base is +41% and +46% and gold is no longer dearer than a year ago. FY28-29E +${AJ.segments[0].growth[1]}% a year, a little below the guided range because we assume no further rise in gold. Margin ${AJ.segments[0].marginPct[0]}% in FY27E (11.0% underlying plus the Q1 duty gain), then ${AJ.segments[0].marginPct[1]}% and ${AJ.segments[0].marginPct[2]}%. We add no further duty gains, although management expects more in Q2 and Q3: they would lift FY27E EPS, not the Sep-28E EPS we value.` },
  ],
};

const international = {
  id: 'international', nav: 'International & Damas', kicker: 'Segment 2', title: 'International jewellery: Tanishq abroad makes 5-6%; Damas is losing money for now',
  blocks: [
    { p: `International jewellery income was ₹${n0(Q1.intlJewellery.rev)} cr in Q1FY27. Tanishq, Mia and CaratLane abroad earned ₹${n0(Q1.intlJewellery.exDamasRev)} cr (+65%; North America +${Q1.intlJewellery.naGrowthPct}%, Gulf +${Q1.intlJewellery.gccGrowthPct}%) with EBIT of ₹${n0(Q1.intlJewellery.exDamasEbit)} cr (6.5%). Damas's own stores earned ₹${n0(DM.q1fy27.coreRev)} cr and lost ₹${n0(-DM.q1fy27.coreEbit)} cr at EBIT: the CFO said buying jewellery was "the last priority" in the Gulf during the conflict, and footfall and ticket sizes fell. Management expects the international business as a whole to be EBIT-positive in FY27.` },
    { exhibit: { type: 'table', title: 'Our international jewellery forecast (₹ crore)', head: ['', 'FY26', ...Fy, 'Growth', 'EBIT margin', 'EBIT'], rows: [segRows('jwlIntl')], source: 'Company (FY26 holds one quarter of Damas); GAM estimates. FY27E is the first full year of Damas.' } },
    { callout: 'Management\'s FY30 ambition is 2.5x international income and 5.5x EBIT on FY26. Our FY29E income is consistent with that path; our margin (3.5% by FY29E) assumes Damas only breaks even by then. Every 1 point of international margin is worth about ₹0.5 of EPS in FY28E: this segment decides little of the valuation.' },
  ],
};

const others = {
  id: 'others', nav: 'Watches, EyeCare, others', kicker: 'Segments 3-5', title: 'Watches are in a good patch; eyewear is steady; TEAL has become a real profit line',
  blocks: [
    { pair: [
      { type: 'column', title: 'Watches: EBIT doubled in two years', unit: 'Watches segment (₹ crore)', x: SA.map(r => r.fy), series: [{ name: 'Income', values: SA.map(r => r.watchRev), fmt: 'num' }, { name: 'EBIT', values: SA.map(r => r.watchEbit), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (reported segment)' },
      { type: 'column', title: 'EyeCare: income up, profit flat', unit: 'EyeCare segment (₹ crore)', x: SA.map(r => r.fy), series: [{ name: 'Income', values: SA.map(r => r.eyeRev), fmt: 'num' }, { name: 'EBIT', values: SA.map(r => r.eyeEbit), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (reported segment)' },
    ] },
    { bullets: [
      `**Watches (7% of income, 10% of EBIT).** Income +14.5% in FY26 and +${Q1.watches.growthPct}% in Q1FY27, led by premium analog watches (growth in the mid-twenties, on both volume and price) and Helios stores. Smart watches are still declining. EBIT margin rose from 11.9% in FY25 to 15.6% in FY26. Q1FY27's 19.1% includes an inventory revaluation; before it the domestic margin was ${Q1.watches.normalisedDomesticMarginPct}% (18.6% a year earlier).`,
      `**EyeCare (1%).** Income +14% in FY26 and +${Q1.eyecare.growthPct}% in Q1FY27 on lenses and premium international brands, but EBIT has been ₹77-98 cr for four years: the margin fell from 14% in FY23 to 8.4% in FY26.`,
      `**TEAL.** Titan Engineering & Automation builds automation lines and precision aerospace parts. Income rose 72% to ₹${n0(FB.teal.rev)} cr in FY26 with EBIT of ₹${n0(FB.teal.ebit)} cr; Q1FY27 EBIT was ₹${n0(Q1.teal.ebit)} cr at a 33% margin on lumpy service work. Management sees the normal margin at 12-16%.`,
      `**Emerging businesses** (Taneira sarees, fragrances, bags) lost ₹${n0(-FB.emerging.ebit)} cr on ₹${n0(FB.emerging.rev)} cr of income in FY26 and ₹${n0(-Q1.emerging.ebit)} cr in Q1FY27. Taneira's same-store sales fell 10% in Q1.`,
    ] },
    { exhibit: { type: 'table', title: 'Our forecasts for the other businesses (₹ crore)', head: ['', 'FY26', ...Fy, 'Growth', 'EBIT margin', 'EBIT'], rows: [segRows('watch'), segRows('eye'), segRows('oth')], source: 'Company; GAM estimates' } },
  ],
};

const moatRows = D.moat.map(m => [m.k, m.score >= 4 ? 'Strong' : m.score === 3 ? 'Moderate' : 'Weak', m.note, { 'Brand and trust': 'The moat is real: it wins customers and exchange gold.', 'Scale and sourcing': 'A cost-of-funds edge that widens when gold is dear.', 'Pricing power': 'The brand wins share, not margin.', 'Network': 'Hard to copy quickly; franchise capital keeps it light.', 'Returns': 'High, but partly a funding effect.' }[m.k]]);
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real moat in trust and funding; it shows up in market share, not in margin',
  blocks: [
    { verdicts: moatRows, head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'Annual Report FY26; Q4FY26 and Q1FY27 presentations and calls; GAM Research' },
    { callout: '**Honest verdict.** Titan has the strongest brand and the cheapest funding in Indian jewellery, and it keeps taking share. But the margin has stayed at 10-12% for a decade, and management itself guides to EBIT growing slightly slower than revenue. This is a share-gain compounder growing in the mid-teens, not a business with widening margins. That is worth a premium multiple; the question in this report is how large.' },
  ],
};

module.exports = { jewellery, international, others, moat };
