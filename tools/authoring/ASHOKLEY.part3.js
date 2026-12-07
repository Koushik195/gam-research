// Ashok Leyland (ASHOKLEY) report, part 3: business lines (M&HCV, LCV, exports, non-truck), subsidiaries and Hinduja
// Leyland Finance (the SOTP parts), and the moat scorecard.
const X = require('./ASHOKLEY.ctx');
const { C, D, n0, n1, rup, SQ, bld, F, shares, H, HLF_MV, HLF_VAL, HLF_BOOK, HLF_PB, HLF_NDL_SH, NDL_PX, OPT, OHM_PV, SUBS, SUBS_BOOK, SWITCH_BOOK } = X;
const Q = C.q1fy27, qq = k => SQ.find(x => x.q === k), q1a = qq('Q1FY26'), q1b = qq('Q1FY27'), q4 = qq('Q4FY26');
const yoy = (a, p) => X.pc((a / p - 1) * 100);
const S = C.subsidiariesAtCost, R = S.fy26Results;

const segments = {
  id: 'segments', nav: 'Trucks, LCVs, exports, non-truck', kicker: 'Business lines', title: 'Q1FY27: trucks +15%, LCVs +21%, exports −18%; spares, engines and defence kept growing',
  blocks: [
    { exhibit: { type: 'table', title: 'Volumes by line (units)', head: ['Line', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['M&HCV (trucks and buses, incl. exports)', n0(q1a.mhcv), n0(q4.mhcv), n0(q1b.mhcv), yoy(q1b.mhcv, q1a.mhcv)],
      ['LCV (incl. exports)', n0(q1a.lcv), n0(q4.lcv), n0(q1b.lcv), yoy(q1b.lcv, q1a.lcv)],
      { hl: true, cells: ['**Total**', `**${n0(q1a.units)}**`, `**${n0(q4.units)}**`, `**${n0(q1b.units)}**`, `**${yoy(q1b.units, q1a.units)}**`] },
      ['of which domestic M&HCV trucks', '–', '–', n0(Q.mhcvDomTrucks), `+${Q.mhcvDomTrucksGrowth}%`],
      ['of which exports', '3,001*', '5,322', n0(Q.exports), `${Q.exportsGrowth}%`],
    ], source: 'MOSL (14-Aug-2026) volume table; Q1FY27 and Q4FY26 calls. *Q1FY26 exports implied by the −18% YoY.' } },
    { bullets: [
      '**M&HCV trucks:** the profit engine. New HIPPO tractors and TAURUS tippers (highest power and torque), an industry-first air-suspension multi-axle truck in Q1FY27; domestic share ~29% in Q1FY27 (30.2% in FY26).',
      '**Buses:** No. 1 with 34% in FY26; the company skipped loss-making state-transport tenders in Q1FY27 and is growing in school and staff buses (two-thirds of the bus market).',
      '**LCVs:** record 74,322 domestic units in FY26 and 13.2% VAHAN share in Q1FY27; new products beyond the 2-3.5 tonne range are planned.',
      '**Exports:** a record 18,082 in FY26; the GCC plant at Ras Al Khaimah stopped for most of April-May 2026 (labour and parts), and made ~600 units in July, with 700 expected in August and 800 (its peak run-rate) in September (call); SAARC and Africa grew 40-60%.',
      '**Non-truck:** domestic aftermarket +12.7%, power solutions +51%, defence +64% in Q1FY27 (call). These have higher margins and are less cyclical.',
    ] },
    { exhibit: { type: 'table', title: 'Our volume build (domestic incl. defence + exports)', head: ['', 'FY26', ...F.years], rows: [
      ['Domestic', n0(X.AS.build.base.domestic), ...bld.map(r => n0(r.dom))], ['Exports', n0(X.AS.build.base.exports), ...bld.map(r => n0(r.ex))],
      { hl: true, cells: ['**Total (= model volume)**', `**${n0(C.profile.fy26.units)}**`, ...bld.map(r => `**${n0(r.units)}**`)] },
      ['Revenue per vehicle (₹ lakh)', n1(X.A26.revPerUnitLakh), ...F.years.map((y, i) => n1(F.sales[i] * 100 / F.volume[i]))],
    ], source: 'Company; GAM estimates (checked against the model in ASHOKLEY.ctx.js)' } },
  ],
};

const subs = {
  id: 'subsidiaries', nav: 'HLF, Switch & other subsidiaries', kicker: 'Sum of the parts', title: `HLF is worth ~₹${n0(HLF_VAL / shares)} a share on its listed proxy; Switch is carried at cost, its UK debt deducted`,
  blocks: [
    { p: `**Hinduja Leyland Finance (HLF)** lends against new and used commercial vehicles, cars, tractors and SME assets; its subsidiary Hinduja Housing Finance (HHF) lends for affordable homes. AUM grew 24% in FY26 to ~₹59K cr and 20% YoY to ₹${n0(H.q1fy27.aumCr)} cr in Q1FY27; Q1 PAT rose 37% to ₹${H.q1fy27.patCr} cr (HHF ₹${H.q1fy27.hhfPatCr} cr, AUM ₹${n0(H.q1fy27.hhfAumCr)} cr); consolidated net NPA 2.1%. HLF and its subsidiaries had net worth of ₹${n0(H.netWorthGroupFy26Cr)} cr and made ₹${n0(H.profitGroupFy26Cr)} cr in FY26 (a ~8% return on equity: the weak point; management says Tier 1 capital is low against peers). AL owns ${H.alStakePct}% (${n1(H.alShares / 1e7)} cr shares, cost ₹${n0(HLF_BOOK)} cr). HLF is merging into the listed NDL Ventures at 25 NDL shares for every 10 HLF shares: RBI, CCI, BSE, shareholders and creditors have approved; on 30-Sep-2026 only the NCLT sanction was pending.` },
    { exhibit: { type: 'table', title: 'Valuing HLF: the listed proxy against the street', head: ['Approach', 'Basis', '₹ crore (AL\'s share)', '₹ / AL share'], rows: [
      { hl: true, cells: ['**GAM base: listed proxy less 20%**', `${n1(HLF_NDL_SH)} cr NDL shares after the swap × ₹${NDL_PX} (30-Sep close) = ₹${n0(HLF_MV)} cr, less 20% (house rule for listed stakes)`, `**${n0(HLF_VAL)}**`, `**${n1(HLF_VAL / shares)}**`] },
      ['Implied P/B of all of HLF', `₹${n0(X.HLF_TOTAL)} cr ÷ FY26 book ₹${n0(H.netWorthGroupFy26Cr)} cr`, `${n1(HLF_PB)}x`, '–'],
      ['JM Financial (May-2026)', '1.5x FY26 book', '–', '17'],
      ['Arihant / Geojit / BOB Caps / Choice', 'Per-share values in their SOTPs', '–', '16 / 15 / 14 / 13'],
      ['Motilal Oswal', '"~₹10/sh for NBFC"', '–', '10'],
      ['At cost (what the engine\'s treasury holds)', 'Standalone investment at cost', n0(HLF_BOOK), n1(HLF_BOOK / shares)],
    ], source: 'AR FY26 note 1.3 and consolidated note (p.154, p.283); NSE close 30-Sep-2026; broker notes (Aug-Sep 2026); GAM Research' } },
    { callout: `**Caveat on the proxy:** NDL Ventures has only ~3.4 cr shares before the merger and a free float of about a third, so its price is thin. It has, however, held ₹115-133 since February 2026, and the P/B it implies (~${n1(HLF_PB)}x) sits inside the street's 1.5-2x range; the 20% discount covers NCLT and liquidity risk.` },
    { exhibit: { type: 'table', title: 'The other subsidiaries: what AL has put in, and what they earned in FY26', head: ['Subsidiary', 'Cost in AL\'s books (₹ cr)', 'FY26 profit (₹ cr)', 'How we value it'], wide: [3], rows: [
      ['Optare / Switch Mobility (e-buses, e-LCVs)', n0(SWITCH_BOOK), `${n0(R.optareGroupPatCr)} (group; Switch India +₹100 cr)`, `At cost (₹${n1(SWITCH_BOOK / shares)}/share; Choice values it at ₹5); less the ₹${n0(OPT)} cr Switch UK debt AL guarantees and plans to repay (GBP25m in FY27, GBP25m in FY28)`],
      ['OHM Global Mobility (e-bus operator)', n0(SUBS[3][1]), n0(R.ohmPatCr), `At cost, less PV of losses to breakeven (~₹${OHM_PV} cr: one more year at half the FY26 loss; management expects PAT breakeven soon)`],
      ['Hinduja Tech (engineering services, 72.9%)', n0(SUBS[5][1]), n0(R.hindujaTechPatCr), 'At cost; a loss-making year we flag but do not value below cost'],
      ['Albonair, UAE plant, bus bodies, defence associate, others', n0(SUBS[4][1] + SUBS[6][1] + SUBS[7][1]), 'small, mostly profitable', 'At cost'],
      { hl: true, cells: ['**All subsidiaries and associates at cost**', `**${n0(SUBS_BOOK)}**`, '', `**In the engine\'s treasury (₹${n1(SUBS_BOOK / shares)}/share)**`] },
    ], source: 'AR FY26 note 1.3 (p.154), consolidated note (p.283), note 3.9.1 (p.206); Q1FY27 call' } },
  ],
};

const MO = D.moat;
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: narrow. Strong in buses and service reach; no pricing power in trucks',
  blocks: [
    { verdicts: MO.scores.map(([area, s]) => [area, s >= 4 ? 'Strong' : s >= 3 ? 'Moderate' : 'Weak', ({ 'Brand and network': '2,137 touchpoints; 75+ years; strong in South India', 'Bus franchise': '34% share; No. 1 for years; medium buses growing', 'Cost position': 'Break-even down to 1,000-1,500 trucks a month (management); Achieve 2K savings', 'Pricing power': 'Q1FY27 margin −100bp on commodities despite 2-3.5% price rises; Tata sets truck prices', 'Captive finance': 'HLF finances AL buyers; but HLF needs capital and earns ~8% ROE', 'Technology / EV': 'Switch e-buses (~2,100 order book), battery-pack plant, air-suspension trucks' })[area], s >= 4 ? 'Durable' : s >= 3 ? 'Partial' : 'Contested']), head: ['Source of advantage', 'Strength', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Q4FY26 and Q1FY27 calls; AR FY26; GAM Research' },
    { callout: `**Verdict:** ${rup(MO.verdict)}` },
  ],
};

module.exports = { segments, subs, moat };
