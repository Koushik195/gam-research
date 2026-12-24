// Alok Industries report, part 3: the division build (revenue forecast), the Reliance relationship, moat.
const X = require('./ALOKINDS.ctx');
const { C, D, F, n0, n1, DB, bld, D0, SG } = X;
const RP = C.relatedParties, J = RP.jointControl, G = RP.relianceGroup;
const A26 = SG.annual.find(r => r.fy === 'FY26');
const cell = (i, key) => n0(bld[i].rows.find(r => r.key === key).v);

const divisions = {
  id: 'divisions', nav: 'Divisions & revenue build', kicker: 'Revenue build', title: `Revenue build: ₹${n0(F.sales[0])} / ${n0(F.sales[1])} / ${n0(F.sales[2])} cr in FY27-29E; fabric and home textiles grow, Mileta leaves`,
  blocks: [
    { p: 'The company gives no guidance and holds no earnings calls, so the build rests on the FY26 division table, the Q1FY27 result and the trade changes known by 30-Sep-2026. We forecast each division\'s sales and add them up; the total is checked against the model in our authoring file. Division profit is not disclosed, so the margin is forecast for the company as a whole.' },
    { exhibit: { type: 'table', title: 'Division build (₹ crore)', head: ['Division', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Growth assumed', 'Why'], wide: [6], rows: [
      ...DB.map(r => [r.name, n0(r.fy26), cell(0, r.key), cell(1, r.key), cell(2, r.key), r.levels ? 'half a year, then nil' : r.growth.map(v => v + '%').join(' / '), r.why]),
      { hl: true, cells: ['**Consolidated revenue (build)**', n0(DB.reduce((s, r) => s + r.fy26, 0)), ...bld.map(b => `**${n0(b.rev)}**`), F.salesGrowth.map(v => (v >= 0 ? '+' : '') + n1(v) + '%').join(' / '), 'Model revenue: ' + F.sales.map(n0).join(' / ') + ' (rounded growth rates)'] },
    ], source: 'AR FY26 MD&A Tables 5 and 11 (FY26); GAM estimates' } },
    { p: `**Apparel fabric (29% of FY26 sales).** The fastest-growing division: +18.8% in FY26, with domestic woven fabric +31% as oversupply in the Indian fabric market eased. Embroidery fell 39% on weak US and EU fashion demand. We assume +12% / +10% / +9%.` },
    { p: `**Home textiles (19%).** Bedding fell 4.9% and bath 21.1% in FY26 as the US tariff rose to 50% from August 2025; exports are two-thirds of this division. With the tariff at 18% since February 2026 we assume +8% a year, which takes the division back to its FY25 level only in FY28E.` },
    { p: `**Polyester (28%).** A conversion fee from Reliance. Sales fell 4.8% in FY26. Growth depends on how much capacity Reliance books (utilisation was 69% in FY25) and on the fee, neither of which outside shareholders can see in advance. We assume +5% / +4% / +3%. **Cotton spinning (17%)** is commodity yarn (−5.0% in FY26): +4% a year.` },
    { p: `**Mileta (Czech Republic).** Sales ₹${n0(A26.mileta)} cr and a loss of ₹5.92 cr in FY26. Alok agreed on 16-Dec-2025 to sell it to CRESCON a.s. for EUR 558,825; completion was expected by March 2026 and was still pending at 30-Sep-2026. We keep half a year of its sales in FY27E. The sale removes ~5% of consolidated revenue and almost no profit.` },
    { callout: `**So what:** on our build revenue grows 4-6% a year after losing Mileta, to ₹${n0(F.sales[2])} cr in FY29E. That is roughly the size of Filatex or RSWM, companies with market values of ₹1,000-4,800 cr.` },
  ],
};

const reliance = {
  id: 'reliance', nav: 'The Reliance relationship', kicker: 'Related parties', title: 'Reliance is owner, lender, guarantor, supplier and customer: 31% of revenue and four-fifths of the claims',
  blocks: [
    { p: `Alok's annual report lists Reliance Industries and JM Financial ARC (as trustee of JMFARC-March 2018-Trust) as "parties having joint control over the Company". Reliance holds 40.01% of the shares and has three of the seven board seats; JM Financial ARC has one. The table shows every dealing with them in FY26, from the audited related-party note.` },
    { exhibit: { type: 'table', title: 'Dealings with Reliance, its group and JM Financial ARC, FY26 (₹ crore)', head: ['Item', 'FY26', 'FY25', 'What it is'], wide: [3], rows: [
      ['Sales of services to Reliance', n0(J.salesServices), n0(RP.fy25.salesServices), 'Polyester job-work fee: "a fixed price based on capacity utilisation", mutually negotiated'],
      ['Sales of goods to Reliance and group companies', n0(J.salesGoods + G.salesGoods), n0(RP.fy25.salesGoods + G.salesGoodsFy25), 'Fabric and garments, incl. to Reliance Retail group companies'],
      { hl: true, cells: ['**Total sales to Reliance and group**', `**${n0(J.salesGoods + J.salesServices + G.salesGoods)}**`, n0(RP.fy25.salesGoods + RP.fy25.salesServices + G.salesGoodsFy25), '30.6% of FY26 consolidated revenue (30.5% in FY25)'] },
      ['Purchases of goods from Reliance and group', n0(J.purchases + G.purchases), n0(RP.fy25.purchases + G.purchasesFy25), 'Raw materials and other goods'],
      ['Preference dividend accrued to Reliance', n0(J.prefDividend), '321', '9% cumulative; not paid'],
      ['Guarantee commission paid to Reliance', '1.75', '1.75', `For the corporate guarantee on ₹${n0(D0.bankTermLoans)} cr of bank loans`],
      ['Assigned debt owed to Reliance and JM Financial ARC', n0(D0.assignedTotal), n0(D0.assignedTotal), 'Interest-free to 14-Sep-2028'],
      ['Preference shares held by Reliance', n0(D0.ncrps + D0.ocps), '3,543', 'Plus unpaid dividend of ₹804 cr (₹485 cr)'],
    ], source: 'AR FY26 (29-Jun-2026), consolidated note 43. The note says sales and purchases are "on the same terms as applicable to third parties in an arm\'s length transaction".' } },
    { p: `**What the support is worth, and to whom.** CARE rates Alok's bank loans AA+ only because of Reliance: "Ratings centrally factor availability of unconditional and irrevocable corporate guarantees from RIL to entire term debt of AIL". CARE lists as negative triggers "any substantial decline in RIL's holding in AIL" and a "change in stance of timely and need-based support by RIL". So Reliance stands behind the banks. For shareholders the picture is different: every form of support so far (assigned debt, preference shares, guaranteed loans) has been a claim that ranks ahead of them.` },
    { p: '**The conflicts are structural, not alleged.** We found no regulatory action, audit qualification or allegation of wrongdoing about these dealings, and the audited note describes them as arm\'s length. Our point is narrower: the price of 25% of Alok\'s revenue (the job-work fee), the cost and terms of four-fifths of its liabilities, and the decision to keep funding it are all set by the same party. Outside shareholders have no way to check that the fee is what an independent converter would earn, and the company publishes nothing that would let them.' },
    { callout: `**So what:** the bull case for the shares is that Reliance will one day repair the balance sheet in a way that leaves value for minorities. Six years on it has not, the interest holiday on ₹${n0(D0.assignedTotal)} cr ends in two years, and the co-promoter has started selling. We do not assume any waiver or conversion in our numbers.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: none of its own; the only strength is the parent',
  blocks: [
    { verdicts: D.moat.map(m => [m.factor, m.score >= 4 ? 'Strong' : m.score >= 3 ? 'Moderate' : m.score >= 2 ? 'Weak' : 'None', m.note, m.factor === 'Parent support' ? 'A credit strength, not an equity one.' : m.score >= 2 ? 'Not enough to earn a normal margin.' : 'No advantage.']),
      head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; CARE Ratings (9-Jan-2026); Screener.in peer data' },
    { callout: '**Honest verdict:** there is no moat. Alok sells commodities at a margin far below its peers\' and a conversion service to its own controlling shareholder. The plant has scale, but scale without utilisation and with this balance sheet has not produced a profit in any year since the rescue.' },
  ],
};

module.exports = { divisions, reliance, moat };
