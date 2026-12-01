// Godfrey Phillips report, part 4: competitive-advantage scorecard and Q1FY27 with the outlook known by 30-Sep-2026.
const X = require('./GODFRYPHLP.ctx');
const { D, Q1, n0, n1, rup, q, C } = X;
const yoy = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 100))}%`;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a protected industry and good brands, but Godfrey is a distant number two whose best brand belongs to its partner',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(r => r.map(rup)), source: 'AR FY26; CRISIL (31-Jul-2026); company decks; GAM Research' } },
    { callout: '**Verdict:** Godfrey has a narrow moat. The industry is protected (licensing, an advertising ban, a few incumbents, leaf know-how) and its brands have shown they can take share. But it is a distant number two (~19% of legal volume, CRISIL), concentrated in the north and west, and its most valuable brand, Marlboro, is Philip Morris\'s: Godfrey earns a manufacturing margin and 24.8% of the trading profit, on agreements whose terms are not public. The Feb-2026 tax change did not weaken it against ITC, but showed that its pricing follows ITC\'s and is capped by illicit packs.' },
  ],
};

const quarter = {
  id: 'quarter', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: the first full quarter of the new tax; volume held, realisation, margins and exports did not',
  blocks: [
    { p: `Q1FY27 (reported 27-Jul-2026): gross sales value ₹${n0(Q1.gsv)} cr (+39%), excise ₹${n0(Q1.excise)} cr, revenue net of excise ₹${n0(Q1.netRevenue)} cr (${yoy(Q1.netRevenue, Q1.prior.netRevenue)}). EBITDA ₹${Q1.ebitda} cr (${yoy(Q1.ebitda, Q1.prior.ebitda)}), a 15.1% margin (22.7% a year earlier). The cigarette segment result fell to ₹139 cr from ₹299 cr. Other income held at ₹${n1(Q1.otherIncome)} cr, but the associate's share fell to ₹${n1(Q1.associates)} cr from ₹${n1(Q1.prior.associates)} cr. Owners' profit ₹${n1(Q1.pat)} cr (${yoy(Q1.pat, Q1.prior.pat)}); EPS ₹${Q1.eps}. Domestic volume fell only 1.9% (1,866 million sticks a month); leaf exports fell to ₹${Q1.umtExports} cr from ₹${Q1.prior.umtExports} cr. The CEO: "${rup(Q1.quote.replace(/ \(CEO.*$/, ''))}"; the tax burden "has not only impacted industry profitability but also contributed to the growth of illicit trade". The company holds no earnings calls and gives no guidance.` },
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 and Q4FY26 (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Gross sales value (incl. GST, cess, excise)', n0(q('Q1FY26').gsv), n0(q('Q4FY26').gsv), n0(q('Q1FY27').gsv), yoy(q('Q1FY27').gsv, q('Q1FY26').gsv)],
      ['Excise duty and NCCD', n0(q('Q1FY26').excise), n0(q('Q4FY26').excise), n0(q('Q1FY27').excise), '8x'],
      ['Revenue net of excise', n0(q('Q1FY26').revenue), n0(q('Q4FY26').revenue), n0(q('Q1FY27').revenue), yoy(q('Q1FY27').revenue, q('Q1FY26').revenue)],
      ['Gross profit (company)', n0(q('Q1FY26').grossProfit), n0(q('Q4FY26').grossProfit), n0(q('Q1FY27').grossProfit), yoy(q('Q1FY27').grossProfit, q('Q1FY26').grossProfit)],
      ['EBITDA', n0(q('Q1FY26').ebitda), n0(q('Q4FY26').ebitda), n0(q('Q1FY27').ebitda), yoy(q('Q1FY27').ebitda, q('Q1FY26').ebitda)],
      ['Cigarette and tobacco segment result', n0(q('Q1FY26').cigSegResult), n0(q('Q4FY26').cigSegResult), n0(q('Q1FY27').cigSegResult), yoy(q('Q1FY27').cigSegResult, q('Q1FY26').cigSegResult)],
      ['Other income (excl. associates)', n1(q('Q1FY26').otherIncomeExAssoc), n1(q('Q4FY26').otherIncomeExAssoc), n1(q('Q1FY27').otherIncomeExAssoc), yoy(q('Q1FY27').otherIncomeExAssoc, q('Q1FY26').otherIncomeExAssoc)],
      ['Share of associates', n1(q('Q1FY26').associates), n1(q('Q4FY26').associates), n1(q('Q1FY27').associates), yoy(q('Q1FY27').associates, q('Q1FY26').associates)],
      { hl: true, cells: ['**Net profit (owners)**', `**${q('Q1FY26').pat}**`, `**${q('Q4FY26').pat}**`, `**${q('Q1FY27').pat}**`, `**${yoy(q('Q1FY27').pat, q('Q1FY26').pat)}**`] },
      ['Domestic volume (million sticks a month)', n0(q('Q1FY26').volume), n0(q('Q4FY26').volume), n0(q('Q1FY27').volume), '−1.9%'],
      ['Leaf exports (unmanufactured tobacco)', n0(q('Q1FY26').umtExports), n0(q('Q4FY26').umtExports), n0(q('Q1FY27').umtExports), yoy(q('Q1FY27').umtExports, q('Q1FY26').umtExports)],
    ], source: 'Q1FY27 results (consolidated statement and segment note, 27-Jul-2026) and deck; Q4FY26 and Q1FY26 decks; Screener.in' } },
    { bullets: [
      '**Pricing:** "balanced pricing strategy to ensure that consumer impact is phased and not in one go"; pocket Marlboro ₹70 → ₹85 by May (press).',
      '**Exports:** "impacted due to various geopolitical factors"; the company aims to expand through crop development and customer relationships.',
      '**Insurance:** ₹100 cr interim payment received on the ₹284 cr fire claim; the rest awaits the insurer\'s assessment.',
      '**Dividend:** final dividend of ₹33 for FY26 (record date 11-Aug-2026, AGM 24-Aug-2026).',
      '**Not disclosed:** price increases by brand, Marlboro volume, export margins, capex plans; no earnings call.',
    ] },
    { callout: `**So what:** Q1FY27 is the clean read on the new regime. Annualised it is EPS of ~₹51; our FY27E of ₹{{F.eps.0|n1}} assumes Q2-Q4 recover to an average of ~₹${n1(( X.F.eps[0] - Q1.eps) / 3)} a quarter (FY26 Q2-Q3: ₹19.6-22.0) as price increases land, and an associate share that climbs back from ₹28 cr a quarter.` },
  ],
};

module.exports = { moat, quarter };
