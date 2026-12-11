// Godawari Power & Ispat report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./GPIL.ctx');
const { C, D, n0, n1, A26, A25, F, segSep, price } = X;
const B = C.business, PR = B.production, SL = B.sales, RZ = B.realisation;
const kt = v => n0(v / 1000);
const PRODS = [['pellet', 'Iron-ore pellets'], ['sponge', 'Sponge iron'], ['billet', 'Steel billets'], ['msRounds', 'MS rounds'], ['hbWire', 'HB wire'], ['ferro', 'Ferro alloys'], ['galv', 'Galvanised fabricated products'], ['rolledStruct', 'Rolled structurals']];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'One integrated chain from two captive mines to wire and towers; pellets are a third of revenue and most of the swing',
  blocks: [
    { p: `Godawari Power & Ispat (GPIL) is the flagship of the Raipur-based Hira group, run by founder B.L. Agrawal and his family. It reports one segment, Iron & Steel. It mines iron ore at **Ari Dongri** (6 MTPA consent since Feb-2026) and **Boria Tibu** (0.7 MTPA), beneficiates it, and turns it into **pellets** (4.7 MTPA, the largest and most profitable product; FY26 revenue ~₹${n0(A26.pelletRev)} cr), **sponge iron** (0.65 MTPA, mostly used in-house), **billets** (0.525 MTPA), **MS rounds, structurals and HB wire**, and **galvanised fabricated products** (transmission towers). Ferro alloys (91,500 TPA) are made at GPIL and its two subsidiaries, Hira Ferro Alloys and Alok Ferro Alloys. Power comes from 190 MW of solar, 49 MW of waste-heat recovery and captive thermal units. FY26: revenue ₹${n0(A26.consRev)} cr, EBITDA ₹${n0(A26.ebitdaScreener)} cr (Screener basis).` },
    { exhibit: { type: 'table', title: 'What it sells: FY26 volumes, prices and revenue (our arithmetic)', head: ['Product', 'Sold FY25 (kt)', 'Sold FY26 (kt)', 'Price FY26 (₹/t)', 'Price Q1FY27 (₹/t)', 'Revenue FY26 (₹ cr)'], rows: [
      ...PRODS.map(([k, name]) => [name, kt(SL.FY25[k]), kt(SL.FY26[k]), n0(RZ.FY26[k]), n0(RZ.Q1FY27[k]), n0(A26[k + 'Rev'])]),
      ['Other (power, fines, by-products, scrap)', '', '', '', '', n0(A26.otherRev)],
      { hl: true, cells: ['**Total revenue**', '', '', '', '', `**${n0(A26.consRev)}**`] },
    ], source: 'Q1FY27 presentation p.11-12 (sales volumes and ex-plant realisations); revenue = volume × realisation (GAM); total from Screener' } },
    { pair: [
      { type: 'column', title: 'Production FY26: 2.75 MnT of ore mined, 2.86 MnT of pellets made', unit: 'Thousand tonnes produced, FY26', x: ['Ore mined', 'Pellets', 'Sponge iron', 'Billets', 'MS rounds', 'HB wire', 'Ferro alloys'], series: [{ name: 'kt', values: [PR.FY26.ironOre, PR.FY26.pellet, PR.FY26.sponge, PR.FY26.billet, PR.FY26.msRounds, PR.FY26.hbWire, PR.FY26.ferro].map(v => Math.round(v / 1000)), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.10' },
      { type: 'column', title: 'FY26 revenue by product: pellets 34%, steel products 37%, alloys and galvanised 26%', unit: '₹ crore, FY26 (volume × realisation)', x: PRODS.map(([, n]) => n.replace('Galvanised fabricated products', 'Galvanised').replace('Iron-ore pellets', 'Pellets')), series: [{ name: '₹ cr', values: PRODS.map(([k]) => Math.round(A26[k + 'Rev'])), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.11-12; GAM' },
    ] },
    { callout: `**So what:** most of the money is made at the first two steps, mining and pelletising, because own ore costs about half of market ore. Everything downstream (sponge, billets, wire, towers) is a small, integrated long-steel business that takes market prices. Our Sep-28E EBITDA is ₹${n0(segSep.core)} cr from this core and ₹${n0(segSep.bess + segSep.crm)} cr from the two new businesses.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From an indebted sponge-iron maker to a debt-free miner; now a third reinvention',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1999-2006', 'Incorporated in Raipur (Hira group); listed in 2006', 'Sponge iron, billets and captive power first; mines and pellets later'],
      ['FY15-FY20', 'Debt of ₹1,700-2,100 cr from earlier expansion; losses in FY16-FY17', 'Interest ₹210-260 cr a year; EPS negative in FY16-17'],
      ['FY21-FY22', 'Commodity boom; debt repaid', 'EBITDA ₹1,868 cr in FY22 (35% margin); borrowings ₹1,697 cr (Mar-20) → ₹428 cr (Mar-22)'],
      ['27-Oct-2021', 'Each ₹10 share split into two ₹5 shares, plus a 1:1 bonus', '14.1 cr shares of ₹5 (70.5 cr in today\'s ₹1 terms); all prices and EPS here are adjusted'],
      ['Apr-2023', 'Buyback: 50 lakh shares (₹5) at ₹500 (₹100 today), ₹250 cr + tax', 'Shares 70.5 cr → 68.0 cr (₹1 equivalent)'],
      ['Jul-2024', 'Buyback: 21.5 lakh shares (₹5) at ₹1,400 (₹280 today), ₹301 cr + tax', 'Shares → 66.9 cr'],
      ['4-Oct-2024', 'Each ₹5 share split into five ₹1 shares', 'No economic change'],
      ['Dec-2024', '49% of Jammu Pigments for ~₹255 cr (plan: 51%)', 'An associate; ~₹25 cr sold back to its promoters in Q1FY27'],
      ['Nov-2025', '2.04 cr warrants at ₹245 to promoter-group and other investors', '13.7 lakh converted by Mar-26; 1.9 cr outstanding (2.8% dilution, ~₹350 cr to come)'],
      ['Dec-2025 / Feb-2026', 'New 2 MTPA pellet line at rated capacity; Ari Dongri consent 2.35 → 6 MTPA', 'Q4FY26 EBITDA ₹439 cr (27% margin), a record quarter outside FY22'],
      ['FY26-Q1FY27', 'Exit from Ardent Steel (37.85%); Godawari Energy merged in', '₹91 cr dividend and ₹73 cr standalone gain; consolidated exceptional −₹18 cr'],
      ['Aug-2026', 'Steel plant (1 MTPA, ₹7,000 cr) in abeyance; CRM moved to Maharashtra; BESS on track', 'Our numbers exclude the steel plant'],
    ], source: 'AR FY25 and FY26; Screener; Q4FY26 call (20-May-2026); Q1FY27 presentation (8-Aug-2026) and call (10-Aug-2026); JPL call (19-Dec-2024); exchange record dates' } },
    { callout: `**Pattern:** GPIL spent FY15-FY22 repairing a balance sheet and securing ore, which created most of the value (the share went from ₹38 in Apr-2021 to ₹${n1(price)}, split- and bonus-adjusted). Since 2023 it has returned cash and then started three new ideas at once (BESS, CRM, a steel plant), of which one has already been shelved.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Pellets: growing output, 65% utilisation and prices set by steel sentiment; ore owners win, ore buyers struggle',
  blocks: [
    { p: `${D.industry.ore} ${D.industry.pellet}` },
    { exhibit: { type: 'table', title: 'What drives GPIL\'s prices and costs (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for GPIL'], wide: [1], rows: [
      ['Pellet price', 'Rs8,700/t in early July ("COVID low"); ~Rs10,000-10,200/t in August; GPIL Q1 ₹10,340/t', 'The biggest single swing: ₹100/t ≈ ₹40 cr of EBITDA a year'],
      ['Market iron ore', 'NMDC fines ~₹4,700/t; seaborne US$95-105/t; Simandou ramping', 'GPIL bought 25-30% of its ore in Q1-Q3FY27; from FY28 none'],
      ['Imported coal', '~₹10,500/t (Q4FY26) → ~₹13,000/t (Q1FY27) after the West Asia conflict', 'Higher DRI and pellet costs in Q1-Q2FY27'],
      ['Natural gas for pellet firing', '+40-45% under new PNGRB guidelines; supplier GAIL', 'Made the new 2 MTPA line unviable on bought ore in July-August'],
      ['Steel demand', 'Crude steel +3% YoY in Q1FY27; long-product prices −10% in May, +10% in late July', 'Sets sponge, billet and wire prices; and pellets indirectly'],
      ['Battery storage tenders', 'Containers ₹70 lakh/MWh (late 2025) → ₹85 lakh (May-2026); 20% domestic content', 'Demand for BESS; many new entrants'],
    ], source: 'Q1FY27 presentation p.34-35; Q4FY26 call (20-May-2026); Q1FY27 call (10-Aug-2026)' } },
    { p: `${D.industry.steel} ${D.industry.bess} ${D.competition}` },
    { callout: '**So what:** pellets are a mid-cycle commodity with too much capacity (65% utilisation). The winners are those with their own ore, which GPIL has. That protects its margin against ore buyers; it does not protect it against a fall in pellet and steel prices.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s steel and energy-storage tailwinds reach GPIL\'s shareholders? Steel only through volume; storage not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches GPIL', 'Verdict'], wide: [1], rows: [
      ['Steel demand growth (7-8% a year)', `Pellet sales ${kt(SL.FY25.pellet)} kt (FY25) → ${kt(SL.FY26.pellet)} kt (FY26); revenue flat at ₹${n0(A25.consRev)} → ₹${n0(A26.consRev)} cr`, 'Volume yes, price no'],
      ['Shift to captive, high-grade ore', 'Ari Dongri 6 MTPA consent (Feb-2026); beneficiation at the mine (Q3FY27); target 100% captive in FY28', 'Reaches it from FY28, if approvals hold'],
      ['DR-grade pellets and exports', 'Two export vessels in June-July 2026 at ~domestic prices; DR-grade for the Middle East only once fully captive', 'Option, FY28 at the earliest'],
      ['Grid-scale battery storage', '20 GWh BESS plant (₹1,425-1,625 cr), first container Q1FY28; quoting since August-2026, no orders', 'Not yet; margins planned at 7-8%'],
      ['Value-added flat steel (autos in Maharashtra)', '0.7 MTPA CRM complex, Dec-2027, ₹1,100 cr', 'FY29 onwards; bought-in coil'],
      ['Green steel / CBAM', 'WSA 2.49 tCO2/t; solar 190 → 290 MW', 'Cost and compliance, not price'],
    ], source: 'Q1FY27 presentation and call; Q4FY26 call; GAM' } },
    { callout: `**Verdict:** the steel tailwind shows up as tonnes, not margins. The real lever in FY28 is internal: using its own ore for all its pellets. Our forecast is ₹${n0(F.ebitda[1])}-${n0(F.ebitda[2])} cr of EBITDA in FY28-29E against ₹${n0(A26.ebitdaScreener)} cr in FY26; about ₹${n0(F.seg.core.adjEbitda[1] - A26.ebitdaScreener)} cr of the FY28E increase is the core and ₹${n0(F.seg.bess.adjEbitda[1] + F.seg.crm.adjEbitda[1])} cr is the new businesses.` },
  ],
};

module.exports = { business, history, industry, tailwind };
