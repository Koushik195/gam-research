// LTTS report, part 3: moat, guidance record, earnings quality, ownership, governance. Forecasts in part3b (re-exported).
const X = require('./LTTS.ctx2');
const { n0, n1, pc1, rup, A, b, Q1, FY26, C, D, HG, EX, P, PG, ERDP, mcap, price, cr } = X;
const OH = D.ownership;
const ffVal = mcap * (100 - OH.jun26.promoters) / 100;

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: real engineering depth and a broad client list; but no pricing power and a cyclical customer base',
  blocks: [
    { verdicts: [
      ['Engineering depth', 'Strong', 'Plant engineering, embedded and vehicle software, aerospace, medical devices and chips; 1,757 patents (244 AI); first US$50 m+ client in FY26.', 'Wins complex multi-year programs that generalist IT firms find hard.'],
      ['Client breadth', 'Strong', `423 active clients; top five ${Q1.top5Pct}%, top twenty ${Q1.top20Pct}%; none above 10%.`, 'Losing one client hurts less than at mid-tier IT firms.'],
      ['Industry concentration', 'Weak', 'Auto, trucks, aerospace and industrials move together; European auto and US MedTech cut spending at the same time in FY25-26.', 'Growth is cyclical with clients\' R&D budgets.'],
      ['Scale', 'Medium', `Largest listed Indian ER&D firm (FY26 revenue ₹${n0(FY26.revenueRsM / 10)} cr vs ₹${n0(PG.KPITTECH.salesFy26)} cr at KPIT and ₹${n0(PG.CYIENT.salesFy26)} cr at Cyient), but much smaller than the large IT firms that also sell engineering.`, 'Can bid for US$100 m+ programs; cannot outspend TCS or HCLTech.'],
      ['Parentage (L&T)', 'Medium', 'Access to L&T\'s plant, infrastructure and digital work and its name; India is 13% of revenue.', 'Helps in plant engineering; also brought the SWC related-party deal.'],
      ['Margin and pricing', 'Average', `EBITDA ${PG.LTTS.opm}% in Q1FY27 (Screener) vs Tata Elxsi ${PG.TATAELXSI.opm}%, KPIT ${PG.KPITTECH.opm}%, Cyient ${PG.CYIENT.opm}%; EBIT fell from ~18% (FY23) to 14.5% (FY26) as LTTS supported clients on price.`, 'No pricing power when clients are stressed.'],
    ].map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (LTTS filings and calls; Screener peer data, 30-Sep-2026)' },
    { callout: '**Honest verdict:** LTTS has a franchise in engineering services, built on skills that take years to build and a client list without big single exposures. It does not have a moat in the sense of pricing power: when auto and MedTech clients cut budgets in FY25-26, LTTS gave price and lost margin like everyone else.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Credibility', title: 'Guidance record: the FY26 target was cut, annual guidance dropped; the margin promise is being kept so far',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said and what happened', head: ['When', 'Said', 'Outcome'], wide: [1, 2], rows: C.guidanceHistory.map(g => [g.when, g.said, g.outcome].map(rup)), source: rup(C._guidanceNote) } },
    { bullets: C.callPoints.map(rup) },
    { callout: `**Our read:** after FY26 we discount growth talk and give credit for margins only as delivered. The mid-16% EBIT target for Q4FY27 needs ~+${n1(16.4 - Q1.ebitPct)} pt more over three quarters, which mix alone can deliver if Sustainability keeps growing double digit. The 13-15% revenue CAGR needs about twice the pace LTTS has managed on the continuing business; we model ~8% from FY28.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: good cash conversion; the noise is in restatements, exceptional items and hedge losses',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings quality checks', head: ['Check', 'Finding', 'Verdict'], wide: [1], rows: [
      ['Cash conversion', `Operating cash flow ₹${n0(FY26.cfoCr)} cr in FY26 = ${Math.round(FY26.cfoCr / A.pat[b] * 100)}% of profit; FCF ₹${n0(FY26.fcfCr)} cr; Q1FY27 FCF ${Q1.fcfPctNi}% of profit (guide 90-95% for the year)`, 'Good'],
      ['Receivables', `DSO incl. unbilled ${Q1.dsoDays} days in Q1FY27 (${FY26.dsoDays} at Mar-26; 110-115 days in Q3FY26 incl. SWC); guide 80-85`, 'Good'],
      ['Exceptional items', `FY26: ₹${EX.fy26PreTaxCr} cr pre-tax (₹${EX.fy26AfterTaxCr} cr after tax): Labour Codes (₹26.5 cr) and Q4 restructuring (₹27 cr); 5.6% of profit`, 'Watch: restructuring under Lakshya 31 may recur'],
      ['Discontinued operations', `SWC moved to discontinued from Q4FY26; FY25-26 restated, FY24 and earlier not. Reported EPS (₹${n1(X.EPS26)}) includes SWC profit; continuing EPS was ₹${FY26.epsContinuing}`, 'Read with care'],
      ['Other income', `₹${n0(cr(FY26.otherIncomeGrossRsM))} cr gross in FY26 (13% of profit before tax), of which FX ₹${n0(cr(FY26.otherIncomeParts.fxGainRsM))} cr; Q1FY27 FX −₹${n0(-cr(Q1.oiFxRsM))} cr`, 'Watch: hedge losses for a year'],
      ['Hedges', `Mar-26: US$ receivable hedges ₹${n0(cr(HG.usdReceivableNotionalRsM))} cr notional at ₹${HG.usdAvgRate}; hedge liabilities ₹${n0(cr(HG.liabilitiesRsM))} cr; reserve −₹${n0(-cr(HG.reserveAfterTaxRsM))} cr after tax. A key audit matter in the AR`, 'Watch'],
      ['Tax', `ETR ${FY26.etrPct}% (FY26), ${Q1.etrPct}% (Q1FY27); guide 26.2-26.7%`, 'Stable'],
      ['Related parties', 'SWC bought from L&T for ₹800 cr (FY24) and sold to a third party for ₹452 cr (FY26-27)', 'Governance flag'],
    ].map(r => r.map(rup)), source: 'AR FY26; FY26 and Q1FY27 results and calls; GAM Research' } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Larsen & Toubro held ${OH.jun26.promoters}% at Jun-2026 (77,986,899 shares at Mar-26), unpledged; the stake has moved only with ESOP allotments since the 2016 IPO. The free float is ~${n1(100 - OH.jun26.promoters)}%, worth ~₹${n0(ffVal)} cr at the ${X.ASOF_TXT} price: domestic institutions ${OH.jun26.dii}% (mutual funds ${OH.jun26.mutualFunds}%), foreign investors ${OH.jun26.fii}% (down from 5.6% in Dec-23) and ${n0(OH.jun26.shareholders)} shareholders, up from ${n0(OH.jun26.shareholdersJun25)} a year earlier. L&T also controls LTM (LTIMindtree), the IT-services sister company; the two work in different markets (engineering vs IT) but overlap in some digital work.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Jun-2026', head: ['Holder', 'Stake'], rows: [['Larsen & Toubro (promoter)', `${OH.jun26.promoters}%`], ['Domestic institutions (of which mutual funds)', `${OH.jun26.dii}% (${OH.jun26.mutualFunds}%)`], ['Foreign portfolio investors', `${OH.jun26.fii}%`], ['Public and others', `${OH.jun26.public}%`]], source: 'Screener.in (BSE pattern, Jun-2026); PL Q1FY27 note (mutual funds); AR FY26 (L&T share count)' } },
  { callout: '**Our read:** a 74% parent gives stability (no block-sale overhang) but a small float, low foreign ownership and a history of related-party dealing (SWC). L&T has no reason to sell; it also has no obligation to put minority shareholders first when it moves businesses between group companies.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an L&T-controlled board with an independent majority; a long-serving CEO; senior turnover in FY26',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: D.management.map(m => [m.name, m.role, rup(m.note || '')]), source: 'AR FY26 (board, KMP and senior management; directors\' report); AGM notice (1-Jun-2026); Q4FY26 call' } },
    { verdicts: [
      ['Board', 'Good', '12 directors, 7 independent; Chairman is L&T\'s CMD (non-executive).', 'Independent majority; the parent sets strategy.'],
      ['Audit and accounts', 'Good', 'Hedge accounting is a key audit matter; restatements for SWC clearly shown; segment and acquisition notes detailed.', 'No red flags; reported vs continuing EPS needs care.'],
      ['Related parties', 'Weak', 'SWC bought from L&T for ₹800 cr in FY24 and sold for ₹452 cr in 2026.', 'Minority shareholders bore the loss.'],
      ['Management depth', 'Medium', 'CEO since 2021, with LTTS since 2009; an ED & President and four senior managers left in FY26; COO, CHRO and segment heads new in FY26.', 'Lakshya 31 is being run by a partly new team.'],
      ['Pay', 'Fair', 'CEO pay 149.6x the median employee, down 17.4% in FY26 as results disappointed.', 'Pay moved with results.'],
      ['Shareholder returns', 'Good', '~45-50% payout (₹58 a share for FY26); ₹3,800 cr+ of cash and investments after the SWC proceeds.', 'Room to return more.'],
    ].map(r => r.map(rup)), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; GAM Research' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./LTTS.part3b') };
