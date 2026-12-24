// INOX India report, part 3: one chapter for Industrial Gas (incl. the space orders), one for LNG, Cryo-Scientific and kegs,
// and the moat scorecard.
const X = require('./INOXINDIA.ctx');
const { SA, SQ, QL, n0, Q1, BL } = X;
const yrs = ['FY23', 'FY24', 'FY25', 'FY26'], yrsF = ['FY26', 'FY27E', 'FY28E', 'FY29E'];
const ann = k => yrs.map(y => SA.find(a => a.fy === y)[k]);

const ig = {
  id: 'ig', nav: 'Industrial Gas & space', kicker: 'Business line', title: 'Industrial Gas: a steady 54% of income, now carrying a ₹1,000 cr+ space order',
  blocks: [
    { p: `Industrial Gas is the core: tanks, trailers and containers bought by gas companies and their customers in steel, healthcare, chemicals and electronics, plus cylinders and Cryoseal liquid cylinders. Its total income rose from ₹685 cr (FY23) to ₹874 cr (FY26), +8% a year, slower than the company. Since Q4FY26 it has added a new kind of order: large launch-pad tanks for a US private space company, first ~₹200 cr (Q4FY26), then eight 1,500 m³ tanks, six more tanks and heat exchangers (Q1 and Q2FY27). Management put the customer's orders at "more than ₹1,000 crores", ~₹400 cr of it in the Jun-2026 order book, to be delivered by end-FY28: on percentage of completion this year and on dispatch next year (Q1FY27 call). IG order intake was ₹${n0(Q1.intakeMix.IG)} cr in Q1FY27 (₹178 cr a year earlier) and IG income ₹${n0(SQ.at(-1).ig)} cr (+22%). Outside aerospace management expects IG to grow 15-18% (steel plants, semiconductors, chemicals, healthcare).` },
    { pair: [
      { type: 'column', title: 'IG total income: ₹685 cr (FY23) to ₹874 cr (FY26)', unit: '₹ crore (total income basis)', x: yrs, series: [{ name: 'Industrial Gas', values: ann('ig'), fmt: 'num' }], labels: 'all', source: 'AR FY26 (verticals)' },
      { type: 'column', title: `Our IG build: ₹${n0(BL.FY27E.ig)} / ${n0(BL.FY28E.ig)} / ${n0(BL.FY29E.ig)} cr in FY27-29E`, unit: '₹ crore (total income basis)', x: yrsF, series: [{ name: 'IG', values: yrsF.map(y => BL[y].ig), fmt: 'num' }], labels: 'all', source: 'AR FY26 (FY26); GAM estimates' },
    ] },
    { callout: `**Our view:** the space order is real and large, but it is one customer and mostly one project: management says once the launch pads are built "additional equipment won't come" for them, although other launch sites and customers (in the US, Japan and India, where ISRO's third launch pad is going to tender) may follow. We assume ~₹150 cr of space revenue in FY27E, most of the rest in FY28E and only ~₹200 cr of new aerospace work in FY29E, so IG grows ${n0((BL.FY27E.ig / BL.FY26.ig - 1) * 100)}% / ${n0((BL.FY28E.ig / BL.FY27E.ig - 1) * 100)}% / ${n0((BL.FY29E.ig / BL.FY28E.ig - 1) * 100)}%. The risk is in execution: these are first-of-kind tanks, and the Kandla plant that will build some of them is not yet running.` },
  ],
};

const lng = {
  id: 'lng', nav: 'LNG, science & kegs', kicker: 'Business lines', title: 'LNG, Cryo-Scientific and kegs: lumpy projects and a slow-moving new product',
  blocks: [
    { p: `**LNG** total income was ₹240 cr (FY23), ₹320 cr (FY24), ₹231 cr (FY25) and ₹457 cr (FY26). The FY26 jump came largely from the Bahamas mini-LNG terminal (an order of ~₹240 cr, ₹160 cr of it supplied in FY26; Q4FY26 call). In Q1FY27 LNG income fell to ₹${n0(SQ.at(-1).lng)} cr from ₹${n0(SQ[0].lng)} cr and order intake was flat (₹${n0(Q1.intakeMix.LNG)} cr). India's LNG trucking is growing slowly (~1,500 trucks on the road; Q4FY26 call), while marine LNG (six 800 m³ tanks for Cochin Shipyard) and island terminals (Eleuthera, Great Abaco after the Bahamas) are new. **Cryo-Scientific** (ITER, CERN, defence) was ₹228 cr in both FY25 and FY26 and ₹${n0(SQ.at(-1).csd)} cr in Q1FY27, with a weaker intake (₹${n0(Q1.intakeMix.CSD)} cr vs ₹146 cr). **Kegs** sold 61,000 units in FY26 (46,000 in FY25) but revenue fell to ₹26 cr on smaller sizes; the Savli plant can make 300,000 a year and ran at ~30% (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: 'LNG total income swings with terminal projects', unit: '₹ crore (total income basis)', x: yrs, series: [{ name: 'LNG', values: ann('lng'), fmt: 'num' }], labels: 'all', source: 'AR FY26 (verticals)' },
      { type: 'column', title: 'Cryo-Scientific: ₹41 cr (FY23) to ₹228 cr (FY25-26)', unit: '₹ crore (total income basis)', x: yrs, series: [{ name: 'Cryo-Scientific', values: ann('csd'), fmt: 'num' }], labels: 'all', source: 'AR FY26 (verticals)' },
    ] },
    { exhibit: { type: 'table', title: 'Our vertical build (₹ crore, total income basis)', head: ['Vertical', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Industrial Gas', 'ig'], ['LNG', 'lng'], ['Cryo-Scientific', 'csd'], ['Others (kegs)', 'oth']].map(([nm, k]) => [nm, ...yrsF.map(y => n0(BL[y][k]))]),
      { hl: true, cells: ['**Total income**', ...yrsF.map(y => `**${n0(X.blSum(y))}**`)] },
      ['less other income', n0(SA.at(-1).ti - X.A.sales[X.b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      { hl: true, cells: ['**Revenue (model)**', n0(X.A.sales[X.b]), '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'AR FY26; GAM estimates. INOXINDIA.ctx.js checks that the verticals equal model revenue plus other income.' } },
    { callout: '**Our view:** LNG falls in FY27E (−11%) as the Bahamas terminal finishes, then grows 10-15% a year on stations, marine tanks and island terminals; Cryo-Scientific grows 13-16% a year on ITER and CERN; kegs stay small. None of these needs heroic assumptions, but none is predictable quarter to quarter either.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real qualification barriers in demanding niches; scale still below the global leader',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Qualification and track record', 'Mission-critical equipment: customers buy on past delivery record; big-project eligibility rules are "very stringent" (Q1FY27 call); ITER, CERN, a US space leader and three global brewers as customers', 'Moderate-strong'],
      ['Engineering range', 'From 2-litre cylinders to 1,500 m³ tanks, mini-LNG terminals and fusion-reactor parts; AS9100D aerospace certification (Q1FY27) opens on-board flight parts', 'Moderate-strong'],
      ['Cost', 'Indian engineering and labour cost; gross margin ~55% and EBITDA margin ~22% for years', 'Moderate'],
      ['Domestic position', 'Leadership in Indian LNG semi-trailers (250+ on the road) and cryogenic tanks (Eastern Financiers cites a 70-75% share in FY25)', 'Moderate'],
      ['Scale vs global rivals', 'Chart Industries is many times larger and the only named rival in large space tanks', 'Weak'],
      ['Access to the US', 'Barred from US manufacturing or distribution until Nov-2028 (non-compete)', 'Weak until 2028'],
      ['Threat of entry', 'New Indian fabricators in smaller tanks; Chinese makers in commodity tanks and kegs', 'Moderate'],
    ], source: 'Q4FY26 and Q1FY27 calls; AR FY26; Eastern Financiers (25-Feb-2026); GAM Research' } },
    { callout: '**Verdict:** a narrow but real moat. Customers that cannot afford a failed tank (space launches, fusion reactors, gas majors) stick with proven makers, and INOX has decades of references. The steady 21-23% EBITDA margin and 30%+ ROCE show it. But the margin has not risen with scale, the company sells to large, price-aware buyers, and in its newest and biggest niche it competes with a much larger US leader. We model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, no expansion.' },
  ],
};

module.exports = { ig, lng, moat };
