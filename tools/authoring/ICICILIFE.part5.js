// ICICI Prudential Life report, part B-5: ownership, governance, forecasts, street view.
const X = require('./ICICILIFE.ctx');
const { C, D, A, n0, n1, n2, tpAt, mult, ownMed, factor, multPost, multNoF, evMar27, evMar28, ST, stTg, price, chg, up, Q1, peNow } = X;
const O = D.ownership, MG = C.management, dmy = d => d.split('-').reverse().join('-');
const rs = s => String(s || '').replace(/Rs(?=[0-9])/g, '₹');

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns ICICI Prudential Life', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    { hl: true, cells: ['**Promoters**', `**${n2(O.jun26.promoters)}%**`, `${n2(O.mar26.promoters)}% at Mar-2026`] }, ['of which ICICI Bank', `${n2(O.named.icicibank)}%`, 'RBI approval (24-Jun-2026) to buy up to 2% more'], ['of which Prudential (PCHL)', `${n2(O.named.prudential)}%`, 'To fall below 10%; reclassification as investor approved by the board 6-Jul-2026'],
    ['Foreign institutions', `${n2(O.jun26.fii)}%`, `${n2(O.mar26.fii)}% at Mar-2026`], ['Domestic institutions', `${n2(O.jun26.dii)}%`, `${n2(O.mar26.dii)}% at Mar-2026`], ['Public and others', `${n2(O.jun26.public)}%`, `${n0(O.jun26.holders)} shareholders (Jun-2026)`],
  ], source: 'Shareholding pattern at 30-Jun-2026 via Screener.in; ICICI Bank and Prudential holdings from press summaries of the June pattern (Business Today, 25-Jun-2026)' } },
  { callout: `**About ${n1(O.named.prudential - 10)}% of the company has to change hands.** Prudential must go below 10%; ICICI Bank can take up to 2% of that. The rest has to find institutional buyers, and FIIs have been cutting (${O.trend.replace(/Rs(?=[0-9])/g, '₹')}).` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: an ICICI-run board, clean audits, and a change of partner',
  blocks: [
    { p: `Chairman: ${MG.chairman}. MD & CEO: ${MG.mdCeo}. CFO: ${MG.cfo}. Board: ${MG.board}. ${MG.auditors}.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board and audit', 'Five independent directors; joint auditors; unmodified FY26 opinion', 'GREEN'],
      ['Parent control', 'ICICI Bank owns just over half and supplies the chairman and the MD & CEO (a former ICICI Bank Executive Director); the bank is also a distributor', 'AMBER'],
      ['Partner change', 'Prudential is leaving as promoter after agreeing to buy into Bharti Life, a competitor; reclassification and the sale timetable are pending', 'AMBER'],
      ['Regulatory record', 'No regulatory action against the company on file; IRDAI\'s new rules link key-management pay to customer outcomes', 'GREEN'],
      ['Disclosure', `EV only twice a year; "no guidance" on margins or growth (CFO, Q1FY27 call); quarterly decks and transcripts are full`, 'AMBER'],
      ['Payout', 'Dividends of about 10-15% of profit; solvency well above the 150% minimum', 'GREEN'],
    ], source: `FY26 annual report (pp. 18, 55, 141); Q1FY27 call transcript (filed 22-Jul-2026); board outcome (6-Jul-2026); Business Today (18-May-2026)` } },
    { callout: '**Verdict: GREEN-AMBER (we flag AMBER on the cover).** The accounts and the board are clean. The open questions are the parent\'s grip (ICICI Bank sets the strategy and is the largest distributor) and how Prudential\'s 12% leaves.' },
  ],
};

const bk = ST.brokers.filter(b => b.forecasts && b.forecasts.EV_FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: EV ₹${n0(evMar27)} cr by March 2027; accounting EPS ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} in FY27-29E`,
  blocks: [
    { p: 'The forecast that matters is embedded value. Brokers forecast it in detail; we do not model the insurer, and roll EV forward at one growth rate. The profit-and-loss forecasts below feed only the statements and the P/E cross-check.' },
    { exhibit: { type: 'table', title: 'Embedded value: ours against the broker notes (₹ crore)', head: ['', 'FY27E (Mar-27)', 'FY28E (Mar-28)', 'Note'], wide: [3], rows: [
      { hl: true, cells: ['**GAM (12.5% a year from Mar-26)**', `**${n0(evMar27)}**`, `**${n0(evMar28)}**`, 'Dividends paid out; no new capital'] },
      ...bk.map(b => [`${b.broker.replace(/ \(.*\)/, '')} (${dmy(b.date)})`, b.forecasts.EV_FY27E ? n0(b.forecasts.EV_FY27E) : 'n/a', n0(b.forecasts.EV_FY28E), /PDF/.test(b.sourceType) ? 'Note read' : 'Press summary']),
    ], source: `Broker notes and summaries as dated; GAM Research. ${bk.map(b => `${b.broker.replace(/ \(.*\)/, '').split(' ')[0]} ${chg((evMar28 / b.forecasts.EV_FY28E - 1) * 100)}`).join(', ')} (ours against theirs, FY28E): within about 2%, so the gap is the multiple, not the EV` } },
    { exhibit: { type: 'table', title: 'Profit and loss forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue (net premium and investment income)', 'sales'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k].at(-1)), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat.at(-1))}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n2(A.eps.at(-1)), ...[0, 1, 2].map(i => `{{F.eps.${i}|num}}`)], ['Book value per share (₹)', n1(A.bvps.at(-1)), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)],
    ], source: 'Screener.in (standalone) and FY26 results; GAM estimates' } },
    { callout: `**FY27E profit is flat on FY26** (₹{{F.pat.0|num}} cr against ₹${n0(A.pat.at(-1))} cr): FY26 had a tax credit (Screener tax rate −3%) and we assume 15% from FY27, while pre-tax profit grows ${n0((X.F.pbt[0] / A.pbt.at(-1) - 1) * 100)}%. Q1FY27 alone made ₹${n0(Q1.pat)} cr. It does not drive value: P/E on our FY27E EPS is ${n1(peNow)}x.` },
  ],
};

const read = ST.brokers.filter(b => /PDF/.test(b.sourceType));
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: ${ST.brokers.length} positive targets, median ₹${n1(ST.median)}; every one is above ours`,
  blocks: [
    { p: `${rs(ST.coverage)} ${rs(ST.method)}` },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Source'], wide: [4], rows: ST.brokers.map(b => [b.broker, dmy(b.date), b.rating, n0(b.target), rs(b.multiple || b.method).slice(0, 110), /PDF/.test(b.sourceType) ? 'Note read' : /aggregator/.test(b.sourceType) ? 'Data row' : 'Press summary']), source: `Broker notes and summaries as dated (sources in deep.json). Median ₹${n1(ST.median)}; median of the ${read.length} notes we read ₹${n0(ST.medianRead)}. Excluded: ${ST.excluded.join(' ')}` } },
    { h: 'Where we differ' },
    { bullets: [
      `**The year.** Brokers apply 1.3-1.5x to March-2028 EV, 18 months ahead. We apply our multiple to the EV the market will know at our target date (March 2027). On March-2028 EV at the street\'s 1.4x the stock is worth ₹${n0(X.streetVal)}; at our ${n2(mult)}x, ₹${n0(tpAt({ ev: evMar28 }))}.`,
      `**The multiple.** Our ${n2(mult)}x is ICICI Pru\'s own median since 2021 (${n2(ownMed)}x) cut by the peers\' de-rating (${chg(factor * 100)}). The stock trades at ${n2(X.ownNow)}x; brokers\' 1.3-1.5x already assumes some re-rating.`,
      '**The price.** Most notes were written at ₹497-525 in July; the stock closed at ₹443.8 on 30-Sep-2026, so their upsides are larger than they look against our date.',
    ] },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** Prudential\'s 12% has to be sold; persistency fell to ${n1(Q1.persist13)}%; agency is not growing. If ICICI Pru de-rates as far as HDFC Life has (${chg(X.peerMove.HDFCLIFE * 100)}) and EV grows 10%, it is worth {{scen.bear.tp|inr}}.`,
      '**Bear:** a cut in first-year commissions or a tighter expense cap would hit growth before it helps margins.',
      `**Bull:** protection is growing 45-60% and lifting margins; if it re-rates to SBI Life\'s de-rating (${chg(X.peerMove.SBILIFE * 100)}) with EV +14%, it is worth {{scen.bull.tp|inr}}; on the post-Dec-2024 window alone, ₹${n0(tpAt({ m: multPost }))}.`,
      `**Bull:** with no sector discount at all, its own median of ${n2(multNoF)}x gives ₹${n0(tpAt({ m: multNoF }))}.`,
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
