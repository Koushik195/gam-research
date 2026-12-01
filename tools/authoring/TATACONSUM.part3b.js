// Tata Consumer report, part 3b: International, Non-branded, Tata Starbucks JV and associates, competitive-advantage scorecard.
const X = require('./TATACONSUM.ctx2');
const { C, AS, n0, n1, fy26, Q1, SEGF } = X;
const { india } = require('./TATACONSUM.part3');
const SEG = Object.fromEntries(AS.segments.map(s => [s.key, s])), BL = C.businessLinesFy26, JVd = C.jv;
const charts = k => india.blocks[1].pair.map(c => ({ ...c, title: c.title.replace('India Business', k === 'intl' ? 'International' : 'Non-branded').replace(/₹[\d,]+ cr in FY26, ₹[\d,]+ cr in FY29E \([\d.]+% a year\)/, `₹${n0(fy26[`${k}Rev`])} cr in FY26, ₹${n0(SEGF[k].revenue[2])} cr in FY29E (${n1(X.segCagr(k))}% a year)`), series: [{ ...c.series[0], values: c.type === 'column' ? [...X.SA.map(a => a[`${k}Rev`]), ...SEGF[k].revenue.map(Math.round)] : [...X.SA.map(a => Math.round(a[`${k}Ebitda`] / a[`${k}Rev`] * 1000) / 10), ...X.YRS.map((_, i) => Math.round(X.segMargin(k, i) * 10) / 10)] }], ...(c.type === 'line' && k === 'nb' ? { min: 5, max: 28 } : {}) }));

const international = {
  id: 'international', nav: 'International', kicker: 'Segment', title: 'International (26%): Tetley and Eight O\'Clock, low growth in constant currency, rupee-flattered reported numbers; US coffee margins should recover',
  blocks: [
    { p: `The International segment (₹${n0(fy26.intlRev)} cr in FY26) is branded tea and coffee in the UK (Tetley, Teapigs; ~₹1,500 cr), the US (Eight O'Clock coffee, Good Earth and Tetley tea), Canada (Tetley, #1 tea brand), and smaller markets (Australia, Middle East, South Africa), plus Capital Foods and Organic India exports. In constant currency it grew 9% in FY26 (US +23% on coffee price increases and seven quarters of share gains; UK back to growth in Q4; Canada flat) and 3% in Q1FY27 (US +7%, UK −2% in a hot summer, Canada flat); the weaker rupee lifted reported growth to 15% and 17%. Everyday black tea is in long-term decline in the UK; specialty and fruit & herbal teas (Teapigs, Good Earth) grow. Segment EBITDA margin fell from 17.3% to 14.3% in FY26 as coffee costs ran ahead of pricing; with Robusta and Arabica lower in 2026, management expects US margins to improve.` },
    { pair: charts('intl') },
    { callout: `**Our view:** +${SEG.intl.growth.join('% / +')}% for FY27-29E: ~4% constant currency, a fading currency gain in FY27 and Capital Foods/Organic India exports; EBITDA margin ${SEG.intl.marginPct.join('% / ')}% as coffee normalises. This is a steady cash business, not a growth driver; currency moves can swing reported rupee profit by ±5% in a year.` },
  ],
};

const nonBranded = {
  id: 'nonbranded', nav: 'Non-branded', kicker: 'Segment', title: 'Non-branded (12%): plantations and instant-coffee plants ride the coffee cycle; FY26 was a peak',
  blocks: [
    { p: `The non-branded segment (₹${n0(fy26.nbRev)} cr in FY26, +25%; +23% in constant currency) is the former Tata Coffee's plantations (coffee, tea, pepper in south India, held through TCPL Beverages & Foods since the Jan-2024 scheme) and its solubles (instant coffee) plants in India and Vietnam, which mostly make to order for third parties. High coffee prices lifted revenue in FY25-26; the margin is volatile (segment EBITDA 11.9% FY23, 19.7% FY24, 24.7% FY25 with fair-value gains, 14.6% FY26). In Q1FY27 revenue fell 7% (−10% CC; solubles −12%, plantations −8%) as Robusta fell 26%, and the segment result fell 24%; hedging cushioned it.` },
    { pair: charts('nb') },
    { callout: `**Our view:** ${SEG.nb.growth.map(g => (g >= 0 ? '+' : '−') + Math.abs(g) + '%').join(' / ')} at a ${SEG.nb.marginPct.join('% / ')}% EBITDA margin. Falling coffee prices hurt this segment and help the bigger US branded business, so the group is net better off.` },
  ],
};

const starbucks = {
  id: 'starbucks', nav: 'Tata Starbucks & associates', kicker: 'Joint venture', title: 'Tata Starbucks (50%): 500 cafés, still loss-making; its losses and plantation associates cost ~₹90 cr a year below the operating line',
  blocks: [
    { p: `Tata Starbucks is a 50:50 joint venture with Starbucks Corporation, equity-accounted: its revenue is not in Tata Consumer's revenue and only half its profit or loss appears, below PBT. It had 502 cafés in 80 cities at Mar-26 (23 net additions in FY26, a second Reserve store in Gurugram) and 498 at Jun-26 after some closures. Revenue grew 7% in FY26 and 11% in Q1FY27 with positive same-store sales; EBITDA grew double digit, but the JV still lost ₹${n0(-C.fy26.starbucksPat100)} cr after tax in FY26 (₹135 cr in FY25). Tata's 50% share was −₹${n1(-C.fy26.starbucksShare)} cr; plantation associates (mainly Amalgamated Plantations) added −₹${n1(-C.fy26.associatesShare)} cr. Tata invested another ₹125 cr in FY25. Management targets high-single-digit revenue growth.` },
    { pair: [
      { type: 'column', title: 'Share of Tata Starbucks and associates: −₹86 to −₹93 cr a year', unit: '₹ crore (Tata Consumer\'s share, after tax); FY27-29E = GAM', x: ['FY24', 'FY25', 'FY26', ...X.YRS], series: [{ name: 'Share of JV and associates', values: [-86, -93.2, -90.7, ...X.JV], fmt: 'num' }], labels: 'all', source: 'Screener.in (FY24); AR FY26 note 35; GAM (carried in the tax line)' },
      { type: 'column', title: 'Tata Starbucks cafés: 502 at Mar-26', unit: 'Number of cafés', x: ['Mar-26', 'Jun-26'], series: [{ name: 'Cafés', values: [502, Q1.starbucksStores], fmt: 'num' }], labels: 'all', source: 'Q4FY26 deck slide 31; Q1FY27 deck slide 21' },
    ] },
    { callout: `**How we model it:** the engine has no associate line, so we carry the share of the JV and associates (−₹${X.JV.map(v => -v).join(' / −₹')} cr for FY27-29E, narrowing as Starbucks' losses fall) and minorities (~₹5 cr) in the tax line: ${AS.taxRate.join('% / ')}% of PBT = 25% tax + the JV share (checked in TATACONSUM.ctx.js). Starbucks is a call option on Indian café culture; on today's numbers it is worth little and costs ~₹0.5 of EPS a year.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: strong in salt and distribution, average in tea, thin in the new categories; the Tata name helps everywhere',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'Score', 'Evidence'], wide: [2], rows: [
      ['Brand: Tata Salt', 'STRONG', '~39% share, +100bp in FY26; price increase (₹30 → ₹32) taken with 7% volume growth'],
      ['Brand: tea', 'MEDIUM', '#2 in India, value share −50bp in FY26; regional brands compete hard; Tetley #3 in the UK where the category shrinks'],
      ['Distribution reach', 'STRONG', `4.5 mn outlets (1.8 mn direct, up ~3x since FY21 exit); salt and tea give a reason to visit every kirana; new GTM separates growth brands`],
      ['Growth categories (Sampann, RTD, Capital Foods, Organic India)', 'WEAK-MEDIUM', 'Fast growth but low entry barriers; competition from HUL, ITC, regional and D2C brands; the acquired brands cost ~5.5x sales'],
      ['Scale in sourcing (tea, coffee)', 'MEDIUM', '#2 branded tea company globally; plantations and solubles give coffee know-how; no protection from commodity swings'],
      ['Innovation', 'GOOD', '80 launches in FY26, innovation 4.5% of sales (company: best in class)'],
    ], source: 'Q4FY26 deck (slides 3, 14-18, 26-32); AR FY26; Q1FY27 call' } },
    { callout: '**Verdict: a narrow moat.** Salt is a genuine franchise and distribution reach is a real asset that the growth brands borrow. Tea is a decent but contested brand business. The growth categories, where the valuation is earned, have no structural moat yet: Tata wins on reach and trust, which competitors with deep pockets also have. We do not credit Tata Consumer with a premium for durable advantage beyond what its own history already prices.' },
  ],
};

module.exports = { international, nonBranded, starbucks, moat };
