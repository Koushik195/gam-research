// AFFLE report, part 3: moat, guidance record, earnings quality, ownership, governance. Forecasts in part3b (re-exported).
const X = require('./AFFLE.ctx');
const { n0, n1, rup, A, b, Q1, FY26, FY25, C, D, CAP, OWN_D, mcap, shortDate, op, PG, price } = X;
const OH = OWN_D, SH = X.M.shareholding, shAt = (k, p) => SH.rows[k][SH.periods.indexOf(p)];
const ffVal = mcap * (100 - OH.jun26.promoters) / 100;
const capDev = A.capex[b], amort = FY26.amortCr, pbt26 = FY26.pbtCr, capNet = FY26.intangiblesAddedCr - amort;

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: conversion data, OEM placements and a diversified client base; small next to the walled gardens and without pricing power',
  blocks: [
    { verdicts: [
      ['Conversion data and the CPCU model', 'Medium', `${n0(FY26.conversionsM)} m paid conversions a year train the prediction and fraud filters; Affle carries the conversion risk, which advertisers like.`, 'Hard for a new entrant to copy quickly; easy for Google/Meta, who already own more data.'],
      ['On-device / OEM access', 'Medium', 'Appnext and telecom/OEM deals put app suggestions on the phone itself (set-up, app store, system screens).', 'Inventory the walled gardens do not control; but contracts with phone makers can be lost to Digital Turbine or Glance.'],
      ['Client diversity', 'Strong', `No client above 10% of revenue; ${Q1.directPct}% of revenue from direct advertisers.`, 'No single budget cut can hurt badly (unlike RMG as a category).'],
      ['Pricing power', 'Weak', `CPCU +2-3% a year while inventory and data costs went from 60.9% to ${Q1.inventoryPct}% of revenue.`, 'Affle pays up for users; it has not been able to pass the cost on.'],
      ['Scale', 'Weak', `~US$${n0(FY26.revenueCr / 88.6 * 10)} m of revenue in a ~US$470 bn mobile ad market; AppLovin and Google run far larger ad networks.`, 'A platform-policy change by Google or Apple can hurt more than any Affle decision can help.'],
      ['Technology and patents', 'Medium', '39 patents filed, 18 granted; capitalised software ₹211 cr in FY26.', 'Real but hard to value; most rivals spend more.'],
      ['Balance sheet', 'Strong', `₹${n0(FY26.treasury.totalCr)} cr of cash and deposits at Mar-2026 (₹${n0(Q1.treasuryCr)} cr at Jun-2026); no real debt.`, 'Can keep buying platforms; no financial risk.'],
    ].map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (AR FY26; Q4FY26 and Q1FY27 calls and presentations)' },
    { callout: '**Honest verdict:** Affle has a defensible niche (paid-per-conversion mobile marketing in India and emerging markets, with access to phone makers\' inventory), not a wide moat. Its growth has come from more conversions, not higher prices, and its gross margin has fallen two years running. The moat is good enough for ~20% growth while digital advertising grows in its markets; it would not protect Affle from a platform rule change by Google or Apple.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Credibility', title: 'Guidance record: "20% medium-term growth" has been met, barely; the margin recovery and the bigger growth aims are promises',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said and what happened', head: ['When', 'Said', 'Outcome'], wide: [1, 2], rows: C.guidanceHistory.map(g => [shortDate(g.date), g.said, g.outcome].map(rup)), source: 'Earnings-call transcripts (11-May-2026, 10-Aug-2026); company presentations; Screener.in' } },
    { bullets: C.callPoints.map(rup) },
    { callout: `**Our read:** Affle delivers what it guides on revenue (20%+ for five years, including acquisitions) but its language is promotional ("10x in five years", "US$1 bn around the corner", "95% of revenue grew 25%"): reported growth has been 19.5-23% for six quarters. We model +${X.AS.revenueGrowth.join('% / +')}% for FY27-29E and EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}: in line with the 20% guide for FY27E and below it after, with no gross-margin recovery.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: clean audit, real cash; but ~${Math.round(capNet / pbt26 * 100)}% of PBT comes from capitalising more software than is amortised`,
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings quality checks', head: ['Check', 'Finding', 'Verdict'], wide: [1], rows: [
      ['Audit', 'Walker Chandiok & Co LLP: unmodified opinion on FY26 (with the routine audit-trail exception); key audit matters: revenue recognition and recoverability of receivables and contract assets, and internally generated intangible assets; Ernst & Young audits the Singapore and UAE subsidiaries', 'Clean, with the right matters flagged'],
      ['Capitalised development', `₹${n0(FY26.intangiblesAddedCr)} cr of software capitalised in FY26 (${n1(FY26.intangiblesAddedCr / FY26.revenueCr * 100)}% of revenue) vs ₹${n0(amort)} cr amortised: PBT is ~₹${n0(capNet)} cr (${Math.round(capNet / pbt26 * 100)}%) higher than if it were expensed; ₹${n0(FY26.intangiblesUnderDevCr)} cr more under development`, 'Watch: the largest judgement in the accounts'],
      ['Cash conversion', `Operating cash flow ₹${n0(FY26.ocfCr)} cr = ${Math.round(FY26.ocfCr / FY26.patCr * 100)}% of profit (FY25 ${Math.round(FY25.ocfCr / FY25.patCr * 100)}%); after capitalised software, free cash ₹${n0(FY26.ocfCr - capDev)} cr (${Math.round((FY26.ocfCr - capDev) / FY26.patCr * 100)}% of profit); Q1FY27 OCF ${Math.round(Q1.ocfCr / Q1.patCr * 100)}% of profit; management expects 80-85% by Q3FY27`, 'Good, but helped by payables'],
      ['Receivables and contract assets', `₹${n0(FY26.receivablesCr)} cr + ₹${n0(FY26.contractAssetsCr)} cr unbilled (${n1(FY26.contractAssetsCr / FY26.revenueCr * 100)}% of revenue); ${FY26.dsoDays} days (FY25 ${FY26.dsoDaysFy25}); impairment allowance ₹7.7 cr and bad debts ₹15.9 cr written off (FY26)`, 'Watch'],
      ['Other income', `₹${n1(op.total)} cr = ${Math.round(op.total / pbt26 * 100)}% of PBT: deposit interest ₹${n1(op.bankInterest)} cr, liquid-fund gains ₹${n1(op.overnightFunds)} cr, FX ₹${n1(op.fx)} cr; FY25 also had ₹${n1(op.fy25.fvGain)} cr of fair-value gains`, 'Fine: mostly interest'],
      ['Bobble', `₹${n0(FY26.investments.bobbleHeldForSaleCr)} cr (24.07% stake) held for sale since 24-May-2024 and kept so on 16-Jun-2025; the investee has filed for insolvency; no impairment booked pending the NCLT appeal`, 'Risk of a write-off (~₹135 cr, ~3.7% of equity)'],
      ['Share-based pay', `ESOP cost ₹${n1(FY26.esopCostCr)} cr (FY25 ₹7.6 cr), inside employee cost and EBITDA; 3.75 m-option pool, 2.53 m granted`, 'Small'],
      ['Tax', `Effective rate ${n1(FY26.taxCr / pbt26 * 100)}% in FY26 and ${Q1.etrPct}% in Q1FY27; 9% in FY25 on one-time items; most profit is earned abroad (Singapore 17%)`, 'Stable; we use 19%'],
    ].map(r => r.map(rup)), source: 'AR FY26 (auditor\'s report; notes 4, 10, 19, 20, 25, 39, 46); Q1FY27 presentation and call; Screener.in; GAM Research' } },
    { callout: `**Why capitalisation matters for the valuation:** on a P/E method every ₹1 of capitalised cost is ₹1 of earnings. If Affle expensed the excess of capitalised software over amortisation (~₹${n0(capNet)} cr in FY26), FY26 EPS would be ~${Math.round(capNet * (1 - 0.186) / FY26.patCr * 100)}% lower. The auditor checks the useful lives and the tests; we flag it rather than adjust it, because the spending is real and the street values the same reported EPS.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The founder, Anuj Khanna Sohum, controls ${OH.jun26.promoters}% (Jun-2026) through two Singapore companies: Affle Holdings Pte Ltd (${OH.mar26.affleHoldings}%) and AGPL Pte Ltd (${OH.mar26.agpl}%). He holds 160 shares directly and draws almost no salary from Affle 3i (₹0.25 mn in FY26). Promoter holding fell from 68.4% (Mar-2020) to ${OH.jun26.promoters}% through two sales (~₹161 cr in early 2021, ~₹322 cr in Jun-2024) and dilution from the 2021 QIP and the 2023 Gamnat issue; the Jun-2026 warrants would take it back to ~57.2% if all are converted. Domestic funds rose from ${shAt('DIIs', 'Mar 2024')}% (Mar-2024) to ${OH.jun26.diis}% while foreign investors were ${OH.jun26.fiis}%; ~${n1(OH.jun26.shareholders / 1e5)} lakh individuals hold ${OH.jun26.public}%. The free float (~${n1(100 - OH.jun26.promoters)}%) was worth ~₹${n0(ffVal)} cr at the ${X.ASOF_TXT} price.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Jun-2026 vs Mar-2024', head: ['Holder', 'Mar-2024', 'Mar-2026', 'Jun-2026'], rows: [['Promoter group (Affle Holdings, AGPL)', `${shAt('Promoters', 'Mar 2024')}%`, `${shAt('Promoters', 'Mar 2026')}%`, `${OH.jun26.promoters}%`], ['Foreign portfolio investors', `${shAt('FIIs', 'Mar 2024')}%`, `${shAt('FIIs', 'Mar 2026')}%`, `${OH.jun26.fiis}%`], ['Domestic institutions', `${shAt('DIIs', 'Mar 2024')}%`, `${shAt('DIIs', 'Mar 2026')}%`, `${OH.jun26.diis}%`], ['Public and others', `${shAt('Public', 'Mar 2024')}%`, `${shAt('Public', 'Mar 2026')}%`, `${OH.jun26.public}%`], ['Number of shareholders', n0(shAt('No. of Shareholders', 'Mar 2024')), n0(shAt('No. of Shareholders', 'Mar 2026')), n0(OH.jun26.shareholders)]], source: 'Screener.in (BSE shareholding patterns); AR FY26 (Gamnat Pte Ltd 4.9%, ICICI Prudential Life 3.0%, Malabar India Fund 2.2% at Mar-2026)' } },
  { callout: `**The encumbrance:** on 5-Jun-2026 AGPL Pte Ltd borrowed (up to US$170 m, guaranteed by Affle Holdings) from Citibank, HSBC Singapore and Standard Chartered against a non-disposal undertaking over the whole ${OH.jun26.promoters}% promoter stake. At least US$90 m was to fund the warrant subscription. It is not a pledge, but it works like one: if the lenders call the loan, the founder may have to sell or pledge shares. We read this from a news summary of the filing; we did not read the filing itself.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founder-controlled board with modest related-party flows; the warrants, the share-backed loan and Bobble need watching',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: C.management.map(m => [m.name, m.role, rup(m.note || '')]), source: 'AR FY26 (board, KMP, remuneration and related-party notes); Q1FY27 call' } },
    { verdicts: [
      ['Board', 'Medium', 'Founder is chair, MD and CEO; two non-executive directors (one moved from independent after two terms in Jun-2025); five independent directors at the AR date; co-founder Anuj Kumar left the board on 16-Apr-2026.', 'Independent majority, but one person decides.'],
      ['Related parties', 'Good', 'AXPL Pvt Ltd (formerly Affle X, a promoter-group company): services to Affle ₹4.4 cr in FY26 (₹3.7 cr in FY25); Affle Holdings ₹0.7 cr of services and ₹0.9 cr of reimbursements; AGPL ₹0.4 cr. Small relative to ₹2,709 cr of revenue.', 'Disclosed and small; AXPL is worth tracking.'],
      ['Promoter funding', 'Weak', 'Promoter sold ~₹483 cr of shares in 2021-24, then in 2026 borrowed against its stake to buy ₹1,100 cr of warrants at ₹1,487 (25% paid).', 'Commitment is welcome, but a leveraged promoter is a risk in a falling market.'],
      ['Capital raises', 'Medium', 'QIP 2021 and Gamnat 2023 well disclosed with monitoring reports; ₹499 cr of the 2023 money still unused after 2.5 years and re-assigned to acquisitions (May-2026).', 'Raises run ahead of need.'],
      ['Accounts', 'Good', 'Unmodified audit; key audit matters on revenue/receivables and capitalised software; single-CGU goodwill test; Bobble not impaired.', 'No red flags; two judgement areas.'],
      ['Pay and ESOPs', 'Good', 'Founder takes ₹0.25 mn; CFO ₹1.93 cr + ₹0.73 cr ESOP cost; ESOP cost ₹9.4 cr; a past loan to the CFO was repaid.', 'Modest.'],
      ['Shareholder returns', 'Weak', 'No dividend or buyback ever; all cash kept for acquisitions.', 'Fine while growth is 20%; a question if it slows.'],
    ].map(r => r.map(rup)), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (notes 32, 39, 44-46; board\'s report); postal ballot (May-2026); exchange filings; GAM Research' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./AFFLE.part3b') };
