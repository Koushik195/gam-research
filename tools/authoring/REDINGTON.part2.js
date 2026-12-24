// Redington report, part 2: what the company does, history and corporate actions, industry and the tailwind test.
const X = require('./REDINGTON.ctx');
const { C, D, F, BL, BG, build, n0, n1, sa, P, rs, peName, Q1, G } = X;
const B = C.profile, I = D.industry;
const g = (a, c) => `${a >= c ? '+' : '−'}${Math.abs(Math.round((a / c - 1) * 100))}%`;

const business = {
  id: 'business', nav: 'What Redington does', kicker: 'The business', title: 'The middleman of technology: ~450 brands in, 73,000 resellers out, across ~40 markets, on a 2% margin',
  blocks: [
    { p: rs(`${B.what} ${B.model}`) },
    { p: rs(`**Business groups.** ${B.verticals} In FY26 MSG was ₹${n0(sa('FY26').msg)} cr, ESG ₹${n0(sa('FY26').esg)} cr, SSG ₹${n0(sa('FY26').ssg)} cr and TSG ₹${n0(sa('FY26').tsg)} cr of revenue. **Markets.** SISA (Singapore, India, South Asia) ₹${n0(sa('FY26').sisaRev)} cr; Middle East and Africa (ROW excluding Arena) ₹${n0(sa('FY26').rowExArenaRev)} cr; Arena (Turkey) ~₹${n0(sa('FY26').arenaRev)} cr (company basis).`) },
    { exhibit: { type: 'table', title: 'From markets to revenue: our build (₹ crore, company basis)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['SISA (India, Singapore, South Asia)', n0(BL.base.sisa), ...build.map(r => n0(r.sisa)), `+${BG.sisa.join('% / +')}%: Q1FY27 +63%; price-led ESG and premium phones fade from H2; data centres and cloud keep growing`],
      ['ROW excluding Arena (Middle East, Africa)', n0(BL.base.row), ...build.map(r => n0(r.row)), `+${BG.row.join('% / +')}%: Q1FY27 +16% despite the West Asia crisis`],
      ['Arena (Turkey)', n0(BL.base.arena), ...build.map(r => n0(r.arena)), `${BG.arena.join('% / ')}%: exits from Lira businesses annualise`],
      { hl: true, cells: ['**Total (company basis)**', `**${n0(BL.base.sisa + BL.base.row + BL.base.arena)}**`, ...build.map(r => `**${n0(r.tot)}**`), `growth ${build.map(r => n1(r.g) + '%').join(' / ')}`] },
      ['Revenue from operations (= model)', n0(X.A.sales[X.b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}', 'Same growth applied to Screener revenue (company figures include ~₹185 cr of other income)'],
    ], source: 'Q4FY26 presentation slide 23 (FY26 by market; Arena = global less the other two); GAM estimates (assumptions.json "build", checked against the model in REDINGTON.ctx.js)' } },
    { callout: `**So what:** Redington does not make anything and cannot set prices. It earns a small spread for carrying stock, giving credit and delivering across difficult markets, and it is paid partly in rebates from brands for hitting targets. Its value to brands is reach and credit; its value to investors is how fast it turns capital. Growth comes from whatever technology its markets are buying, which this year is expensive PCs, premium phones, data-centre gear and cloud.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Chennai PC distributor to an emerging-markets multinational with no promoter; the Turkish bet still hurts',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h.year, rs(h.event), h.src]), source: 'Company filings as cited' } },
    { callout: `**Impact on the numbers:** (1) The FY22 1:1 bonus doubled the share count to ${n1(X.SH_CR)} cr; Screener's EPS history is restated. (2) Arena is consolidated although Redington owns 49.4%, so 100% of its revenue and losses sit in the group accounts and 50.6% of its profit or loss goes to non-controlling interests; we use profit attributable to shareholders throughout (REDINGTON.patch.js). (3) Exceptional items: the FY25 Paynet gain (₹${n1(X.EXC[2025].exc)} cr after minorities) and the FY26 Arena impairment (₹${n1(-X.EXC[2026].exc)} cr) are removed from the EPS we use for valuation history. (4) Ind AS 29 hyperinflation accounting applies to the Lira subsidiaries (impact 'not significant', AR FY26 note 46).` },
  ],
};

const IND = ['REDINGTON', 'RPTECH', 'DMART', 'TRENT', 'PGEL', 'TCS', 'INFY'];
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Distribution: huge volumes, thin margins, and brands that can always go direct',
  blocks: [
    { p: rs(`${I.size} ${I.drivers}`) },
    { p: rs(I.economics) },
    { exhibit: { type: 'table', title: 'Redington against the closest listed names (30-Sep-2026)', head: ['Company', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'ROE', 'Trailing P/E'], rows: IND.map(s => [s === 'REDINGTON' ? '**Redington**' : peName(s), n0(P[s].revenue), P[s].ebitdaMargin != null ? P[s].ebitdaMargin + '%' : '–', P[s].roe != null ? P[s].roe + '%' : '–', P[s].pe > 0 ? n1(P[s].pe) + 'x' : '–']), source: 'Screener.in at the NSE close on 30-Sep-2026 (trailing multiples). Rashi Peripherals is the only listed Indian IT distributor; the others are the nearest settled sets (IT, retail, electronics) used in our valuation.' } },
    { callout: `**So what:** no listed company does what Redington does at its scale in its markets. Rashi Peripherals is a much smaller India-only distributor; the IT services and retail names used for the sector move have very different economics. That is why the peer evidence in our valuation is weak and why we show several sets.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tech-spending tailwind reach Redington? Yes, all of it, including the part that is just higher prices',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Redington?', 'Evidence'], wide: [2], rows: [
      ['Premium smartphones (Apple, Samsung, Google)', 'Yes', `MSG +${n0((sa('FY26').msg / sa('FY25').msg - 1) * 100)}% in FY26 and +21% in Q1FY27 (India +88%); ~6,000 dedicated premium outlets built with one brand. Management: price rises are 'slowing down the demand'.`],
      ['AI PCs and the PC refresh', 'Yes, mostly price', `ESG +35% in Q1FY27, but units 'flat to a single digit'; ~2/3 of ESG growth is price; 2-3 months of channel stock (Q1FY27 call).`],
      ['Data centres and neo-clouds in India', 'Yes, lumpy', rs(G.dataCentres)],
      ['Cloud and software (SSG)', 'Yes', `SSG ₹${n0(sa('FY25').ssg)} cr to ₹${n0(sa('FY26').ssg)} cr (+37%), +52% in Q1FY27; target ~US$5 bn in about three years at 5.5-6% gross margin.`],
      ['Middle East IT spending', 'Partly', rs(G.middleEast)],
      ['Turkey', 'No: a headwind', rs(G.arena)],
    ], source: 'Company presentations and calls (Q4FY26, 17-Jun-2026 investor meet, Q1FY27)' } },
    { callout: '**Verdict:** the tailwinds reach Redington in full, because a distributor rides whatever its markets buy. The problem is that the strongest one in FY27, higher component prices, is not a tailwind it keeps: it inflates revenue and working capital, and it reverses when prices fall. The durable tailwinds are cloud/software and data centres, which are still ~35% of revenue together.' },
  ],
};

module.exports = { business, history, industry, tailwind };
