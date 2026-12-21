// Brigade Enterprises report, part B-2: the story in charts, what the company does, history and corporate actions.
const X = require('./BRIGADE.ctx');
const { C, SG, A, F, V, SC, n0, n1, n2, pc1, price, sh, b, NAV, part, HPB, HPB_ADJ, sPb, sPbAdj, MULT, pbNowFwd, medTp, QIP, IPO, qipMech, OWNPB, OWNADJ } = X;
const f26 = C.fy26, q1 = C.q1fy27, G = C.guidance, S = C.snapshot, SA = SG.annual, LB = q1.landBank, LS = q1.leasing, HT = q1.hotels, r2 = v => Math.round(v * 100) / 100, ps = v => v / sh;
const wf = [part(NAV, 'launched'), part(NAV, 'pipeline') + part(NAV, 'land'), part(NAV, 'lease') + part(NAV, 'uc'), part(NAV, 'hotel'), part(NAV, 'debt')].map(ps); wf.push(NAV.navPs);
const segE = k => [...SA.map(x => Math.round(x[k])), ...F.seg[{ reEbitda: 're', leaseEbitda: 'lease', hospEbitda: 'hosp' }[k]].adjEbitda.map(Math.round)];

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Home sales stalled in FY26; management wants ₹9,000 cr in FY27', unit: 'Pre-sales (₹ crore)', x: [...SA.map(x => x.fy), 'FY27 guidance'], series: [{ name: 'Pre-sales', values: [...SA.map(x => x.preSales), G.fy27PreSales], fmt: 'num' }], labels: 'all', source: 'Annual report FY26 (p.60); FY27 is management guidance (Q4FY26 and Q1FY27 calls)' },
      { type: 'column', title: 'Rent, not homes, earns most of the operating profit', unit: 'Segment EBITDA (₹ crore)', x: [...SA.map(x => x.fy), ...F.years], series: [{ name: 'Real estate', values: segE('reEbitda'), fmt: 'num' }, { name: 'Leasing', values: segE('leaseEbitda'), fmt: 'num' }, { name: 'Hospitality', values: segE('hospEbitda'), fmt: 'num' }], labels: 'none', source: 'Annual-report segment notes (segment profit plus depreciation, before corporate costs); GAM estimates from FY27E' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit for owners dipped in FY26; we expect it to grow again', unit: 'Net profit for owners (₹ crore)', x: [...A.labels.slice(-4), ...F.years], series: [{ name: 'Net profit', values: [...A.pat.slice(-4), ...F.pat.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated, after minorities); GAM estimates from FY27E' },
      { type: 'column', title: 'Book value per share jumped twice without the business changing', unit: 'Book value per share (₹, after the 2026 bonus)', x: [...A.labels.slice(-5), ...F.years], series: [{ name: 'Book value per share', values: [...A.bvps.slice(-5), ...F.bvps].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates. FY25 includes the ₹1,500 cr share sale; FY26 a ₹584 cr gain booked in equity when the hotel company listed' },
    ] },
    { pair: [
      { type: 'line', title: `The market has paid a median ${n2(HPB.med)} times next year's book; it pays ${n2(pbNowFwd)} times now`, unit: 'Share price ÷ next fiscal year\'s book value per share (x)', x: sPb.map(w => w[0]), series: [{ name: 'Forward P/B as reported', values: sPb.map(w => r2(w[1])), fmt: 'x', thin: true }, { name: 'Restated for the share sale and the listing gain', values: sPbAdj.map(w => r2(w[1])), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: r2(HPB.med), text: `Median ${n2(HPB.med)}x`, color: '#cf8f1f' }, { v: r2(HPB_ADJ.med), text: `Restated median ${n2(HPB_ADJ.med)}x` }], source: 'Screener.in prices and book values; GAM estimates for FY27E-FY28E book. Since 1-Apr-2021. Last point is 11-Sep-2026 (2.47x); at the 30-Sep close it is 2.22x' },
      { type: 'hbar', title: 'Trailing price to book: most of the fall is the new shares, not the market', unit: 'Price ÷ last reported book value (x)', x: ['Five-year median, as reported', 'Five-year median, restated', '30-Sep-2026'], series: [{ name: 'P/B', values: [r2(OWNPB.med), r2(OWNADJ.med), r2(OWNPB.pb)], fmt: 'x' }], labels: 'all', highlight: '30-Sep-2026', source: 'Screener.in; GAM Research. Restated = earlier book values adjusted as if the 2024 share sale and the 2025 hotel-listing gain had already happened' },
    ] },
    { pair: [
      { type: 'waterfall', title: `Our NAV cross-check: ₹${n0(NAV.navPs)} a share, close to the price`, unit: '₹ per share (base case)', x: ['Homes launched', 'Pipeline and land bank', 'Rental buildings', 'Hotel stake', 'Net debt', 'NAV'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research. See Valuation for each part' },
      { type: 'hbar', title: 'Our target against the price and the street', unit: '₹ per share', x: ['GAM NAV (no premium)', 'Share price', 'GAM bear', 'Street median', 'GAM base', 'GAM bull'], series: [{ name: '₹/share', values: [Math.round(NAV.navPs), price, SC.bear.tp, medTp, V.tp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; street median of five targets dated 14 to 20 August 2026' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What Brigade does', kicker: 'Business', title: 'What Brigade does: builds homes to sell, and offices, malls and hotels to keep',
  blocks: [
    { p: `Brigade Enterprises is a Bengaluru property developer founded in ${S.founded} by M.R. Jaishankar, who is still executive chairman. It has delivered more than 300 buildings and 100 million square feet. It works in three ways, and reports each as a segment.` },
    { exhibit: { type: 'table', title: 'The three businesses in FY26', head: ['Business', 'What it does', 'Revenue (₹ cr)', 'Segment EBITDA (₹ cr)', 'Margin', 'Size'], wide: [1], rows: [
      ['**Real estate**', 'Buys land or signs joint developments with landowners, builds apartments, villas and plots (and some offices) and sells them. Buyers pay in stages; revenue is booked at handover', n0(SA[3].reRev), n0(SA[3].reEbitda), `${n1(SA[3].reMargin)}%`, `Pre-sales ₹${n0(SA[3].preSales)} cr; ${q1.launched.areaMsf} mn sq ft of launched projects`],
      ['**Leasing**', 'Builds offices and malls and keeps them. Offices are let to global capability centres and technology firms; malls trade as Orion', n0(SA[3].leaseRev), n0(SA[3].leaseEbitda), `${n1(SA[3].leaseMargin)}%`, `${LS.operatingMsf} mn sq ft operating, ${LS.leasedMsf} mn leased; ${LS.ucMsf} mn sq ft being built`],
      ['**Hospitality**', 'Owns hotels run by Marriott, Accor and IHG brands through Brigade Hotel Ventures (BHVL), a listed company it owns 74.09% of, plus clubs', n0(SA[3].hospRev), n0(SA[3].hospEbitda), `${n1(SA[3].hospMargin)}%`, `${n0(HT.keys)} rooms; ${n0(HT.pipelineKeys)} more planned`],
    ], source: 'Annual report FY26 (segment note); Q1FY27 presentation; Motilal Oswal (14-Aug-2026) for the room count' } },
    { p: `**Where it works.** Bengaluru is home: ${q1.resiByCity.Bengaluru}% of homes sold by value in Q1FY27, and ${LB.byCity.Bengaluru[2]} of the ${LB.shareMsf} mn sq ft that is Brigade's share of the land bank. Chennai (${q1.resiByCity.Chennai}% of Q1 sales) and Hyderabad (${q1.resiByCity.Hyderabad}%) are the growth markets; Mysuru, Kochi, Thiruvananthapuram and GIFT City are small. All of it is in South India except GIFT City.` },
    { pair: [
      { type: 'column', title: 'The average home sold now costs far more per square foot', unit: 'Average realisation (₹ per sq ft)', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Realisation', values: [SA[2].realisationPerSft, SA[3].realisationPerSft, 11782, q1.realisation], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: 'But fewer square feet are being sold each year', unit: 'Area sold (mn sq ft)', x: SA.map(x => x.fy), series: [{ name: 'Area sold', values: SA.map(x => x.areaSoldMsf), fmt: 'n1' }], labels: 'all', source: 'Annual report FY26 (p.60)' },
    ] },
    { p: `**How the money flows.** A home is sold before it is built. The buyer pays as floors go up, so Brigade collected ₹${n0(SA[3].collections)} cr in FY26 while booking only ₹${n0(SA[3].reRev)} cr of real-estate revenue. Revenue and profit appear three to four years after the sale, when the home is handed over. So this year's profit tells you about prices in 2022-23, and this year's pre-sales tell you about profit in 2028-29. Rent and hotel income are booked as earned.` },
    { p: `**Partners.** Two office campuses, Brigade Tech Gardens in Bengaluru and World Trade Center Chennai, sit in companies owned 51% by Brigade and 49% by Singapore's GIC. In FY26 Brigade formed a 50:50 venture with Bain Capital for about 2 mn sq ft of offices and a hotel in Whitefield. About ${n0(100 - q1.launched.companyShareMsf / q1.launched.areaMsf * 100)}% of the area in launched housing projects belongs to landowners under joint developments.` },
    { callout: '**So what:** Brigade is three businesses with one balance sheet. Homes bring cash early and profit late; rented buildings absorb cash for years and then pay steadily. Reported profit in any one year is a poor guide to either, which is why brokers value the assets and why we value the stock against its own book.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: two equity events in two years changed the book value per share',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['When', 'What happened'], wide: [1], rows: C.history.map(h => [h.y, X.fx(h.e)]), source: 'Annual report FY26; Q1FY27 presentation; exchange filings and press reports of them; Screener.in' } },
    { h: 'Why the share sale and the hotel listing matter for valuation' },
    { p: `**The September 2024 share sale.** Brigade sold 1.30 crore new shares to institutions at ₹${n0(QIP.pxOld)} each (₹${n1(QIP.px)} after the 2026 bonus), raising ₹${n0(QIP.cr)} cr. Book value was then about ₹118 a share on today's share count, so the shares were sold at ${n1(qipMech.before)} times book. Selling shares far above book lifts book value per share for everyone: it went from ₹118 to ₹158 in one quarter. Nothing in the business changed that day, but the same share price became ${n1(qipMech.after)} times book instead of ${n1(qipMech.before)}.` },
    { p: `**The July 2025 hotel listing.** BHVL sold new shares worth ₹760 cr to the public at ₹90 each. Brigade's stake fell from 100% to 74.09%, and accounting rules added a gain of ₹${n0(IPO.gainCr)} cr straight to Brigade's equity (about ₹18 a share) without passing through profit. Again book value rose and the business did not change. BHVL closed at ₹${n2(X.N.bhvlPx)} on 30 September 2026, 37% below its issue price.` },
    { p: `**The June 2026 bonus.** One free share for every three held. It changes the number of shares, not the value of the company. All per-share figures in this report, including past prices and broker targets, are on the new count.` },
    { exhibit: { type: 'table', title: 'What the two events did to price-to-book', head: ['Measure', 'As reported', 'Restated as if both had always been in book'], rows: [
      ['Trailing P/B on 30-Sep-2026', `${n2(OWNPB.pb)}x`, `${n2(OWNPB.pb)}x`], ['Median trailing P/B since 30-Sep-2021', `${n2(OWNPB.med)}x`, `${n2(OWNADJ.med)}x`], { hl: true, cells: ['**Today against the median**', `**${pc1(OWNPB.move)}**`, `**${pc1(OWNADJ.move)}**`] },
      ['Median forward P/B since 1-Apr-2021 (used for our target)', `${n2(HPB.med)}x`, `${n2(HPB_ADJ.med)}x`],
    ], source: 'Screener.in prices and book values; GAM Research. Restated: for each past date, the ₹1,500 cr is added to book with new shares at that day\'s price, and the ₹584 cr gain is added to book' } },
    { callout: `**So what:** on the reported figures Brigade looks ${n0(Math.abs(OWNPB.move))}% cheaper than its five-year average. Once the two equity events are put on the same footing, it is ${n0(Math.abs(OWNADJ.move))}% cheaper. Most of the apparent de-rating is dilution arithmetic. This matters for our target, which uses the reported history as our rule requires: see Valuation, where the restated figure is shown beside it and gives a different rating.` },
  ],
};
module.exports = { narrative, business, history };
