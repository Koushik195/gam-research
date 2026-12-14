// TITAGARH report, part 3: the two segments (history and our build), the order book, and the moat scorecard.
const X = require('./TITAGARH.ctx');
const { C, D, AS, n0, n1, rup, SA, BL, YRS, LBL, blSum } = X;
const OB = C.orderBook.history, Q1 = C.q1fy27, FY = C.fy26;
const L3 = SA.filter(a => a.frs != null);
const m = (e, r) => `${n1(e / r * 100)}%`;
const othOf = a => Math.round(a.rev - a.frs - a.prs) || 0;
const after = (s, k) => { const i = s.indexOf(k); if (i < 0) throw new Error('TITAGARH part3: ' + k); return s.slice(i); }; // skip the part of the driver note already said in the paragraph

const segments = {
  id: 'segments', nav: 'The two segments', kicker: 'Segments', title: 'Freight paid for the passenger build-out; passenger now carries the growth',
  blocks: [
    { exhibit: { type: 'table', title: 'Revenue by business (₹ crore)', head: ['', ...L3.map(a => a.fy), ...YRS], rows: [
      [LBL.frs, ...L3.map(a => n0(a.frs)), ...YRS.map(y => n0(BL[y].frs))],
      [LBL.prs, ...L3.map(a => n0(a.prs)), ...YRS.map(y => n0(BL[y].prs))],
      [LBL.oth, ...L3.map(a => n0(othOf(a))), ...YRS.map(y => n0(BL[y].oth))],
      { hl: true, cells: ['**Total (consolidated)**', ...L3.map(a => `**${n0(a.rev)}**`), ...YRS.map(y => `**${n0(blSum(y))}**`)] },
      ['FRS segment EBIT margin', ...L3.map(a => m(a.frsEbit, a.frs)), '', '', ''],
      ['PRS segment EBIT margin', ...L3.map(a => m(a.prsEbit, a.prs)), '', '', ''],
    ], source: 'Q4FY26 presentation (FY24-26 standalone segments, FY25 restated with shipbuilding moved out of FRS); Screener.in (consolidated revenue); GAM estimates. "Other" is the balance to consolidated revenue.' } },
    { h: 'Freight Rail Systems' },
    { p: `Freight revenue was ₹${n0(L3[0].frs)} cr in FY24 and ₹${n0(L3[1].frs)} cr in FY25 at ~12-13% segment EBIT, then fell to ₹${n0(FY.frs)} cr in FY26 (7,019 wagons) when wheelset shortages and West Asia supply problems cut output; Q1FY27 was ₹${n0(Q1.frs)} cr on ${n0(Q1.wagons)} wagons at a ${n1(Q1.frsMargin)}% margin. O${rup(after(AS.businessLines._frsWhy, 'output deliberately held')).slice(1)}` },
    { h: 'Passenger Rail Systems' },
    { p: `Passenger revenue was ₹${n0(L3[0].prs)} cr in FY24 (Pune metro), ₹${n0(L3[1].prs)} cr in FY25 (12 coaches) and ₹${n0(FY.prs)} cr in FY26 (63 coaches); Q1FY27 alone was ₹${n0(Q1.prs)} cr on ${Q1.coaches} coaches at a ${n1(Q1.prsMargin)}% margin. ${rup(after(AS.businessLines._prsWhy, 'Target 200 coaches')).replace('Target 200', 'Management targets 200')}` },
    { h: 'Shipbuilding and other subsidiaries' },
    { p: rup(AS.businessLines._othWhy) },
    { callout: `**Our build vs the street:** FY27E revenue ₹{{F.sales.0|num}} cr ({{F.salesGrowth.0|chg}}), with passenger at ${Math.round(BL.FY27E.prs / blSum('FY27E') * 100)}% of the total; FY29E ₹{{F.sales.2|num}} cr with passenger at ${Math.round(BL.FY29E.prs / blSum('FY29E') * 100)}%. Arihant has ~₹6,460 cr for FY29E and Jefferies a 35% revenue CAGR to FY30E; we are a little lower because freight needs a new tender and passenger volumes have missed targets before (FY26: 63 coaches against 100-120 guided).` },
  ],
};

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Order book', title: `A ₹${n0(OB.at(-1)[1])} cr standalone book, 81% passenger, plus ₹13,300 cr of JV shares`,
  blocks: [
    { pair: [
      { type: 'column', title: 'Standalone book is being executed faster than it is replenished', unit: 'Standalone FRS + PRS order book (₹ crore)', x: OB.map(o => o[0].replace(/^\d+-/, '')), series: [{ name: 'Order book', values: OB.map(o => o[1]), fmt: 'num' }], labels: 'all', source: rup(C.orderBook.src) },
      { type: 'hbar', title: 'Standalone book and JV shares (Jun-2026)', unit: 'Order book (₹ crore)', x: C.orderBook.detail.slice(0, 5).map(r => r[0]), series: [{ name: 'Jun-2026', values: C.orderBook.detail.slice(0, 5).map(r => +r[2].replace(/[~,]/g, '')), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (slide 7); Q4FY26 presentation; Q1FY27 call' },
    ] },
    { exhibit: { type: 'table', title: 'Order book detail (₹ crore)', head: C.orderBook.detailHead.map(rup), rows: C.orderBook.detail, source: 'Q4FY26 and Q1FY27 presentations; Q1FY27 call. JV shares are equity-accounted: they do not become Titagarh revenue.' } },
    { bullets: [
      `**Mix:** ${rup(C.orderBook.mix)}`,
      `**Coverage:** the standalone book is ~${n1(OB.at(-1)[1] / FY.revenueConsol)}x FY26 revenue, but it is shrinking (₹${n0(OB[0][1])} cr in Dec-2025, ₹${n0(OB.at(-1)[1])} cr in Jun-2026) because new metro and wagon awards have not kept pace with execution. Our FY27-29E PRS revenue (₹6,400 cr, of which ₹230 cr was already billed in Q1FY27) is ~60% of the ₹10,395 cr passenger book. But the book is uneven: metro cars are supplied within about two years and the Vande Bharat sleepers over about five, so new metro orders are needed to hold passenger revenue after FY28.`,
      '**Freight:** ~5,300 wagons left, all due in FY27. Without the expected Railways tender, freight revenue in FY28 would come only from private wagons, leasing and castings.',
      '**What the book does not tell you:** its margin. Vande Bharat sleeper and Mumbai metro are first-of-kind trains (prototypes Q3-Q4 FY27); delays bring liquidated damages and cost overruns, as BEML\'s FY26 shows for its fixed-price metro contracts.',
    ] },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat scorecard: scale in wagons and a head start in Indian-made passenger cars; no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Verdict', 'Evidence'], wide: [2], rows: D.moat.map(r => r.map(rup)), source: 'AR FY26; company presentations and calls; Screener.in; GAM Research' } },
    { callout: '**Verdict: a narrow moat.** Titagarh wins freight tenders on scale and cost (its own castings) and metro orders because few Indian firms can build stainless-steel and aluminium metro cars and propulsion locally, which matters under "Make in India" tender rules. Neither gives pricing power: buyers are state bodies running open, fixed-price tenders, and freight margins have stayed at 12-13%, with passenger margins only recently above that (3% in FY24, 14% in FY26). Returns will depend on executing a much larger passenger book without the losses that first-of-kind contracts often bring.' },
  ],
};

module.exports = { segments, orders, moat };
