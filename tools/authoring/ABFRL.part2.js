// ABFRL report, part 2: what the company does, history and corporate actions (demerger, acquisitions, capital raises),
// industry and the tailwind test.
const X = require('./ABFRL.ctx');
const { C, D, F, AJ, n0, n1, sa, seg, SEGS, segSum, P, shortName, Q1, SHARES } = X;
const B = C.business, DM = C.demerger, CR = C.capitalRaise, s26 = sa('FY26'), s25 = sa('FY25');
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { const [y, m, dd] = String(d).split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y}` : m ? `${MON[+m - 1]}-${y}` : y; };
const why = k => AJ.segments.find(s => s.key === k);
const KEYS = { pant: 'pant', eth: 'eth', tmrw: 'tmrw', oth: 'oth', elim: 'elim' };
const NAME = { pant: 'Pantaloons segment (Pantaloons + OWND)', eth: 'Ethnic', tmrw: 'TMRW', oth: 'Luxury and others', elim: 'Elimination' };
const g3 = k => `${why(k).growth.map(g => (g >= 0 ? '+' : '−') + Math.abs(g) + '%').join(' / ')}`;
const sub = B.subsidiaries;

const business = {
  id: 'business', nav: 'What ABFRL does', kicker: 'The business', title: `What is left after the demerger: Pantaloons (${Math.round(s26.pantRev / s26.consRev * 100)}% of revenue), India's widest ethnic-wear portfolio, luxury retail and the loss-making TMRW; ${n0(B.stores.Jun26)} stores`,
  blocks: [
    { p: rs(`${B.what} At Jun-2026 the group ran ${n0(B.stores.Jun26)} stores on ${B.stores.areaMnSqftJun26} mn sq ft: ${B.stores.pantaloonsStoresJun26} Pantaloons stores (${B.stores.pantaloonsStoresJun25} a year earlier), ${B.stores.owndStoresJun26} OWND stores, ${B.stores.ethnicStoresJun26} ethnic stores (${B.stores.tasvaStoresJun26} of them Tasva) and ${B.stores.tmrwStoresJun26} TMRW stores. Pantaloons sells mostly its own labels: ${B.pantaloonsMix.ownBrandsPct}% own brands, ${B.pantaloonsMix.abfrlAblblBrandsPct}% brands of ABFRL and its former sibling ABLBL, ${B.pantaloonsMix.othersPct}% others; ${B.pantaloonsMix.ecomPct}% of sales are online.`) },
    { exhibit: { type: 'table', title: 'The parts, and who else owns them', head: ['Business', 'ABFRL\'s stake', 'FY26 profit / (loss) attributable to the entity (₹ cr)'], wide: [1], rows: [
      ['Pantaloons, OWND, TCNS brands, luxury retail', 'Held in the listed company itself (standalone)', '–'],
      ...sub.map(s => [s.name, rs(s.stake), s.fy26Loss != null ? `(${n0(-s.fy26Loss)})` : s.fy26Profit != null ? n1(s.fy26Profit) : 'n.d.']),
    ], source: rs(B.subsidiariesSrc) } },
    { exhibit: { type: 'table', title: 'From segments to model revenue and EBITDA: our build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Growth assumed'], wide: [5], rows: [
      ...SEGS.map(k => [NAME[k] + ' revenue', n0(s26[KEYS[k] + 'Rev']), ...seg(k).revenue.map(n0), g3(k)]),
      { hl: true, cells: ['**Revenue (= model)**', `**${n0(s26.consRev)}**`, ...F.sales.map(v => `**${n0(v)}**`), F.salesGrowth.map(g => '+' + n1(g) + '%').join(' / ')] },
      ...SEGS.map(k => [NAME[k] + ' EBITDA', n0(s26[KEYS[k] + 'Ebitda']), ...seg(k).adjEbitda.map(n0), k === 'elim' ? 'Kept near the FY26 level' : `Margin ${why(k).marginPct.map(m => m + '%').join(' / ')}`]),
      ['Segment EBITDA (company basis, incl. other income)', n0(s26.segEbitda), ...F.years.map((y, i) => n0(segSum(i))), ''],
      ['Less: other income and other items outside EBITDA', n0(X.A.ebitda[X.b] - s26.segEbitda), ...AJ.unallocated.map(v => n0(-v)), 'Treasury income falls as cash is used'],
      { hl: true, cells: ['**EBITDA before other income (= model)**', `**${n0(X.A.ebitda[X.b])}**`, ...F.ebitda.map(v => `**${n0(v)}**`), `Margin ${F.ebitdaMargin.map(m => n1(m) + '%').join(' / ')}`] },
    ], source: 'Q4FY26 presentation slide 12 (FY26 segments, before the ~₹64 cr derivative gain); GAM estimates (assumptions.json; ABFRL.ctx.js checks that the segments add up to the model)' } },
    { callout: `**So what:** this is a portfolio, not one business. Pantaloons earns almost all of the EBITDA (₹${n0(s26.pantEbitda)} cr of ₹${n0(s26.segEbitda)} cr in FY26). Ethnic wear moved from ₹${n0(s25.ethEbitda)} cr to ₹${n0(s26.ethEbitda)} cr of EBITDA in a year. TMRW lost ₹${n0(-s26.tmrwEbitda)} cr. Several of the best brands are only 51-66% owned, and partners can sell their stakes to ABFRL. That is why we value the parts separately.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A decade of acquisitions funded by equity; the profitable lifestyle brands left in the 2025 demerger',
  blocks: [
    { exhibit: { type: 'table', title: 'The demerger of Madura (ABLBL)', head: ['Date', 'What happened'], wide: [1], rows: [
      [shortDate(DM.boardApproval), 'ABFRL board approves demerging the Madura Fashion & Lifestyle division into Aditya Birla Lifestyle Brands (ABLBL)'],
      [shortDate(DM.appointedDate), 'Appointed date: Madura is shown as a discontinued operation from here, so FY25 is the first year on today\'s perimeter'],
      [shortDate(DM.effectiveDate), 'Scheme effective'],
      [shortDate(DM.recordDate), `Record date and ex-date: ${DM.ratio}; ABFRL's price adjusted from ~₹269 to ~₹88`],
      [shortDate(DM.ablblListed), 'ABLBL listed on BSE and NSE'],
    ], source: rs(DM.src) + '; Business Standard (22-May-2025) for the price adjustment' } },
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [shortDate(h.date), rs(h.event), /^https/.test(h.src) ? 'Business Standard (4-Jun-2025); AR FY26 note 21(v)' : h.src.replace(/AR26/g, 'AR FY26').replace(/Q1CALL/g, 'Q1FY27 call').replace(/Q4CALL/g, 'Q4FY26 call').replace(/Q1PPT/g, 'Q1FY27 presentation').replace(/Q4PPT/g, 'Q4FY26 presentation')]), source: 'Company filings and press reports as cited' } },
    { exhibit: { type: 'table', title: 'Capital raised in 2025', head: ['Issue', 'Amount (₹ cr)', 'Price (₹, before the demerger)', 'To whom'], rows: [
      [`Qualified institutional placement (${shortDate(CR.qip.date)})`, n0(CR.qip.amount), n1(CR.qip.price), 'Institutions'],
      ['Preferential issue: promoter group', n0(CR.preferential.promoter.amount), n1(CR.preferential.promoter.price), 'Promoter group'],
      ['Preferential issue: institutional buyer', n0(CR.preferential.qib.amount), n1(CR.preferential.qib.price), 'Qualified institutional buyer'],
      { hl: true, cells: ['**Total**', `**${n0(CR.qip.amount + CR.preferential.amount)}**`, '', `Shares outstanding now ${CR.sharesCr} cr`] },
    ], source: rs(CR.src) + '. ' + rs(CR.note) } },
    { callout: `**Impact on the numbers:** (1) history before FY25 is the combined company and is not used; our own valuation window starts after the demerger. (2) The share count is ${CR.sharesCr} cr after the 2025 issues; the ₹${n0(CR.qip.amount + CR.preferential.amount)} cr raised left net cash of ₹${n0(-C.balanceMar25.netDebtExLeasesCo)} cr at Mar-25, which had become net debt of ₹${n0(C.balanceMar26.netDebtExLeasesCo)} cr a year later. (3) Acquisitions left ₹${n0(C.balanceMar26.goodwill)} cr of goodwill and ₹${n0(C.balanceMar26.nciPutLiability)} cr of put-option liabilities to partners. (4) FY25 profit includes a ₹${n0(C.fy25.exceptional)} cr revaluation gain on the Tarun Tahiliani stake.` },
  ],
};

const IND = ['ABFRL', 'TRENT', 'DMART', 'VMM', 'SHOPERSTOP', 'ABLBL', 'PAGEIND', 'METROBRAND', 'BATAINDIA'];
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Apparel retail in 2026: steady demand, rising input costs and, in value fashion, more competitors than room',
  blocks: [
    { p: rs(`Management's own market update is the best dated description we have. ${D.industry.demand} (${D.industry.src}). On value fashion: ${D.industry.valueFashion} (${D.industry.valueFashionSrc}). ${D.industry.note}`) },
    { exhibit: { type: 'table', title: 'Listed retail and apparel companies at the 30-Sep-2026 close', head: ['Company', 'Revenue, last FY (₹ cr)', 'EBITDA margin', 'Trailing EV/EBITDA (Screener)', 'ROE'], rows: IND.filter(s => P[s]).map(s => [s === 'ABFRL' ? '**ABFRL**' : shortName(s), P[s].revenue != null ? n0(P[s].revenue) : '–', P[s].ebitdaMargin != null ? P[s].ebitdaMargin + '%' : '–', P[s].evEbitda != null ? n1(P[s].evEbitda) + 'x' : '–', P[s].roe != null ? n1(P[s].roe) + '%' : '–']), source: 'Screener.in, frozen at 30-Sep-2026 (tools/authoring/asof-peers.js). Screener\'s EV excludes lease liabilities; our own multiples for ABFRL include them.' } },
    { callout: '**So what:** among listed retailers ABFRL has the lowest return on equity in the table and one of the lowest margins. The market pays 35-46x trailing EV/EBITDA for the retailers that grow and earn a return (Trent, DMart) and around 9-11x for those that do not (ABFRL, ABLBL, Shoppers Stop, Bata).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do the tailwinds reach ABFRL? In ethnic and luxury, yes; in value fashion it is a late entrant; in department stores, barely',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches ABFRL?', 'Evidence'], wide: [2], rows: [
      ['Weddings and occasion wear moving to brands', 'Yes, but lumpy', `Ethnic revenue +${n1((s26.ethRev / s25.ethRev - 1) * 100)}% in FY26 with like-to-like growth of ${s26.ethLtl}%; only +4% in Q1FY27 as an extra lunar month cut wedding dates (Q1FY27 call).`],
      ['Value fashion in smaller towns', 'Partly: a late entrant', `OWND revenue +${Q1.owndGrowth}% in Q1FY27 on ${B.stores.owndStoresJun26} stores, at store-level breakeven but still loss-making; management counts 'multiple players between 300 to 1,000 stores' (Q4FY26 call).`],
      ['Luxury and premium consumption', 'Yes, small', `Others (luxury) revenue +${n1((s26.othRev / s25.othRev - 1) * 100)}% in FY26 and +30% in Q1FY27 with Galeries Lafayette; breakeven for The Collective and Galeries Lafayette together guided for H2FY27.`],
      ['Digital-first brands', 'Revenue yes, profit no', `TMRW revenue +${n1((s26.tmrwRev / s25.tmrwRev - 1) * 100)}% in FY26, +11% in Q1FY27; EBITDA loss ₹${n0(-s26.tmrwEbitda)} cr in FY26.`],
      ['Large-format fashion stores (Pantaloons)', 'Barely', `Pantaloons like-to-like growth ${s26.pantLtl}% in FY26 and ${Q1.ltlPantaloons}% in Q1FY27; store count ${B.stores.pantaloonsStoresJun25} to ${B.stores.pantaloonsStoresJun26} in a year.`],
    ], source: 'Q4FY26 and Q1FY27 presentations and calls' } },
    { callout: '**Verdict:** the growth is real where ABFRL is small or shares the economics with partners (designer wear, luxury), and scarce where it is large (Pantaloons). That supports ~11% revenue growth, most of it from new stores and newer formats, which need capital and lose money first.' },
  ],
};

module.exports = { business, history, industry, tailwind };
