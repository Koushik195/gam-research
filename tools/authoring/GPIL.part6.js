// Godawari Power & Ispat report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./GPIL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, L2, L2MULT, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, shares, nc27, atMult, segSep } = X;
const perCr = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good mine-to-pellet business at a fair price, with two unproven businesses attached; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** two captive iron-ore mines with decades of reserves, a 4.7 MTPA pellet plant that should run on its own ore from FY28, a small integrated long-steel and ferro-alloy business, ~₹1,100 cr of net cash at Mar-26 that FY27 capex will use up, and two new businesses (battery storage, cold-rolled steel) that start in FY28 without customers yet. EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers, against an own forward median of ${n1(OWN.med)}x since 2021 (${n1(L2.med)}x in the last two years). Our ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr) less ₹${n0(-nc27)} cr of net debt gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The broker median (₹${n0(medTp)}) needs management's BESS volumes and FY27 margins we do not see after Q1.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', `A ~${Math.round((1 - buyBelow / price) * 100)}% fall; above ~₹${n0(sellAbove)} it would be a SELL`],
      ['BESS orders at management\'s volumes and 8%+ margins', 'Medium', `Management's 6 / 13 GWh at 7.5% adds ~₹${n0((6 * 800 * 0.075 + 13 * 800 * 0.075) / 2 - segSep.bess)} cr to Sep-28E EBITDA (₹${perCr((6 * 800 * 0.075 + 13 * 800 * 0.075) / 2 - segSep.bess)} a share)`],
      ['Ari Dongri at 6 MTPA and mining cost below ₹2,700/t by Q4FY27', 'Medium', `Each ₹100/t of ore cost ≈ ₹45-50 cr of EBITDA (₹${perCr(47.5)} a share)`],
      ['Pellets sustained above ₹10,000/t; DR-grade exports', 'Low-Medium', `₹100/t ≈ ₹40 cr of EBITDA (₹${perCr(40)} a share)`],
      ['A clear plan for cash once BESS and CRM are built (buyback, dividend)', 'Medium', 'Management: "we will come back" after the projects (Q1 call)'],
    ], source: 'GAM Research; management sensitivities from the Q1FY27 call' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Pellet prices back to ₹8,700-9,000/t as steel softens and Simandou ore arrives', 'Medium', 'Our bear case: {{scen.bear.tp|inr}}'],
      ['Dumping-land and tree-cutting approvals slip again; ore bought for longer', 'Medium', 'Q1FY27 showed the cost: margin 27% → 19% in one quarter'],
      ['BESS: no orders, falling container prices, warranty claims', 'Medium', `Our BESS line is ₹${n0(segSep.bess)} cr of Sep-28E EBITDA (₹${perCr(segSep.bess)} a share) plus its working capital`],
      ['Gas prices stay high; the new pellet line runs part-time', 'Medium', '~0.4 MnT of pellets a quarter at risk'],
      ['Capital allocation: the steel plant revived at ₹7,000 cr, more acquisitions like Jammu Pigments', 'Low-Medium', 'Net debt and returns; not in our numbers'],
      ['De-rating to the 2022-23 multiples (2-4x)', 'Medium', `Our bear multiple (${MULT.bear}x) comes from those years`],
    ], source: 'GAM Research; AR FY26; Q1FY27 call' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a call on earnings, not on the multiple.** Our ${MULT.base}x is close to the street's 7-8x. The gap to the ₹350 target is EBITDA (our Sep-28E ₹${n0(ebSep)} cr vs MNCL's ~₹2,550 cr) and share count. If BESS proves itself with orders, our numbers rise; we would rather see the orders first.`,
      '**What would change our mind:** two quarters of fully captive ore at 25%+ core margins, BESS orders with stated prices, and a capital-allocation plan for the cash that does not involve new unrelated businesses.',
      `**Watch the share count:** treasury and subsidiary-held shares (5.6 cr) and 1.9 cr warrants at ₹245 move per-share value by 5-10% depending on the convention (₹${n0(atMult(MULT.base, ebSep, nc27, X.ECON_SH))} on 61.5 cr shares).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Captive vs market ore', v: '~₹3,000 vs ~₹5,500/t', d: 'the core moat' },
      { k: 'Sep-28E EBITDA', v: `₹${n0(ebSep)} cr`, d: `core ₹${n0(segSep.core)} cr; BESS + CRM ₹${n0(segSep.bess + segSep.crm)} cr` },
      { k: 'Q1FY27 EBITDA margin', v: '19.1%', d: '27.3% in Q4FY26' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Captive mine', 'A mine whose ore is used in the owner\'s own plants; sales outside carry extra royalty.'],
      ['Beneficiation', 'Crushing and washing low-grade ore to raise its iron content (to ~65% Fe here).'],
      ['Pellets', 'Iron-ore fines rolled into balls and fired, fed to sponge-iron kilns and blast furnaces. DR-grade pellets are the higher-grade kind for direct reduction.'],
      ['Sponge iron (DRI)', 'Iron made by reducing pellets or lump ore with coal or gas, melted into billets.'],
      ['Billets / MS rounds / HB wire', 'Semi-finished steel / rolled round bars / hard-bright wire drawn from wire rod.'],
      ['Ferro alloys', 'Iron alloyed with manganese or silicon, added to steel in the furnace.'],
      ['WHRB', 'Waste-heat recovery boiler: power made from hot gases of the kilns.'],
      ['BESS', 'Battery energy storage system: lithium-ion cells packed into containers with power-conversion and control systems, sold to grid-storage projects. GWh/MWh measure stored energy.'],
      ['CRM complex', 'Cold-rolling mill with pickling, coating (galvalume, zinc-aluminium-magnesium, galvanising) and colour-coating lines, making thin sheet from hot-rolled coil.'],
      ['Overburden', 'Rock and soil removed to reach ore; it needs dumping land next to the mine.'],
      ['EBITDA, Screener basis', 'Revenue less operating costs, before other income, depreciation, interest and tax.'],
      ['EV/EBITDA', 'Market value plus debt, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Treasury shares', 'A company\'s own shares held by itself, its trust or its subsidiaries; they carry no economic claim for outside holders.'],
      ['Warrants', 'Rights to buy new shares at a set price (₹245 here) within 18 months; 25% is paid upfront.'],
      ['DCF', 'Discounted cash flow valuation; discount rate 13.1% here (the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY16': 'Steel downturn and heavy interest: loss of ₹100 cr.',
  'pat@FY17': 'Second loss year.',
  'ebitda@FY18': 'Recovery: pellets and steel prices rise; EBITDA doubles.',
  'ebitda@FY21': 'Margins 29% as prices recover; debt repayment begins.',
  'sales@FY22': '+37%: record steel and pellet prices.',
  'ebitda@FY22': 'Peak: ₹1,868 cr, 35% margin.',
  'pat@FY22': 'EPS ₹20.8 (adjusted), the high-water mark.',
  'ebitda@FY23': 'Prices fall; margin 20%.',
  'ebitda@FY24': 'Margin back to 24% as costs eased.',
  'pat@FY25': 'Buyback (Jul-2024) reduces shares to 66.9 cr.',
  'ebitda@FY26': 'New 2 MTPA pellet line from Q4; mine consent to 6 MTPA in Feb-2026.',
  'capex@FY26': 'Pellet plant, solar, first BESS and CRM spend.',
  'ebitda@Q2FY25': 'Pellet and steel prices fall.',
  'ebitda@Q3FY26': 'Weak prices; pellet inventory built (sold in Q4).',
  'ebitda@Q4FY26': 'Record outside FY22: new pellet line, more own ore, ₹20 cr inventory gain.',
  'ebitda@Q1FY27': 'Ore bought in the market and coal at ~₹13,000/t: margin 19%.',
  'ebitda@FY27E': 'GAM: weak Q2 (one pellet line shut), recovery from Q4.',
  'sales@FY28E': 'GAM: BESS ₹3,000 cr and CRM ₹200 cr start.',
  'ebitda@FY28E': 'GAM: core at 24% with fully captive ore; BESS ₹210 cr.',
  'capex@FY27E': 'GAM: BESS ₹925 cr, CRM ₹500 cr and others still to spend after Q1.',
  'sales@FY29E': 'GAM: BESS ₹7,000 cr, CRM ₹2,040 cr.',
};

module.exports = { risks, glossary, statementNotes };
