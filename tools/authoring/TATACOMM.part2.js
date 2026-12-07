// Tata Communications report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./TATACOMM.ctx');
const { C, D, SA, Q1, F, n0, n1, yr } = X;
const FY = C.fy26, QC = C.q1fy27, A26 = yr('FY26');
const sh = (v, t) => `${Math.round(v / t * 100)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A B2B network company: subsea cables and enterprise connectivity, plus a ₹10,600 cr "digital" portfolio',
  blocks: [
    { p: `Tata Communications (the old VSNL) does not sell mobile or home broadband. It owns a round-the-world subsea cable ring and terrestrial fibre, and sells capacity and managed services to enterprises (~76% of data revenue), telecom operators and cloud companies; ~61-63% of data revenue is billed in foreign currency and ~60% comes from outside India. FY26 revenue of ₹${n0(FY.revenue)} cr splits into four lines (company data pack): core connectivity ₹${n0(FY.core)} cr (${sh(FY.core, FY.revenue)}), the digital portfolio ₹${n0(FY.digital)} cr (${sh(FY.digital, FY.revenue)}), legacy international voice ₹${n0(FY.voice)} cr (${sh(FY.voice, FY.revenue)}) and subsidiaries and real estate ₹${n0(FY.subsRE)} cr (${sh(FY.subsRE, FY.revenue)}).` },
    { exhibit: { type: 'table', title: 'How Tata Communications earns (FY26)', head: ['Line', 'What it is', 'Revenue (₹ cr)', 'EBITDA margin'], wide: [1], rows: [
      ['Core connectivity', 'International and domestic bandwidth, IP transit, MPLS/VPN and internet leased lines; DC-to-DC links. Mature: prices fall, volumes rise', n0(FY.core), '~43% (GAM estimate; not reported)'],
      ['Digital: collaboration & CPaaS', 'Kaleyra messaging and voice APIs, contact-centre and unified communications, Commotion AI agents ("interaction")', n0(A26.collab), 'Low or negative'],
      ['Digital: Vayu cloud & security', 'Own cloud (incl. GPUs) and managed security', n0(A26.cloud), 'Not disclosed'],
      ['Digital: next-gen connectivity', 'SD-WAN, multi-cloud connect fabric, ThreadSpan orchestration platform', n0(A26.nextGen), 'Profitable per management'],
      ['Digital: media', 'Live-video contribution and production for broadcasters, incl. The Switch (US)', n0(A26.media), 'Needs work (CFO)'],
      ['Digital: MoVE & IoT', 'Global SIM / connected-car connectivity (600+ mobile operator relationships)', n0(A26.iot), 'Not disclosed'],
      ['Voice', 'Wholesale international voice: in structural decline', n0(FY.voice), `${n1(FY.voiceEbitda / FY.voice * 100)}%`],
      ['Subsidiaries and real estate', 'TCTS (services, shrinking), TCR (growing), property rentals', n0(FY.subsRE), `${n1(FY.othersEbitda / FY.subsRE * 100)}%`],
    ], source: 'Company data pack (22-Jul-2026); Q1FY27 call and MD & CEO presentation; GAM estimate for the core margin (see the core connectivity chapter)' } },
    { pair: [
      { type: 'column', title: 'Revenue by line, FY26 (₹ crore)', unit: '₹ crore', x: ['Core connectivity', 'Digital', 'Voice', 'Subsidiaries & real estate'], series: [{ name: 'FY26', values: [FY.core, FY.digital, FY.voice, FY.subsRE], fmt: 'num' }], labels: 'all', source: 'Company data pack' },
      { type: 'column', title: 'EBITDA by line, FY26: data ₹3,907 cr is 81%', unit: '₹ crore', x: ['Data (core + digital)', 'Voice', 'Subsidiaries & real estate'], series: [{ name: 'FY26', values: [FY.dataEbitda, FY.voiceEbitda, FY.othersEbitda], fmt: 'num' }], labels: 'all', source: 'Company data pack' },
    ] },
    { callout: '**So what:** Tata Comm is two businesses in one. A high-margin, slow-growing network that owns hard-to-copy assets, and a fast-growing services portfolio that loses money. Gross revenue overstates the second: digital\'s net revenue (after pass-through costs) was only ~30% of its gross in Q1FY27 (IIFL on the call).' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From state gateway to Tata company: privatisation, a data-centre sale, the government\'s exit and two acquisitions',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened'], wide: [1], rows: C.history.map(h => [h.date, h.event]), source: 'AR FY26; company data pack; press releases on The Switch (2-May-2023) and Kaleyra (5-Oct-2023); The Tribune (Mar-2021) on the government\'s exit; Q4FY26 and Q1FY27 calls' } },
    { callout: '**Impact on the numbers:** (1) FY24 and FY25 revenue jumps are mostly acquisitions (Kaleyra from Q3FY24, The Switch from Q1FY24), so organic growth was ~4-8%; (2) FY25 profit includes a ₹733 cr gain on selling properties to the STT associate, and every year has exceptional items, so we use EPS before them in the P/E history; (3) the share count (28.50 cr) has not changed since 2002, so per-share history needs no adjustment; (4) the government\'s exit in 2021 was a sale of shares, not new money, and there is no government stake left to sell (Screener shareholding: nil since Mar-2021).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Global enterprise data: falling unit prices, rising volumes, and the hyperscalers as both customers and rivals',
  blocks: [
    { p: D.industry.summary },
    { exhibit: { type: 'table', title: 'Who Tata Comm competes with, by line', head: ['Line', 'Main rivals', 'What it means'], wide: [1, 2], rows: [
      ['India enterprise connectivity', 'Airtel Business, Jio, BSNL, Sify', 'Price competition on leased lines; Tata Comm wins on B2B-only focus and resilience (multiple cable routes)'],
      ['Global wholesale and enterprise networks', 'Lumen, Orange Business, BT Global, Colt, AT&T/Verizon Business', 'Commodity bandwidth; owned subsea capacity and 600+ operator relationships are the edge'],
      ['Cloud, CDN and private networks', 'AWS, Azure, Google (also partners and customers)', 'Hyperscalers buy capacity (e.g. a dedicated NLD build in Q1FY27) but also build their own'],
      ['CPaaS / interaction', 'Twilio, Sinch, Route Mobile, Tanla', 'Low-margin messaging; Kaleyra brought scale, not margin'],
      ['Media / live video', 'Specialist video-transport firms; broadcasters\' own networks', 'Event-driven and volatile (sport cancellations in Q1FY27)'],
    ], source: 'Q1FY27 call; AR FY26; GAM Research' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the AI and data-centre boom reach Tata Comm? Partly: it lifts core connectivity a little; digital still has to prove it',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Tata Comm?', 'Evidence'], wide: [2], rows: [
      ['AI data-centre build-out (DC-to-DC traffic)', 'Yes, modestly', `Core connectivity +${QC.coreYoY}% in Q1FY27, best in ten quarters; connected to 102 of 112 Tier-3/4 data centres in India (CEO); a dedicated NLD network for a hyperscaler. But about half the growth is the rupee`],
      ['Enterprise cloud migration and SD-WAN', 'Yes', `Next-gen connectivity +${QC.nextGenYoY}% YoY in Q1FY27 (₹356 cr a quarter); multi-cloud connect fabric reaches ~80% of cloud locations (CEO)`],
      ['Enterprise AI agents (voice, messaging)', 'Revenue yes, profit not yet', `Interaction +${QC.interactionYoY}% in Q1FY27; digital net revenue −2% as pass-through costs rose`],
      ['GPU / sovereign cloud', 'Not yet', 'Cloud and security flat YoY in Q1FY27; GPUs "sold out", supply constrained; strategy due at the Investor Day'],
      ['Weak rupee', 'Yes, in rupees', `~61-63% of data revenue is in foreign currency: Q1FY27 revenue +${QC.revenueYoY}% reported, +${QC.fxAdjRevenueYoY}% at constant currency`],
    ], source: 'Q1FY27 call (22-Jul-2026); company data pack' } },
    { callout: `**Verdict:** the tailwind reaches the network as volume, at falling unit prices, and reaches digital as revenue that has not yet turned into profit. We model revenue +${F.salesGrowth.map(g => n1(g)).join(' / ')}% for FY27-29E: the rupee lifts FY27E; after that, growth is what the business earns at constant currency.` },
  ],
};

module.exports = { business, history, industry, tailwind };
