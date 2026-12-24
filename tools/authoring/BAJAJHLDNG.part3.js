// Bajaj Holdings report, part B-3: holding companies as an "industry", the tailwind test, one chapter per block of value.
const X = require('./BAJAJHLDNG.ctx');
const { C, n0, n1, price, sh, ps, pBal, pBfs, pIns, pMsl, ltv, tpAt, now, derived, X0, chg, up } = X;
const ST = C.stakes, BA_T = 10030, BFL_T = 1150;
const per10 = (pBal.value + pBfs.value) * 0.1 * (1 - derived.base / 100) / sh;

const industry = {
  id: 'industry', nav: 'Holding companies', kicker: 'Industry', title: 'Holding companies: why Indian holdcos trade below their assets',
  blocks: [
    { p: 'A holding company owns shares in other companies. Its own shareholders cannot sell those shares or force a payout, so the market prices it below the value of what it owns. The usual reasons: no control for minorities, only part of the dividends passed on, tax if the shares are ever sold, and the risk that cash is used for the group rather than returned. Promoter families use holdcos to keep control of the operating companies; the minority shareholder pays for that structure through the discount.' },
    { p: 'In June 2024 SEBI set up a special call auction to discover prices for investment companies trading far below book value; NSE named the first eight in October 2024, among them BHIL\'s subsidiary Maharashtra Scooters. Holding-company shares re-rated across the market that autumn. BHIL\'s discount fell from about 56% in September 2024 to 31% in June 2025, then widened again to about 50%.' },
    { callout: '**What this means here:** BHIL is one of the better holdcos for minorities: no debt, no loans to promoter companies, a high payout of the dividends it receives. That is why its discount (about 50-55%) is narrower than JSW Holdings\' (about 70%) or Bombay Burmah\'s (about 85%) in our library. It does not mean the discount should close.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do the group\'s tailwinds reach BHIL\'s shareholders? Through the share prices, and partly through dividends',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Channel', 'Does it reach BHIL?', 'Evidence'], wide: [2], rows: [
      ['Bajaj Auto and Bajaj Finserv share prices', '**Yes, fully**', `Each 10% move in both moves our target by about ₹${n0(per10)} a share`],
      ['Their dividends', 'Yes, mostly passed on', 'FY26: ₹2,196 cr received from the group, ₹2,170 cr declared to BHIL\'s shareholders'],
      ['Growth in insurance (Bajaj General, Bajaj Life)', 'Directly since Jan-2026', '18.10% of each, unlisted; value set once a year'],
      ['Interest rates', 'Hardly', 'Financial investments are now only about ₹2,000 cr'],
    ], source: 'GAM Research; FY26 annual report; our published Bajaj Auto and Bajaj Finance reports' } },
    { callout: '**Verdict:** the two-wheeler and consumer-finance tailwinds reach BHIL through the stake prices. Nothing in them narrows the discount, which is what decides our rating.' },
  ],
};

const stakes = {
  id: 'stakes', nav: 'Bajaj Auto and Bajaj Finserv', kicker: 'Holding 1', title: `Bajaj Auto and Bajaj Finserv: ${Math.round((pBal.value + pBfs.value) / ltv * 100)}% of the value, and we are cautious on both`,
  blocks: [
    { p: `**Bajaj Auto.** BHIL owns ${n0(ST.bajajAuto.shares)} shares (${ST.bajajAuto.pctDirect}%), worth ₹${n0(pBal.value)} cr at the 30-Sep-2026 close of ₹${n0(X0['BAJAJ-AUTO'])}: ₹${n0(ps(pBal.value))} for each BHIL share. We rate Bajaj Auto SELL with a target of ₹${n0(BA_T)}: a world-class exporter (Q1FY27 exports +54%) priced above what its own valuation history supports, with domestic motorcycle share slipping. The stake has not changed since BHIL tendered 11.8 lakh shares in the 2024 buyback; the promoter group stayed out of the July 2026 buyback at ₹12,000.` },
    { p: `**Bajaj Finserv.** BHIL owns ${n0(ST.bajajFinserv.shares)} shares (${ST.bajajFinserv.pctDirect}%), worth ₹${n0(pBfs.value)} cr at ₹${n0(X0.BAJAJFINSV)}: ₹${n0(ps(pBfs.value))} a BHIL share. Bajaj Finserv is itself a holding company (51% of Bajaj Finance, 77% of the insurers), so BHIL is a holdco on top of a holdco. We have not published a Bajaj Finserv report; we rate Bajaj Finance BUY with a ₹${n0(BFL_T)} target.` },
    { exhibit: { type: 'table', title: `BHIL value at different stake prices (discount ${derived.base}%)`, head: ['Case', 'Bajaj Auto (₹)', 'Bajaj Finserv (₹)', 'BHIL value (₹)', 'vs price'], rows: [
      ['30-Sep-2026 closes', n0(X0['BAJAJ-AUTO']), n0(X0.BAJAJFINSV), n0(tpAt()), chg(up(tpAt()))],
      ['Bajaj Auto at our ₹10,030 target', n0(BA_T), n0(X0.BAJAJFINSV), n0(tpAt({ ba: BA_T })), chg(up(tpAt({ ba: BA_T })))],
      ['Both 10% higher', n0(X0['BAJAJ-AUTO'] * 1.1), n0(X0.BAJAJFINSV * 1.1), n0(tpAt({ ba: X0['BAJAJ-AUTO'] * 1.1, bf: X0.BAJAJFINSV * 1.1 })), chg(up(tpAt({ ba: X0['BAJAJ-AUTO'] * 1.1, bf: X0.BAJAJFINSV * 1.1 })))],
      ['Both 10% lower', n0(X0['BAJAJ-AUTO'] * 0.9), n0(X0.BAJAJFINSV * 0.9), n0(tpAt({ ba: X0['BAJAJ-AUTO'] * 0.9, bf: X0.BAJAJFINSV * 0.9 })), chg(up(tpAt({ ba: X0['BAJAJ-AUTO'] * 0.9, bf: X0.BAJAJFINSV * 0.9 })))],
    ], source: 'GAM Research; other holdings at base values' } },
    { callout: `**Our house rule values listed stakes at market.** If you share our SELL view on Bajaj Auto, BHIL is worth less again (₹${n0(tpAt({ ba: BA_T }))}).` },
  ],
};

const others = {
  id: 'insurers', nav: 'Insurers and the rest', kicker: 'Holding 2', title: `The insurers and the rest: ₹${n0(pIns.value + pMsl.value)} cr, of which ₹${n0(pIns.value)} cr has no market price`,
  blocks: [
    { exhibit: { type: 'table', title: 'The insurance stakes (₹ crore)', head: ['Company', 'Cost (Jan-2026)', 'Fair value, 31-Mar-2026', 'Implied value of 100%'], rows: [
      ['Bajaj General Insurance', n0(ST.insurance.costSplit.general), n0(ST.insurance.fvMar26.general), n0(ST.insurance.fvMar26.general / 0.181)], ['Bajaj Life Insurance', n0(ST.insurance.costSplit.life), n0(ST.insurance.fvMar26.life), n0(ST.insurance.fvMar26.life / 0.181)],
      { hl: true, cells: ['**Total**', `**${n0(ST.insurance.cost)}**`, `**${n0(ST.insurance.fvMar26.total)}**`, ''] },
    ], source: 'FY26 annual report (MD&A table 2; note 5). Fair value is level 3. Cost is for 17.56%; the stake rose to 18.10% through the insurers\' buyback of Allianz\'s last 3%' } },
    { p: `BHIL marked the stakes up by 34% within three months of buying them, partly because the insurers\' buyback raised its stake from 17.56% to 18.10% at no cost. We take the audited value because the history of the discount is measured on audited values. **This is a gap:** at cost the target would be ₹${n0(tpAt() - tpAt({ ins: ST.insurance.cost }))} lower.` },
    { p: `**Maharashtra Scooters** (51%, ₹${n0(pMsl.value)} cr at the close of ₹${n0(X0.MAHSCOOTER)}) is itself a holding company: it owns shares in Bajaj Auto, Bajaj Finance and Bajaj Finserv, and 3.04% of BHIL. Valuing it at its own discounted market price means its discount stacks on ours. **Other group companies** (₹1,195 cr) and **financial investments and properties** (₹2,360 cr) are at the March 2026 market values.` },
  ],
};
module.exports = { industry, tailwind, stakes, others };
