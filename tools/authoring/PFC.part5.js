// Power Finance Corporation report, part 5: the REC merger, Q1FY27 and guidance, earnings quality, ownership and
// governance.
const X = require('./PFC.ctx');
const { C, F, S, SB, MERGER, DISC_ROWS, closes, price, SH, n0, n1, n2, pc, Q1, recMktPs } = X;
const G = C.guidance, F26 = C.fy26;
const bp = v => `${v < 0 ? '−' : '+'}${n0(Math.abs(v))}bp`;
const swapImplied = 0.88 * closes.PFC, recPremium = (closes.RECLTD / swapImplied - 1) * 100;
const noDisc = DISC_ROWS.find(r => r.disc === 0).v;

const merger = {
  id: 'merger', nav: 'The REC merger', kicker: 'Corporate action', title: 'The REC merger: it removes the holding discount, but the hard questions are unanswered',
  blocks: [
    { p: `After the Union Budget of 1-Feb-2026 signalled a restructuring of the two state power lenders, the boards of PFC and REC agreed in principle on 6-Feb-2026 to merge REC into PFC, and on 28-Jun-2026 approved a scheme: REC's shareholders get **88 PFC shares for every 100 REC shares**, with an appointed date of **1-Apr-2027**. The President's approval was conveyed through a Ministry of Power letter of 10-Jun-2026. On 30-Sep-2026 the scheme still needed the RBI, the stock exchanges and SEBI, shareholder and creditor meetings, and the NCLT. The merged lender would have a balance sheet of more than ₹12 lakh cr and a renewable book of over ₹1.6 lakh cr.` },
    { exhibit: { type: 'table', title: 'Merger arithmetic (our assumptions where marked)', head: ['', 'Value', 'Note'], wide: [2], rows: [
      ['REC shares in issue', `${n1(C.group.rec.recSharesTotal)} cr`, 'Screener (equity capital ₹2,633 cr of ₹10 shares)'],
      ['Held by PFC (cancelled on merger)', `${n1(S.rec.shares)} cr`, 'Our assumption: the usual treatment in a merger by absorption'],
      ['New PFC shares to REC\'s other holders', `${n1(MERGER.newSh)} cr`, '0.88 × 124.7 cr'],
      ['PFC shares after the merger', `${n1(MERGER.shMerged)} cr`, `+${n0(MERGER.newSh / SH * 100)}% vs ${n1(SH)} cr today`],
      ['Government of India stake after a plain swap', `${n1(MERGER.goiPct)}%`, 'from 55.99%; below the 51% that defines a government company'],
      ['REC/PFC price ratio on 30-Sep-2026', n2(MERGER.swapMkt), `vs 0.88 in the scheme: REC trades ${n1(recPremium)}% above its swap value (₹${n1(swapImplied)})`],
      ['Value per PFC share, merged, no holding discount', `₹${n0(MERGER.perShare)}`, `vs ₹${n0(SB.perShare)} in our base SOTP and ₹${n0(noDisc)} with no discount but no merger`],
    ], source: 'Company filings (Jun-2026); NSE closes 30-Sep-2026; GAM Research' } },
    { p: `**What it does for PFC shareholders.** The obvious gain is the end of the holding discount: on our numbers removing the 20% discount on REC is worth ~₹${n0(noDisc - SB.perShare)} a share. The merger itself is worth less than that, ₹${n0(MERGER.perShare)} against ₹${n0(noDisc)}, because PFC issues its shares at 0.88 REC shares' worth while we value PFC above its market price: the ratio was set near market prices, when PFC looked cheaper than REC. Cost savings are small (Morgan Stanley: limited), because both lenders already run on ~0.1-0.2% of loans (excluding hedging costs). Funding and pricing power could improve (one issuer instead of two competing for the same state utilities), and capital would be ample.` },
    { p: '**What it risks.** (1) The Government stake: a plain swap leaves the Government with ~42%. The companies said the merged entity will remain a "government company"; how (fresh equity from the Government, a law change, or a different structure) had not been announced by 30-Sep-2026. PFC\'s AAA, sovereign-linked funding depends on this. (2) Exposure limits: one lender with ~₹11.6 lakh cr of loans to the same states hits single- and group-borrower limits sooner, and banks\' own limits on lending to one group bite harder. (3) Execution: two IT systems, two treasury books, and REC\'s shareholders (REC traded above its swap value on 30-Sep-2026) may push for better terms.' },
    { callout: `**Our approach:** the merger is not in our base case. It was announced but not approved on 30-Sep-2026, and its terms for the Government stake were unknown. We show the merged value (₹${n0(MERGER.perShare)}) as a sensitivity. If the merger completes on the announced terms without hurting funding costs, the target would rise by ~₹${n0(MERGER.perShare - SB.perShare)}; if the Government stake issue raises PFC's cost of funds by 10bp, that costs ~₹500 cr a year.` },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit up on a write-back; the loan book shrank',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 (standalone, ₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'YoY'], rows: [
      ['Interest income', '13,739', n0(Q1.interestIncome), X.pc1((Q1.interestIncome / 13739 - 1) * 100)],
      ['Interest expense', '8,262', n0(Q1.interestExpense), pc((Q1.interestExpense / 8262 - 1) * 100)],
      ['Net interest income', n0(Q1.niiQ1fy26), n0(Q1.nii), pc((Q1.nii / Q1.niiQ1fy26 - 1) * 100)],
      ['Net profit', n0(Q1.patQ1fy26), n0(Q1.pat), pc((Q1.pat / Q1.patQ1fy26 - 1) * 100)],
      ['Loan book', '5,49,786', n0(Q1.loanBook), pc(Q1.loanGrowthYoY)],
      ['Disbursements', n0(Q1.disbursementsQ1fy26), n0(Q1.disbursements), pc((Q1.disbursements / Q1.disbursementsQ1fy26 - 1) * 100)],
      ['Spread / NIM (company basis)', '2.61% / 3.68%', `${n2(Q1.spreadCo)}% / ${n2(Q1.nimCo)}%`, `${bp((Q1.spreadCo - 2.61) * 100)} / ${bp((Q1.nimCo - 3.68) * 100)}`],
      ['Gross / net Stage 3', '1.92% / 0.38%', `${n2(Q1.gnpa)}% / ${n2(Q1.nnpa)}%`, 'improved'],
    ], source: 'Q1FY27 presentation (7-Aug-2026); Screener.in (Q1FY26 Stage 3)' } },
    { p: `Profit rose 5% only because ~₹560 cr was released on a state utility's rating upgrade (Motilal Oswal); NII fell 4%. Interim dividend ₹3.90 (₹3.70 a year earlier). The stock fell from ~₹420 before the results to ₹376 a week later, then to ₹364 when Morgan Stanley downgraded it (20-Aug) and ₹${n1(price)} on 30-Sep (a 52-week low of ₹326.95 on 29-Sep).` },
    { bullets: [`**Loan growth:** ${G.loanGrowth}.`, `**Spread:** ${G.spread}.`, `**Credit:** ${G.creditCost}.`, `**Borrowing:** ${G.borrowing}.`, `**Dividend:** ${G.dividend}.`] },
  ],
};

const earningsQuality = {
  id: 'quality-of-earnings', nav: 'Earnings quality', kicker: 'Accounts', title: 'Earnings quality: good, with three things to adjust for',
  blocks: [
    { exhibit: { type: 'table', title: 'FY26 profit: what was recurring', head: ['Item', '₹ crore', 'Treatment in our forecasts'], wide: [2], rows: [
      ['Reported net profit', n0(F26.pat), ''],
      ['Net release of impairment (Sinnar, TRN; DISCOM rating upgrades)', n0(-F26.impairment), 'Not repeated: credit cost {{F.creditCost.0|n2}}-{{F.creditCost.2|n2}}% of loans'],
      ['Net FX translation loss', n0(F26.fxLoss), 'Recurring hedging cost: ₹1,000 cr a year in operating costs'],
      ['Dividends received (REC ₹2,717 cr)', n0(F26.dividendIncome), 'Recurring; forecast from REC\'s payout (₹2,600-2,950 cr)'],
      ['Deferred tax charge', n0(F26.deferredTax), 'Inside a 19.5% effective tax rate'],
      ['Profit without the release (after tax at 19.1%)', n0(F26.pat + F26.impairment * (1 - 0.191)), 'The base FY27E is built from'],
    ], source: 'AR FY26 standalone statements; Q4FY26 investor meet; GAM Research' } },
    { p: 'Other points: (1) Stage 3 under Ind AS (₹6,323 cr) differs from NPAs under the RBI\'s income-recognition rules (₹10,517 cr) because the latter also counts some restructured and Stage 1/2 loans; coverage is high on either. (2) ECL on standard loans is ~0.4% of loans, low for project loans but consistent with state-backed borrowers. (3) REC\'s dividend counts in PFC\'s standalone revenue and is passed on as PFC\'s own dividend; the standalone ROE therefore includes a ~19% cash yield on REC\'s 2019 cost. (4) RDSS grants that PFC administers as nodal agency pass through and are not in its profit.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    ...base.blocks,
    { p: `The President of India holds 55.99% (Jun-2026), unchanged through the shareholding data we have (Dec-2023 to Jun-2026); we found no offer for sale. Foreign funds held 20.5% and domestic funds 14.5%. Dividends follow DIPAM's guidelines, and DIPAM encourages quarterly interim dividends. After a plain REC swap the Government would hold ~${n0(MERGER.goiPct)}%, which is why "government company" status is the key merger question. Board: the FY26 annual report shows a chairman & managing director (Parminder Chopra), two whole-time directors, a Government nominee and two independent directors; board appointments rest with the Government, as at most state-owned companies.` },
  ],
});

module.exports = { merger, guidance, earningsQuality, ownership };
