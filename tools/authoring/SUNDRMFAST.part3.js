// Sundram Fasteners report, part 3: the revenue channels (domestic, exports, subsidiaries), non-auto, and the moat.
const X = require('./SUNDRMFAST.ctx');
const { C, D, SA, SQ, QL, BL, CH, CHN, bld, base26, expShare, divCagr, n0, n1, pc } = X;
const S24 = SA.find(a => a.fy === 'FY24'), S25 = SA.find(a => a.fy === 'FY25'), S26 = SA.find(a => a.fy === 'FY26');
const rup = s => String(s).replace(/Rs ?/g, '₹');

const channels = {
  id: 'channels', nav: 'Domestic, exports, subsidiaries', kicker: 'Revenue channels', title: 'Domestic sales carried FY26; exports are the swing factor for FY27',
  blocks: [
    { p: `SFL discloses three revenue channels. **Domestic sales** (standalone: OEM supplies and the aftermarket) rose from ₹${n0(S24.domestic)} cr in FY24 to ₹${n0(S26.domestic)} cr in FY26 (+13% in FY26, with aftermarket retail up ~20% in Q4). **Exports** (standalone, mostly North American trucks, engines and cars) grew 12% in FY25 to ₹${n0(S25.exports)} cr and then fell 8% to ₹${n0(S26.exports)} cr in FY26 as US tariffs and EV-programme cuts hit; Q4FY26 (+6%) and Q1FY27 (+23%) turned the corner. **Subsidiaries** (China fasteners and bearing housings, UK forgings, TVS Upasana, net of eliminations) were flat at ~₹${n0(S26.subs)} cr in FY25-26 and grew ~26% in Q1FY27.` },
    { pair: [
      { type: 'column', title: 'Standalone domestic and export sales by quarter', unit: '₹ crore', x: QL, series: [{ name: 'Domestic', values: SQ.map(q => Math.round(q.domestic)), fmt: 'num' }, { name: 'Exports', values: SQ.map(q => Math.round(q.exports)), fmt: 'num' }], labels: 'all', source: 'Company quarterly decks; Q2FY26 exports derived from the year total' },
      { type: 'stacked', title: `Our build: exports back to ~${Math.round(expShare[2])}% of revenue by FY29E`, unit: '₹ crore', x: ['FY26', ...bld.map(r => r.y)], series: CH.map(k => ({ name: CHN[k], values: [BL.base[k], ...bld.map(r => r[k])].map(Math.round), fmt: 'num' })), labels: 'none', source: 'Company (FY26); GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Channel build (₹ crore)', head: ['Channel', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Growth FY27E / 28E / 29E', 'CAGR FY26-29E'], rows: [
      ...CH.map(k => [CHN[k], n0(BL.base[k]), ...bld.map(r => n0(r[k])), BL.growth[k].map(g => `${g}%`).join(' / '), `${n1(divCagr(k))}%`]),
      { hl: true, cells: ['**Consolidated revenue**', `**${n0(base26)}**`, ...bld.map(r => `**${n0(r.rev)}**`), bld.map((r, i) => `${n1((r.rev / (i ? bld[i - 1].rev : base26) - 1) * 100)}%`).join(' / '), `${n1((Math.pow(bld[2].rev / base26, 1 / 3) - 1) * 100)}%`] },
    ], source: rup(`GAM Research. ${BL._why}`) } },
    { callout: '**So what:** the FY27 forecast leans on exports. Q1FY27 exports of ₹466 cr were the highest quarter we can see, and management calls Q2 and Q3 "quite strong". If exports grow 10% instead of our 19%, FY27E revenue is ~₹130 cr lower and EPS ~2% lower. Domestic growth of 14% is close to the Q1 rate against a tougher H2 base.' },
  ],
};

const nonauto = {
  id: 'nonauto', nav: 'Non-auto and new programmes', kicker: 'Diversification', title: 'Non-auto is ~35% of revenue; wind and aerospace are growing, but each is still small',
  blocks: [
    { exhibit: { type: 'table', title: 'The new growth lines (management figures, Apr-Aug 2026)', head: ['Line', 'Where it is', 'Where management wants it', 'Our read'], wide: [1, 2, 3], rows: [
      ['Wind-energy fasteners', '₹25-30 cr a month after last year\'s expansion (~₹350 cr a year)', '~₹500 cr a year after ~₹100 cr of new capex', 'Real and growing; already the largest non-auto line'],
      ['Aerospace fasteners', '₹50 cr (FY26); NADCAP and AS9100 approvals; HAL, ISRO, GE Aviation, Skyroot', '₹100 cr+ in FY27, ~₹500 cr in 2-3 years', 'Credible start; the 2-3 year target is ambitious'],
      ['Rail fasteners', '₹2-3 cr a month, ~20% tender hit rate', '~₹100 cr a year', 'Small'],
      ['GM / Stellantis (EV, PHEV, ICE)', '<₹50 cr in FY26', '₹200-250 cr in FY27; ₹750 cr at the earlier projected peak', 'The biggest single swing in exports'],
      ['Hyundai / Kia fasteners', 'Entry after BIS quality-control orders cut imports', '₹100 cr+ in 2-3 years', 'Share gain in India'],
      ['Garrett Motion, ZF (Europe)', 'Turbocharger machined parts; Sri City plant for ZF', 'Europe above its current <20% of exports', 'Early'],
      ['Submersible pumps (agri)', 'Pilot in four Tamil Nadu districts (Aug-2026)', 'Not stated', 'Optionality only'],
    ], source: 'Q1FY27 call (6-Aug-2026); Q4FY26 call (5-May-2026); Business Line clipping filed 28-Aug-2026' } },
    { callout: '**Our read:** the non-auto lines earn 1-2 points more margin than auto (management) and diversify away from trucks, which is the right strategy. But the lines management gives numbers for (wind, aerospace, rail) add up to ~₹400-450 cr today, about 7% of revenue; most of the "35% non-auto" is tractors and industrial aftermarket. We put the new lines inside our channel growth rates rather than add them on top.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a narrow moat from quality approvals and customer lock-in, no pricing power',
  blocks: [
    { verdicts: [
      ['Scale and share', 'Strong', rup(D.moat.scale), 'The default supplier for Indian OEMs'],
      ['Customer lock-in', 'Moderate', 'Safety-critical parts need long validation; long-standing export relationships (GM, Cummins); new product share of revenue ~20% on a 3-year basis', 'Sticky revenue, but programmes are re-bid'],
      ['Technology and process', 'Moderate', 'Cold forging, powder metallurgy, aerospace approvals (NADCAP, AS9100); R&D only ₹19 cr in FY26 (0.3% of revenue)', 'Process know-how, not product IP'],
      ['Pricing power', 'Weak', 'Steel passed through by contract both ways; indirect costs negotiated case by case; Q1FY27 margin fell 0.6 pt', 'Margins stay in a 15-18% band'],
      ['Diversification', 'Improving', '~35% non-auto incl. tractors; exports ~26% of standalone turnover; top end-market North American trucks', 'Less cyclical than a pure truck supplier'],
      ['Capital intensity', 'Weak', 'Cash conversion cycle ~175 days; ROCE 17-18%', 'Growth needs a lot of working capital'],
    ], head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (annual report, presentations and calls to Sep-2026)' },
    { callout: '**Honest verdict:** SFL has a narrow moat: quality approvals, single-source positions and decades-long relationships keep competitors out of its accounts, but they do not give it pricing power. Returns of 17-18% on capital are good, not exceptional, and are held back by heavy working capital. It is a reliable compounder at industry growth, not a structural share gainer.' },
  ],
};

module.exports = { channels, nonauto, moat };
