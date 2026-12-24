// Mindspace REIT part 5: street view, valuation (P/DPU primary; DCF and NAV cross-checks), risks & honest summary.
const X = require('./MINDSPACE.ctx');
const { D, V, SC, n0, n1, n2, pc1, price, bridge, dpuSep, OWN, OWN_REP, OWN23, PEERS, SELF, sectorMv, k, MULT, rating, SENS, NAV, pNav, dcfM, ST, medTp, nowFwd, buyBelow, sellAbove, byFy } = X;
const { shortDate } = { shortDate: d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y}`; } };
const nm = s => (s === 'BIRET' ? 'Brookfield India REIT' : 'Embassy Office Parks REIT');
const DPU = bridge.map(b => b.dpu), y28 = DPU[1] / price * 100, CON = D.street.consensus;
const tps = ST.map(s => s.tp), raw = OWN.med * k, ownFor = [OWN.med, OWN_REP.med, OWN.med, OWN.med, OWN.med, OWN23.med];
const flips = SENS.slice(1).filter(r => r.rating !== rating).length;

const street = {
  id: 'street', nav: 'Street view', kicker: 'What the street thinks', title: `The street is mildly positive: median target of the four named brokers ₹${n0(medTp)} (₹${n0(Math.min(...tps))}-${n0(Math.max(...tps))}); S&P consensus ₹${n0(CON.median)} median`,
  blocks: [
    { p: `${D.street.note} The S&P Global consensus has ${CON.analysts} analysts with an average target of ₹${n2(CON.avg)} (median ₹${n0(CON.median)}, range ₹${n0(CON.low)}-${n0(CON.high)}) and FY27E DPS of ₹${n2(CON.dpuFY27)}. Left out: ${D.street.excluded.join('; ')}.` },
    { exhibit: { type: 'table', title: 'How the street values Mindspace REIT (notes standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, shortDate(s.date), s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-Sep-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**Price/DPU**', `**${n1(MULT.base)}x**`, '**Sep-28E DPU**', 'Own forward P/DPU median × office-REIT move'] },
    ], source: 'BOB Capital Markets (7-Aug-2026); Nuvama and JM Financial (1-Dec-2025, via Business Standard broker-tips PDFs); Jefferies via S&P Global / StockAnalysis (note not read)' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Critique', 'Our answer'], wide: [1], rows: D.critiques, source: 'GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Target {{dcf.tp|inr}}: ${n1(MULT.base)}x Sep-28E DPU of ₹${n2(dpuSep)}, a ${n2(100 / MULT.base)}% distribution yield`,
  blocks: [
    { h: 'Method: what a REIT pays out, at a multiple derived the house way' },
    { p: `Our engine has no REIT layout, so we use it with a custom method and say so. The target is **Sep-28E distributions per unit (½ FY28E + ½ FY29E = ₹${n2(dpuSep)}) times a price-to-DPU multiple** (the inverse of the distribution yield), entered in the model as a one-line sum of the parts on a memo "distributions" line, so the Excel model links it to the forecast. Distributions are built from EBITDA less cash tax, interest and minorities plus working-capital items, calibrated on FY26 and Q1FY27. The multiple follows the house P/E rule translated to distributions: (1) the median of Mindspace's own **one-year-forward P/DPU** (price ÷ next full fiscal year's DPU) from 1-Apr-2021 to 30-Sep-2026, on every weekly close, actual DPU to FY26 (FY25 before the ₹0.77 one-off) and our estimates for FY27-28E; (2) times the move of the other listed office REITs (Embassy and Brookfield India) against their own five-year trailing P/DPU medians; (3) rounded to the nearest half-turn. No DPU year was below half the best of the previous three, so no trough year is left out.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple', head: ['Step', 'Evidence', 'Result'], wide: [1], rows: [
      ['Own forward P/DPU, Apr-2021 to Sep-2026', `${OWN.n} weekly points; range ${n1(OWN.min)}x-${n1(OWN.max)}x; by forward year ${byFy.map(r => `${r.fy} ${n1(r.med)}x`).join(', ')}`, `Median **${n2(OWN.med)}x** (yield ${n2(100 / OWN.med)}%)`],
      ...PEERS.map(p => [`${nm(p.sym)}: trailing P/DPU at 30-Sep-2026 vs five-year median`, `${n2(p.now)}x vs ${n2(p.med)}x (yield ${n2(p.yNow)}% vs ${n2(p.yMed)}%)`, pc1(p.move)]),
      ['Office-REIT move (median of the two)', 'Knowledge Realty (Aug-2025) and Bagmane (May-2026) lack a five-year history; Nexus Select owns malls', `**${pc1(sectorMv)}**`],
      ['Own median × move', `${n2(OWN.med)} × ${n2(k)}`, `${n2(raw)}x → **${n1(MULT.base)}x** (nearest half-turn)`],
      ['Bull / bear', `75th / 25th percentile of own history (${n2(OWN.p75)}x / ${n2(OWN.p25)}x) × the same move`, `${n1(MULT.bull)}x / ${n1(MULT.bear)}x`],
      ['Memo: Mindspace\'s own trailing P/DPU now vs five-year median', `${n2(SELF.now)}x vs ${n2(SELF.med)}x`, `${pc1(SELF.move)}: Mindspace has already re-rated more than its peers`],
      ['Memo: today\'s forward P/DPU (FY28E)', `₹${n2(price)} ÷ ₹${n2(DPU[1])}`, `${n2(nowFwd)}x (yield ${n2(y28)}%)`],
    ], source: 'Screener.in weekly prices (to 30-Sep-2026); distribution histories in data/raw/MINDSPACE/research/reit-dpu.json; GAM Research (MINDSPACE.ctx.js)' } },
    { callout: `**Thin set, flagged.** The REIT move rests on two names; the thin-peer rule asks for three. No other office REIT has five years of trading, and property developers do not trade on yield. We keep the move in the base and show each name alone and no move below: the multiple moves between ${n1(Math.min(...SENS.slice(0, 6).map(r => r.m)))}x and ${n1(Math.max(...SENS.slice(0, 6).map(r => r.m)))}x and the rating stays ${rating} in every row.` },
    { h: 'Target and cross-checks' },
    { exhibit: { type: 'table', title: 'Target price and cross-checks (₹ per unit)', head: ['Method', 'Role', 'Basis', 'Multiple / rate', 'Value', 'vs target', 'Bull', 'Bear'], rows: [
      ['**Price / DPU**', '**Target**', `Sep-28E DPU ₹${n2(dpuSep)}`, `${n1(MULT.base)}x (bull ${n1(MULT.bull)}x, bear ${n1(MULT.bear)}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['DCF, free cash flow to the firm', 'Cross-check', 'FY27E-FY36E, terminal growth 4.5%', 'WACC {{dcf.wacc|n1}}%', '{{dcf.blend.methods.1.value|num}}', `${dcfM.vsTarget >= 0 ? '+' : '−'}${Math.abs(dcfM.vsTarget).toFixed(0)}%`, '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['NAV (valuer, Mar-2026)', 'Cross-check', 'GAV ₹51,890 cr less debt and net liabilities', '1.0x', n1(NAV), `${NAV >= V.tp ? '+' : '−'}${Math.abs(Math.round((NAV / V.tp - 1) * 100))}%`, '–', '–'],
      ['Street median (four named brokers)', 'Reference', 'Mixed methods', '–', n0(medTp), `+${Math.round((medTp / V.tp - 1) * 100)}%`, '–', '–'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research; Q4FY26 presentation p6 (NAV)' } },
    { p: `The cross-checks agree. The DCF at a {{dcf.wacc|n1}}% WACC (cost of equity 11.3%, debt 5.6% after tax, 32% debt) gives ₹${n0(dcfM.value)}; the valuer's NAV is ₹${n1(NAV)} and the units trade at ${n2(pNav)}x it. The street median of ₹${n0(medTp)} is ${n0((medTp / V.tp - 1) * 100)}% above us: BOB applies 17.9x to its DPU, above the 75th percentile of Mindspace's own history (${n2(OWN.p75)}x).` },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple derivation', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'Upside', 'Rating'], rows: SENS.map((r, i) => [i === 0 ? `**${r.name}**` : r.name, ownFor[i] ? `${n2(ownFor[i])}x` : '–', r.mv == null ? '–' : pc1(r.mv), `${n1(r.m)}x`, n0(r.tp), pc1(r.up), r.rating]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Target price for each multiple and Sep-28E DPU (₹ per unit)', head: ['Sep-28E DPU →', ...[-2, -1, 0, 1, 2].map(d => `₹${n1(dpuSep + d)}`)], rows: [14.5, 15, 15.5, 16, 16.5, 17, 17.5].map(m => [`${n1(m)}x (yield ${n2(100 / m)}%)`, ...[-2, -1, 0, 1, 2].map(d => n0(Math.round((dpuSep + d) * m / 5) * 5))]), source: 'GAM Research' } },
    { bullets: [
      'Rating rule (house): BUY if the target is 15% or more above the price, HOLD from 5% below to 15% above, SELL below that.',
      `At our {{dcf.tp|inr}} target the units are a BUY below ₹${n0(buyBelow)} and a SELL above ₹${n0(sellAbove)}.`,
      `Bull {{scen.bull.tp|inr}}: ${SC.bull.narrative || ''}`,
      `Bear {{scen.bear.tp|inr}}: ${SC.bear.narrative || ''}`,
    ] },
    { callout: `**The honest summary of the valuation:** Mindspace is a good REIT priced as one. At ${n1(nowFwd)}x FY28E DPU it trades above its own median of ${n1(OWN.med)}x, and above where its peers' re-rating would put it. Our target sits at the price: the return is the ${n1(y28)}% forward yield plus DPU growth, with no re-rating. ${flips ? `${flips} sensitivity rows give a different rating.` : 'Every sensitivity row gives HOLD.'}` },
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & summary', kicker: 'Risks & honest summary', title: 'What you buy, what you pay, and what would change our mind',
  blocks: [
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'DPU growth FY26-FY29E', v: '11% a year', d: `₹24.09 to ₹${n2(DPU[2])}` },
      { k: 'Forward yield (FY28E)', v: `${n1(y28)}%`, d: `median ${n1(100 / OWN.med)}% since 2021` },
      { k: 'Rent below market', v: '19.6%', d: 'Hyderabad 39.7%' },
      { k: 'Loan to value', v: '29.7%', d: 'average cost 7.42%' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'Company; GAM Research' } },
    { exhibit: { type: 'table', title: 'Risks', head: ['Risk', 'What would happen', 'Likelihood'], wide: [1], rows: [
      ['Chennai lease-up slips', '1.45 msf of vacancy in the two new parks stays empty into FY28; our FY28E DPU falls by about ₹1-1.5 (our arithmetic: 1.45 msf at about ₹70 psf a month)', 'Medium'],
      ['Interest rates rise', '58% of debt matures in FY27-FY29, ₹2,825 cr of it commercial paper; each 50 bp on all debt costs about ₹1.3 of DPU', 'Medium'],
      ['Technology demand', 'Technology firms are 36% of rent; GCCs could slow hiring if AI changes how they staff', 'Low-medium'],
      ['Sponsor acquisitions', 'A purchase at a yield below the cost of capital, or paid with units issued cheaply, dilutes DPU', 'Medium'],
      ['Sponsor pledge', 'A forced sale of pledged sponsor units would weigh on the price (level at Jun-2026 not known)', 'Low'],
      ['Tax', 'A change in the tax treatment of repayment of SPV loans (46% of FY26 DPU) would cut post-tax yields', 'Low-medium'],
      ['Upside risk', 'Faster re-pricing in Hyderabad and the full 35% to 28.6% tax saving would lift DPU above our numbers', 'Medium'],
    ], source: 'GAM Research' } },
    { h: 'Honest summary' },
    { bullets: [
      '**What you buy:** a share of rent from large business parks in Hyderabad and Mumbai let to multinationals, with rent about a fifth below market and two newly bought Chennai parks to fill.',
      `**What you pay:** ₹${n2(price)}, a ${n1(y28)}% FY28E yield and ${n2(pNav)}x Mar-2026 NAV: above the units' own median multiple and on a lower yield than Embassy or Brookfield.`,
      `**Rating:** ${rating}, target {{dcf.tp|inr}} (${n1(MULT.base)}x Sep-28E DPU of ₹${n2(dpuSep)}).`,
      `**What would change our mind:** a fall in the units below about ₹${n0(buyBelow)} (BUY); evidence that Chennai is let faster or that the tax saving adds more than we assume; or, on the downside, a DPU-dilutive acquisition or a step-up in funding costs.`,
    ] },
    { callout: '**How we would act:** hold for the yield and growth; add on weakness towards a 6.5% forward yield. This is a steady compounding instrument at a full price, not a re-rating idea.' },
  ],
};

module.exports = { street, valuation, risks };
