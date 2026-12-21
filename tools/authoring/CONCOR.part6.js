// Container Corporation of India report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./CONCOR.ctx');
const { ruleText, ratingFor } = require('../../src/ratings');
const { F, AJ, n0, n1, pc1, price, evMULT, ALT, EVS, EV12, rating, buyBelow, sellAbove, medTp, mo, ebSep, secEv, ownEv, tpEv, sa, Q1, QS, LLF, subsets, BS } = X;
const rt = m => ratingFor((tpEv(m) / price - 1) * 100);
const hm = (price * 1.15 * X.shares + X.ndSep) / ebSep.base; // EV/EBITDA at which today's price becomes a BUY on the rule
const perTurn = ebSep.base / F.shares; // ₹ a share for each 1x of EV/EBITDA
const sepSales = (F.sales[1] + F.sales[2]) / 2;
const perMargin = sepSales * 0.001 * evMULT.base / F.shares; // 10bp of Sep-28E EBITDA margin at the target multiple
const perLlf = 100 * evMULT.base / F.shares; // ₹100 cr a year more land licence fee (pre-tax EBITDA) at the multiple
const fy = sa('FY26'), f22 = sa('FY22');

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the rail-container leader with net cash, volumes growing but revenue per box falling; ${rating} on the rule, but the rating depends on the peer set`,
  blocks: [
    { callout: `**What you are buying:** India's largest container rail operator (55% of rail container volume in Q1FY27), 54.8% owned by the government through the Ministry of Railways, with ~₹${n0(X.cashMar26)} cr of cash and deposits and no meaningful debt beyond leases. Volumes grew ~${n0(((fy.eximTeuK + fy.domTeuK) / (f22.eximTeuK + f22.domTeuK)) ** 0.25 * 100 - 100)}% a year FY22-26, but revenue per TEU fell over FY24-26 (EXIM ₹${n0(sa('FY24').eximRealisation)} → ₹${n0(fy.eximRealisation)}, domestic ₹${n0(sa('FY24').domRealisation)} → ₹${n0(fy.domRealisation)}); by Q1FY27 the lowest since FY12, which MOSL puts down partly to shorter lead distances. So EPS has moved only between ₹${n1(sa('FY23').eps)} and ₹${n1(sa('FY25').eps)} since FY23. Q1FY27 volumes rose ~9% while revenue was flat and the land licence fee jumped to ₹${LLF.Q1FY27} cr.` },
    { callout: `**What you are paying:** ${n1(X.evSepNow)}x our Sep-28E EBITDA (leases in net debt, cash out) and ${n1(X.sepNow)}x Sep-28E EPS, against medians of ${n1(EVS.med)}x and ${n1(X.OWN.med)}x since Apr-2021. The house rule (own median moved ${pc1(secEv)} with listed logistics peers) gives ${evMULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. **Flags:** (1) the peer set decides the rating: railway PSUs (${pc1(subsets.rail)}), infrastructure assets (${pc1(subsets.infra)}) or logistics + ports (${pc1(subsets.portsLog)}) give ₹${n0(tpEv(ALT.evRail))} / ₹${n0(tpEv(ALT.evInfra))} / ₹${n0(tpEv(ALT.evPortsLog))}, all ${rt(ALT.evPortsLog)}; (2) the target is below all four broker targets (median ₹${n0(medTp)}); (3) the DCF gives only ₹${n0(X.mv('dcf').value)}, because capex absorbs most of the cash the business makes.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['DFC volumes turn into revenue: realisations stop falling while volumes grow toward management\'s +18% FY27 guide', 'Medium', `EXIM revenue per TEU each quarter (₹${n0(QS.eximRealisation)} in Q1FY27, −${n0((1 - QS.eximRealisation / QS.eximRealisationQ1FY26) * 100)}% y/y)`],
      ['Domestic bulk-in-containers (cement, grain) lifts domestic margins from ~3-5%', 'Medium', 'Domestic EBIT per TEU; the cement MoUs (UltraTech, Adani) moving to contracts'],
      ['The land licence fee settles at or below what is provided', 'Low-Medium', `LLF per quarter (₹${LLF.Q4FY26} cr in Q4FY26, ₹${LLF.Q1FY27} cr in Q1FY27); contingent claim ₹${n0(LLF.contingentFY26)} cr`],
      ['Cash returned: special dividend or higher payout from ₹3,500 cr of cash and deposits', 'Low', 'Dividend per share (₹8.6 for FY26, payout ~54%)'],
      ['A strategic sale or dilution with management control passing', 'Low', 'Ministry statements; the 2-3% dilution reported in Jul-2026 would not change control'],
    ], source: 'Q1FY27 call (as reported by MOSL and Kalkine); AR FY26; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Private operators keep taking share at Mundra and Pipavav; realisations keep falling', 'Medium-High', `Each 10bp of Sep-28E EBITDA margin ≈ ₹${n1(perMargin)} a share at ${evMULT.base}x`],
      ['The Railways raise the land licence fee or haulage tariffs (it sets both)', 'Medium', `Each ₹100 cr a year of extra cost ≈ ₹${n0(perLlf)} a share; contingent claim ₹${n0(LLF.contingentFY26)} cr`],
      ['Trade slows: tariffs or shipping disruption cut EXIM container volumes (management cited geopolitical factors in May-2026)', 'Medium', 'EXIM is ~66% of revenue and ~90% of segment profit'],
      ['Capex and leases run ahead of volumes (rakes, terminals, tank containers)', 'Medium', `Lease liabilities ₹${n0(BS.leaseLiabilities)} cr; FY27 capex budget ₹945 cr`],
      ['The de-rating holds: CONCOR trades on last-12-month multiples', 'Medium', `At ${ALT.ev12}x (last 12 months) the stock is worth ~₹${n0(tpEv(ALT.ev12))}; each 1x of EV/EBITDA ≈ ₹${n0(perTurn)} a share`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is a peer-set call, and a flagged one.** Our Sep-28E EBITDA (₹${n0(ebSep.base)} cr) is close to MOSL's FY28E standalone; our ${evMULT.base}x is below MOSL's 16x because listed logistics names have de-rated by a third since 2021. On a railway-PSU or infrastructure-asset set the same rule gives BUY. On today's numbers the stock is a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}; it becomes a BUY at today's price on a multiple above ~${n1(hm)}x.`,
      `**What would change our mind:** two quarters of EXIM revenue per TEU stable or rising while volumes grow double digits (the DFC paying off) would make us more positive; a further fall in realisations alongside a higher land licence fee would cut our numbers and the target.`,
      `**Biggest swing factor:** the multiple. Each 1x of EV/EBITDA is ~₹${n0(perTurn)} a share; each 10bp of margin ~₹${n1(perMargin)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Volumes FY22 → FY26', v: `${n1((f22.eximTeuK + f22.domTeuK) / 1000)} → ${n1((fy.eximTeuK + fy.domTeuK) / 1000)} mn TEU`, d: `Q1FY27 +${n0(((QS.eximTeu + QS.domTeu) / (QS.eximTeuQ1FY26 + QS.domTeuQ1FY26) - 1) * 100)}% y/y` },
      { k: 'EXIM revenue per TEU', v: `₹${n0(fy.eximRealisation)} (FY26)`, d: `₹${n0(sa('FY24').eximRealisation)} in FY24; ₹${n0(QS.eximRealisation)} in Q1FY27` },
      { k: 'EBITDA margin FY22 → FY26', v: `${n1(f22.marginPct)}% → ${n1(fy.marginPct)}%`, d: `Q1FY27 ${n1(Q1.ebitda / Q1.revenue * 100)}%` },
      { k: 'EV ÷ our Sep-28E EBITDA', v: `${n1(X.evSepNow)}x`, d: `own median since 2021: ${n1(EVS.med)}x; last 12 months ${n1(EV12.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'Screener.in; AR FY22-26; MOSL 27-Jul-2026; GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['TEU', 'Twenty-foot equivalent unit: one 20-foot container; a 40-foot container counts as two.'],
      ['EXIM / domestic', 'Containers moving between a port and an inland point for import or export / containers moving between two inland points.'],
      ['ICD / CFS', 'Inland container depot (a dry port with customs clearance) / container freight station (a customs-bonded yard near a port).'],
      ['Realisation (revenue per TEU)', 'Segment revenue divided by TEUs handled (our arithmetic).'],
      ['Rail coefficient', 'The share of a port\'s containers that move to or from it by rail.'],
      ['DFC', 'Dedicated Freight Corridor: freight-only railway lines. The Western DFC links the Mumbai ports (JNPT) to the north; the Eastern DFC runs from Punjab to Bihar.'],
      ['Double-stack', 'Two containers stacked on one wagon, possible on the Western DFC and some routes, roughly doubling a train\'s load.'],
      ['Haulage / rail freight', 'What CONCOR pays the Railways to pull its trains: its largest cost (₹5,011 cr in FY26, about 70% of operating costs before depreciation).'],
      ['Land licence fee (LLF)', 'Rent CONCOR pays the Railways for terminals on railway land: 6% of market value a year since Apr-2020, rising 7% a year; the final amount is disputed.'],
      ['Private container train operators', 'Companies licensed to run container trains on Indian Railways in competition with CONCOR.'],
      ['Navratna / CPSE / DIPAM', 'A status giving larger central public-sector enterprises more financial autonomy / central public-sector enterprise / the finance ministry department that manages the government\'s shareholdings and sets dividend guidelines.'],
      ['Ind AS 116 / lease liability', 'Accounting rule that puts leased assets on the balance sheet; we count the lease liability as debt.'],
      ['EV/EBITDA, P/E', 'Enterprise value (market value plus borrowings including leases, less cash and deposits) ÷ EBITDA; share price ÷ earnings per share.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median multiple over the window, on the valuation date.'],
      ['DCF / cost of equity', 'Discounted cash flow valuation; the cost of equity is the required annual return used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const g = (a, p) => `${a >= p ? '+' : '−'}${Math.abs(Math.round((a / p - 1) * 100))}%`;
const statementNotes = {
  'pat@FY20': 'Includes an exceptional charge (Screener: ₹526 cr after tax), netted into other income here.',
  'otherIncome@FY20': 'Screener nets the FY20 exceptional charge into other income, hence the negative figure.',
  'sales@FY21': 'Covid lockdowns cut volumes in Q1FY21.',
  'pat@FY24': `Includes a ₹${LLF.FY24writeBack} cr write-back of past land licence fee.`,
  'ebitdaMargin@FY26': `${n1(fy.marginPct)}%: realisations fell (EXIM ${g(fy.eximRealisation, sa('FY25').eximRealisation)}, domestic ${g(fy.domRealisation, sa('FY25').domRealisation)} per TEU).`,
  'sales@Q1FY27': `${g(Q1.revenue, Q1.revenueQ1FY26)}: volumes +9% (EXIM +10%, domestic +6%) offset by lower revenue per TEU (EXIM −7%, domestic −9%).`,
  'pat@Q1FY27': `${g(Q1.pat, Q1.patQ1FY26)}: land licence fee ₹${LLF.Q1FY27} cr (standalone) vs ₹${LLF.Q4FY26} cr in Q4FY26.`,
  'sales@FY27E': 'GAM: EXIM volume +10%, revenue per TEU −4.5%; domestic volume +10%, revenue per TEU −5.5%.',
  'sales@FY28E': 'GAM: EXIM volume +10%, revenue per TEU +1%; domestic volume +12%, revenue per TEU flat.',
};

module.exports = { risks, glossary, statementNotes };
