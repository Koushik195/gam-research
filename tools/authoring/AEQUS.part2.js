// Aequs report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./AEQUS.ctx');
const { C, D, F, A, n0, n1, sa, sq, Q1, FY26, BS, W } = X;
const f26 = sa('FY26'), f25 = sa('FY25'), f23 = sa('FY23');
const pct = (a, c) => Math.round(a / c * 100);
const g = (a, c) => Math.round((a / c - 1) * 100);

const business = {
  id: 'business', nav: 'What Aequs does', kicker: 'The business', title: 'An aerospace parts maker in a Belagavi SEZ, with a loss-making consumer business attached',
  blocks: [
    { p: 'Aequs machines, forges, surface-treats and assembles precision parts for aircraft: engine systems, landing systems, cargo and interiors, structures and assemblies, for Airbus, Boeing, Safran, Collins Aerospace and others. It describes itself as India\'s only precision component manufacturer with fully vertically integrated aerospace capabilities inside a single Special Economic Zone, at Belagavi in Karnataka (~12 lakh sq ft). It also runs two smaller aerospace plants in France and the USA, acquired in 2015-16. The consumer segment makes precision parts for portable computers and smart devices at Hubballi (~3 lakh sq ft) and plastic toys and cookware at Koppal (~5.5 lakh sq ft).' },
    { exhibit: { type: 'table', title: 'The two segments, FY26 and Q1FY27', head: ['Segment', 'What it makes', 'Revenue FY26 (₹ cr)', 'Share', 'Growth FY26 / Q1FY27', 'Segment EBITDA FY26 / Q1FY27'], wide: [1], rows: [
      ['Aerospace', 'Engine, landing-gear, actuation, structures, cargo and interiors parts and assemblies (~5,740 parts)', n0(f26.aeroRev), `${pct(f26.aeroRev, f26.rev)}%`, `+${g(f26.aeroRev, f25.aeroRev)}% / +${g(Q1.aeroRev, sq('Q1FY26').aeroRev)}%`, `₹${n0(f26.aeroE)} cr (${n1(f26.aeroM)}%) / ₹${n0(Q1.aeroE)} cr (${n1(Q1.aeroE / Q1.aeroRev * 100)}%)`],
      ['Consumer', 'Precision parts for portable computers and smart devices; plastic toys (Mattel, Spin Master); cookware', n0(f26.consRev), `${pct(f26.consRev, f26.rev)}%`, `+${g(f26.consRev, f25.consRev)}% / +${g(Q1.consRev, sq('Q1FY26').consRev)}%`, `−₹${n0(-f26.consE)} cr / −₹${n0(-Q1.consE)} cr`],
      { hl: true, cells: ['**Total**', '', `**${n0(f26.rev)}**`, '**100%**', `+${g(f26.rev, f25.rev)}% / +${g(Q1.revenue, Q1.revenueQ1FY26)}%`, `Operational EBITDA ₹${n0(f26.opE)} cr / ₹${n0(Q1.opEbitda)} cr`] },
    ], source: 'Q4FY26 and Q1FY27 presentations; AR FY26. Segment EBITDA is on the company\'s basis (includes allocated other income).' } },
    { pair: [
      { type: 'column', title: `Aerospace revenue ₹${n0(f23.aeroRev)} cr (FY23) → ₹${n0(f26.aeroRev)} cr (FY26)`, unit: '₹ crore', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Aerospace', values: X.SA.map(r => r.aeroRev), fmt: 'num' }, { name: 'Consumer', values: X.SA.map(r => r.consRev), fmt: 'num' }], labels: 'all', source: 'SBI Securities IPO note (RHP data) for FY23-24; company presentations FY25-26' },
      { type: 'column', title: 'Segment EBITDA: aerospace earns, consumer loses', unit: '₹ crore', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Aerospace', values: X.SA.map(r => r.aeroE), fmt: 'num' }, { name: 'Consumer', values: X.SA.map(r => r.consE), fmt: 'num' }], labels: 'all', source: 'As left' },
    ] },
    { callout: `**So what:** about ${C.fy26.usdLinkedPct}% of revenue is linked to the US dollar and ${C.fy26.importedRmPct}% of raw material is imported, so the business is an export manufacturer priced in dollars. The two largest customers were ${C.fy26.customer1Pct}% and ${C.fy26.customer2Pct}% of FY26 revenue.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From an aerospace SEZ to a listed company: two foreign acquisitions, a consumer bet, an IPO and promoter warrants',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['2015', 'Acquired T&K Machine, USA (now Aequs Aero Machine Inc.)', 'North American manufacturing and logistics base for Boeing and Spirit'],
      ['2016', 'Acquired the SIRA Group, France', 'Machining, assembly and testing near Safran and Collins'],
      ['FY24-FY26', 'Consumer electronics plant at Hubballi built; commercial operations from Q3FY26', `Consumer segment EBITDA −₹${n0(-f26.consE)} cr in FY26 as costs were charged in full`],
      ['Dec-2025', `IPO at ₹${C.listing.issuePrice}: fresh issue ₹${n0(C.listing.freshIssue)} cr, offer for sale ₹${n0(C.listing.ofs)} cr; pre-IPO ₹${n0(C.listing.preIpo)} cr`, `Debt repaid (₹433 cr earmarked); net debt ₹${n0(A.netDebt[2])} cr (Mar-25) → ₹${n0(BS.netDebt)} cr (Mar-26)`],
      ['Jun-2026', 'CFO Dinesh Iyer stepped down; Harish Bang (VP Finance) leads finance in the interim', 'None on the numbers; a predictability flag'],
      ['Jun-Jul 2026', 'Investor Day (Vision 2031); Tamil Nadu (Hosur) aero-engine plan of ₹1,900 cr over ten years; new Tier-1 agreements and a Safran wheel contract at Farnborough', `Order book US$${C.q1fy27.orderBookUsd} mn at Jun-26; Hosur revenue from FY29 per management`],
      ['Jul-2026', 'CARE reaffirmed BBB, outlook Positive; proposed merger of three wholly owned subsidiaries into the parent', 'Could reduce tax paid on aerospace profit while consumer losses sit elsewhere'],
      ['25-Sep-2026', `Board approved ₹${n0(W.amountCr)} cr of warrants at ₹${W.pricePerWarrant} to the promoter group (EGM October 2026)`, `Up to ${n1(X.wCr)} cr new shares (~${n1(X.wCr / X.shares * 100)}%); 50% of the money upfront`],
    ], source: 'SBI Securities IPO note (1-Dec-2025); AR FY26; Q1FY27 call; CARE (8-Jul-2026); inc42 (26-Sep-2026)' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Aerospace parts: long contracts tied to build rates; consumer contract manufacturing: a utilisation game',
  blocks: [
    { p: D.industry.structure },
    { p: D.industry.consumer },
    { bullets: [
      `**Order book:** US$${C.q1fy27.orderBookUsd} mn at Jun-26 (US$${f26.orderBookUsd} mn at Mar-26), about ${n1(C.q1fy27.orderBookUsd * 89 / 1e1 / f26.aeroRev)}x FY26 aerospace revenue at ₹89/US$.`,
      `**Capacity:** India aerospace utilisation ${Q1.aeroUtil}% in Q1FY27 (${f26.aeroUtil}% in FY26); consumer ${Q1.consUtil}%.`,
      '**Competition:** other Indian suppliers (Azad Engineering, PTC Industries, MTAR, Unimech, Dynamatic) and global machine shops; Aequs is larger in commercial aerospace parts than any listed Indian peer.',
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the aerospace tailwind reach Aequs\' shareholders? Revenue yes; profit not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Is the market growing?', 'Aircraft makers are raising build rates and moving supply to lower-cost countries; Aequs\' order book rose 13% in a quarter', '**Yes**'],
      ['Is Aequs gaining share?', `Aerospace revenue +${g(f26.aeroRev, f25.aeroRev)}% in FY26 and +${g(Q1.aeroRev, sq('Q1FY26').aeroRev)}% in Q1FY27; new Tier-1 agreements in July 2026`, '**Yes**'],
      ['Does it reach margins?', `Aerospace segment margin ${n1(f25.aeroM)}% (FY25) → ${n1(f26.aeroM)}% (FY26, helped by exchange gains) → ${n1(Q1.aeroE / Q1.aeroRev * 100)}% (Q1FY27)`, '**In aerospace, yes**'],
      ['Does it reach the group?', `Consumer losses (−₹${n0(-f26.consE)} cr FY26) take ${pct(-f26.consE, f26.aeroE)}% of aerospace EBITDA; group net loss ₹${n0(-FY26.pat)} cr`, '**No, not yet**'],
      ['Does it reach shareholders?', `ROE ${n1(A.roe[X.b])}% in FY26; we forecast {{F.roe.2|pct}} by FY29E; more equity is likely (warrants, ~US$150 mn plan)`, '**Not yet**'],
    ], source: 'Company presentations and calls; GAM Research' } },
    { callout: '**Verdict:** the aerospace tailwind is real and reaches Aequs\' aerospace revenue and margins. It does not yet reach shareholders because the consumer start-up, depreciation on new capacity and tax leakage absorb it, and because growth needs more capital than the business generates.' },
  ],
};

module.exports = { business, history, industry, tailwind };
