// Inox Wind report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./INOXWIND.ctx');
const { C, D, n0, n1, n2, Q1, FY26, rup, BL } = X;
const HS = C.src;
const srcTxt = s => s.split(';').map(k => { const r = HS[k.trim().split(' ')[0]]; return r ? `${r.t.split(' (')[0]}` : k.trim(); }).filter((v, i, a) => a.indexOf(v) === i).join('; ');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'It makes wind turbines, builds the wind farms around them and looks after them',
  blocks: [
    { p: 'Inox Wind is the wind-equipment arm of the INOXGFL group, the Jain family business that also owns Gujarat Fluorochemicals. It sells turbines of 2 MW and 3.3 MW to power producers, state-owned companies and factories that want their own power. A larger "4.X MW" model is due to launch in calendar 2026. Four plants in Gujarat, Himachal Pradesh and Madhya Pradesh make blades, towers and nacelles (the housing at the top that holds the generator). Together they can make about 2,500 MW a year. So far the company has installed some 1,700 turbines, or 3.4 GW.' },
    { p: 'There are two ways to sell a wind farm. In an **equipment-supply** order, Inox Wind delivers the turbine and is paid for it. In a **turnkey** order it also finds the land, builds roads and foundations, and connects the farm to the grid. Turnkey earns more revenue per megawatt but money comes in slowly, because customers pay in stages and delays are common. Two years ago every order was turnkey. By July 2026, 59% of orders from outside customers were equipment supply, and management wants about 75%.' },
    { exhibit: { type: 'table', title: 'The group and what Inox Wind owns', head: ['Business', 'What it does', 'Inox Wind\'s share', 'Size'], wide: [1], rows: [
      ['Inox Wind (parent)', 'Turbine manufacturing and supply', '100%', 'Most of group revenue; not disclosed separately'],
      ['Inox Renewable Solutions (IRSL)', 'Builds wind farms: land, civil and electrical works, cranes, grid connection', '88.84%', 'To be listed; took over Inox Green\'s power-evacuation business'],
      ['Inox Green Energy Services (listed)', 'Operates and maintains wind farms for a yearly fee', '51.13%', `Revenue ~₹${n0(BL.FY26.omOrganic)} cr in FY26; buying Wind World India's 4.5 GW of contracts`],
    ], source: 'AR FY26 (shareholdings at 31-Mar-2026); JM Financial (30-May-2026); Q1FY27 call' } },
    { exhibit: { type: 'table', title: 'FY26 revenue by type (₹ crore)', head: ['Type', 'Revenue', 'Share'], rows: [
      ['Sale of products (mainly turbines)', '3,531', '80%'], ['Sale of services (construction, operation and maintenance)', '680', '15%'], ['Other operating revenue', '186', '4%'],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(FY26.revenue)}**`, '**100%**'] },
    ], source: 'AR FY26 consolidated note 27. The company reports one segment, so profit by business is not available.' } },
    { callout: '**So what:** this is mostly a manufacturing and construction business with a smaller service arm attached. The service arm is the steadier part, but Inox Wind owns only about half of it, so about half of its profit goes to other shareholders.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'A boom, a seven-year slump, and a rescue paid for with new shares',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, rup(t), srcTxt(s)]), source: 'Company filings as cited' } },
    { exhibit: { type: 'table', title: 'What these events did to the share count and the numbers', head: ['Event', 'Effect on shares', 'Effect on the accounts'], wide: [2], rows: [
      ['3:1 bonus issue (2024)', 'Four shares for every one held before', 'None on value. Past prices and EPS are restated so they compare.'],
      ['Merger of Inox Wind Energy (June 2025)', '76.14 cr new shares issued; the shares Inox Wind Energy held were cancelled', 'About ₹2,050 cr of liabilities left the group. Promoter holding fell from 48.27% to 44.18%.'],
      ['Rights issue at ₹120 (August 2025)', '10.41 cr new shares', '₹1,249 cr raised; ₹560 cr used to redeem promoter preference shares. The stock is now 42% below the issue price.'],
      ['Today', '172.82 cr shares', 'We divide all forecast profit by this number.'],
    ], source: 'AR FY26 Directors\' report 4 and 6; Screener.in; GAM Research' } },
    { p: `**Reported EPS needs care.** The audited accounts print FY26 EPS of ₹2.65. That divides profit before the minority share by the average number of shares. Profit that belongs to Inox Wind's own shareholders was ₹${n0(FY26.patOwners)} cr. On today's share count that is ₹2.34, which is the figure we use throughout.` },
    { callout: '**Why it matters for valuation:** losses in every year from FY18 to FY24 mean the stock has only a short history of meaningful P/E multiples. We measure it from April 2025, once the first full year of profit (FY25) was complete. That gives only 18 months.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Wind is growing again in India, but building the farms is harder than winning the orders',
  blocks: [
    { p: rup(D.industry.demand) },
    { pair: [
      { type: 'column', title: 'India wind additions: a record 6 GW in FY26', unit: 'GW added in the year', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'GW', values: [2.3, 3.3, 4.1, 6.05], fmt: 'n1' }], labels: 'all', source: 'Suzlon Q4FY26 call, 25-May-2026 (FY23-25); Inox Wind AR FY26 (FY26)' },
      { type: 'column', title: 'Wind installed vs the 2030 goal', unit: 'GW', x: ['Mar-2026', 'Jun-2026', '2030 goal'], series: [{ name: 'GW', values: [56.1, 57.4, 100], fmt: 'n1' }], labels: 'all', source: 'AR FY26; Q1FY27 presentation (7-Aug-2026)' },
    ] },
    { p: `**Why buyers want wind.** Solar stops at sunset, when demand peaks. Wind often blows in the evening, so tenders that ask for steady or round-the-clock power need it. Factories also buy wind to cut their power bills. A government list of approved turbine models favours makers with plants in India, which helps Inox Wind.` },
    { p: `**What could go wrong.** ${rup(D.industry.risks)}` },
    { p: `**Who else sells turbines.** ${rup(D.industry.competition)}` },
    { callout: '**Our read:** orders are not the main constraint for the next two years. Land, rights to cross it, grid links and customers\' readiness are. Beyond FY28 the risk shifts to demand itself, if solar with batteries keeps getting cheaper.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Inox Wind?', title: 'It reaches the order book, but not yet revenue or cash',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['India is adding more wind', `Order book ${n1(FY26.orderBookMw / 1000)} GW (May 2026) to ${n1(Q1.orderBookMw / 1000)} GW (July 2026), of which ~1 GW is not firm`, '**Yes, in orders**'],
      ['Faster deliveries', 'Revenue −1% in Q1FY27 while the country added ~1.4 GW of wind; JM Financial estimates only 85 MW executed in Q4FY26', '**Not yet**'],
      ['Local-content rules', 'Own plants and approved models; imported models are shut out of listed tenders', '**Yes**'],
      ['Better pricing', 'EBITDA margin 18.7% in Q1FY27 against 22.3% a year earlier', '**No**'],
      ['Service contracts', 'Inox Green total income +17% in Q1FY27; Wind World India adds ~4.5 GW', '**Yes, but half belongs to others**'],
      ['Better cash collection', 'Receivable days 280 (FY25) to 353 (FY26)', '**No, it got worse**'],
    ], source: 'Q4FY26 and Q1FY27 presentations and calls; AR FY26; CRISIL (16-Jun-2026); JM Financial (30-May-2026)' } },
    { callout: '**Verdict:** the industry is helping Suzlon and Inox Wind win business. Suzlon turned that into 54% revenue growth in FY26 and 23% in Q1FY27. Inox Wind managed 24% and −1%.' },
  ],
};

module.exports = { business, history, industry, tailwind };
