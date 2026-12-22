// Schaeffler India report, part 3: the four divisions (AT and the EV question, VLS and BIS, intercompany exports) and the moat.
const X = require('./SCHAEFFLER.ctx');
const { C, D, SA, SQ, n0, n1, CY, H1, BL } = X;
const S = fy => SA.find(a => a.fy === fy), Q = q => SQ.find(x => x.q === q);
const SAL = SA.filter(a => a.fy !== 'CY22'), XL = SAL.map(a => a.fy + (a.fy === 'CY23' ? '*' : ''));
const QL6 = SQ.map(q => q.q + (q.derived ? '*' : ''));
const yoy = (k, a, z) => `${(z[k] / a[k] - 1) >= 0 ? '+' : ''}${n1((z[k] / a[k] - 1) * 100)}%`;
const H1G = H1.h1Growth, Q2 = H1.q2;

const autoCh = {
  id: 'auto', nav: 'Automotive & the EV question', kicker: 'Automotive Technologies', title: `AT grew ${Math.round(H1G.at)}% in H1 CY26: market share in clutches and tractors, plus the first e-axles`,
  blocks: [
    { p: `Automotive Technologies (AT) is the largest and fastest-growing division: ₹${n0(CY.divisions.at)} cr in CY25 (+${n1((S('CY25').at / S('CY24').at - 1) * 100)}%), ${Math.round(Q2.at / Q2.revenueSA * 100)}% of standalone revenue in Q2CY26. Growth in Q1 (+${H1.q1.atYoY}%) and Q2 (+${Q2.atYoY}%) CY26 ran well ahead of vehicle production. On the Q2CY26 call management said conventional (engine-related) parts grew about 20% on new platforms and share gains, with the rest from E-mobility, even as passenger-vehicle output fell 8% quarter on quarter. The products are clutch systems and dual-mass flywheels for cars and trucks, double clutches for tractors, wheel bearings and chassis parts, and since 2025 e-axles made at Talegaon.` },
    { p: `**The EV question.** A battery-electric car has no clutch, flywheel or valve-train, so about half of today's AT product list disappears in an EV. Against that, Schaeffler sells e-axles (motor, power electronics and gearbox in one unit), rotor-position sensors and more bearings per drive. India is still early: the annual report puts EV penetration in the low-to-mid single digits (indicative, FY2025), and electric two-wheelers (where Schaeffler sells needle bearings, not clutches) crossed 1.2 million units in 2025, ~58% of India's EV market (AR 2025). The group's Vitesco business, which makes inverters and motor controls, stays outside the listed company in India. Our view: EV adoption is slow enough in cars, tractors and trucks that the conventional business keeps growing through CY28E, but E-mobility revenue is not disclosed, so investors cannot track the replacement.` },
    { pair: [
      { type: 'column', title: 'AT revenue by year (₹ crore, standalone)', unit: '₹ crore; CY26E-CY28E = GAM', x: [...XL, 'CY26E', 'CY27E', 'CY28E'], series: [{ name: 'AT', values: [...SAL.map(a => a.at), BL.CY26E.at, BL.CY27E.at, BL.CY28E.at], fmt: 'num' }], labels: 'all', source: 'AR 2024 and AR 2025 (divisions; *CY23 before the CY24 re-cut); GAM estimates' },
      { type: 'column', title: 'AT by quarter: +31% and +33% in Q1-Q2 CY26', unit: 'AT revenue (₹ crore)', x: QL6, series: [{ name: 'AT', values: SQ.map(q => q.at), fmt: 'num' }], labels: 'all', source: 'Investor presentations; *derived from annual and half-year totals' },
    ] },
    { callout: `**We forecast** AT at ₹${n0(BL.CY26E.at)} cr in CY26E (H1 actual plus H2 CY25 × 1.20), then +15% and +13%. The risk is concentration on a few car and tractor makers and on platform cycles; the upside is that e-axle and EV programmes ramp faster than we assume.` },
  ],
};

const vlsBis = {
  id: 'vlsbis', nav: 'Aftermarket & industrial', kicker: 'VLS and BIS', title: 'Aftermarket capacity-limited; industrial bearings stuck at mid-single-digit growth',
  blocks: [
    { p: `**Vehicle Lifetime Solutions (aftermarket)** sold ₹${n0(CY.divisions.vls)} cr in CY25 (+${n1((S('CY25').vls / S('CY24').vls - 1) * 100)}%) through distributors, workshops and the Koovers platform; industry research cited in the annual report sees long-term aftermarket growth in the mid-to-high single digits. Q1CY26 grew ${H1.q1.vlsYoY}% and Q2 ${Q2.vlsYoY}%; management says Hosur capacity limits supply and more is being added (Q2CY26 call). Aftermarket parts usually earn better margins than OEM supplies, and an ageing vehicle parc supports demand. Koovers made ₹${Q2.krsvRevenue} cr of revenue in Q2CY26 at a ${Q2.krsvEbitdaMargin}% EBITDA margin; breakeven is targeted for 2029.` },
    { p: `**Bearings & Industrial Solutions** is the largest division by revenue (₹${n0(CY.divisions.bis)} cr, +${n1((S('CY25').bis / S('CY24').bis - 1) * 100)}% in CY25) but the slowest: +${H1.q1.bisYoY}% in Q1 and +${Q2.bisYoY}% in Q2 CY26. It combines automotive bearings sold to vehicle makers, which management calls commoditised and "under pressure", with industrial bearings, where demand from steel, cement, mining and power transmission is good but wind and railways are soft. Q2CY26 brought the largest industrial order wins in the company's history and management aims to return BIS to double-digit growth. The Ind AS 108 "others" segment (mostly industrial) earned a ${n1(CY.indAs108.othersResult / CY.indAs108.othersRev * 100)}% margin in CY25, against ${n1(CY.indAs108.mobilityResult / CY.indAs108.mobilityRev * 100)}% for mobility.` },
    { pair: [
      { type: 'column', title: 'VLS and BIS by year (₹ crore, standalone)', unit: '₹ crore; CY26E-CY28E = GAM', x: [...XL, 'CY26E', 'CY27E', 'CY28E'], series: [{ name: 'VLS', values: [...SAL.map(a => a.vls), BL.CY26E.vls, BL.CY27E.vls, BL.CY28E.vls], fmt: 'num' }, { name: 'BIS', values: [...SAL.map(a => a.bis), BL.CY26E.bis, BL.CY27E.bis, BL.CY28E.bis], fmt: 'num' }], labels: 'none', source: 'AR 2024 (*CY23, before the AR 2025 reclassification of divisions) and AR 2025; GAM estimates' },
      { type: 'line', title: 'Segment margins: industrial ~19-20%, mobility ~14-15%', unit: 'Segment result ÷ segment revenue (%)', x: SA.map(a => a.fy), series: [{ name: 'Mobility', values: SA.map(a => Math.round(a.mobRes / a.mobRev * 1000) / 10), fmt: 'pct' }, { name: 'Others (industrial)', values: SA.map(a => Math.round(a.othRes / a.othRev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: 'Annual reports, Ind AS 108 note (standalone; result before unallocable income and finance cost)' },
    ] },
  ],
};

const exportsCh = {
  id: 'exports', nav: 'Exports to the group', kicker: 'Intercompany exports', title: `Exports to the group: +${Math.round((S('CY25').icx / S('CY24').icx - 1) * 100)}% in CY25, +${Math.round(H1G.icx)}% in H1 CY26, capped at ~20% of revenue`,
  blocks: [
    { p: `Intercompany exports (ICX) are bearings and parts made in India, mainly at Savli, for Schaeffler plants and customers abroad. They grew from ₹${n0(S('CY24').icx)} cr in CY24 to ₹${n0(S('CY25').icx)} cr in CY25 and ₹${n0(H1.q1.icx + Q2.icx)} cr in H1 CY26 (+${H1G.icx}%), ${Math.round(Q2.icx / Q2.revenueSA * 100)}% of Q2 revenue. The group decides where products are made; India wins allocations on cost, and the parent's localisation push (moving production out of high-cost Europe) helps. Management keeps exports at up to ~20% of revenue to protect the domestic business and aims to sustain 15-20% growth (Q2CY26 call). Prices are set by group transfer-pricing policy, so margins are steady but capped.` },
    { exhibit: { type: 'table', title: 'Where the group money flows (CY25, ₹ crore, standalone)', head: ['Flow', '₹ crore', '% of revenue', 'Main counterparties'], wide: [3], rows: [
      ['Sales to group companies', n0(C.relatedParty.salesToGroup), `${Math.round(C.relatedParty.salesToGroup / CY.revenueSA * 100)}%`, `Schaeffler Technologies AG (₹${n0(C.relatedParty.stagSales)} cr), Schaeffler Trading Shanghai (₹${n0(C.relatedParty.shanghaiSales)} cr) and others`],
      ['Finished goods bought from the group', n0(C.relatedParty.purchasesFG), `${Math.round(C.relatedParty.purchasesFG / CY.revenueSA * 100)}%`, `Schaeffler Technologies AG (₹${n0(C.relatedParty.stagPurchasesFG)} cr)`],
      ['Materials and components bought', n0(C.relatedParty.purchasesRM), `${Math.round(C.relatedParty.purchasesRM / CY.revenueSA * 100)}%`, `Schaeffler Technologies AG (₹${n0(C.relatedParty.stagPurchasesRM)} cr), China entities (₹${n0(C.relatedParty.chinaPurchasesRM)} cr)`],
      ['Royalty, IT charges and support fees', n0(C.relatedParty.royalty + C.relatedParty.itCharges + C.relatedParty.supportFees), `${n1((C.relatedParty.royalty + C.relatedParty.itCharges + C.relatedParty.supportFees) / CY.revenueSA * 100)}%`, 'Schaeffler Technologies AG and group service companies'],
    ], source: 'AR 2025 standalone note 38' } },
    { callout: `**So what:** exports are the cheapest growth Schaeffler India has (no selling cost, assured volumes), and they hedge part of the rupee risk on imports. But they depend on the parent's sourcing plans, and the parent's own restructuring (Vitesco integration, European plant closures) could move volumes either way.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: brands, technology and customer approvals; cost and exports are borrowed from the parent',
  blocks: [
    { exhibit: { type: 'table', title: 'Where the advantage comes from', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'Company filings; GAM Research' } },
    { p: `Localisation matters for both margin and risk: management puts the portfolio at ~80% localised and bearings at ~60% (Q1CY26 call), and 85.5% of purchases are made inside India (AR 2025). The remaining imports, mostly from the group in euros, make the rupee a cost risk; exports offset some of it.` },
  ],
};

module.exports = { autoCh, vlsBis, exportsCh, moat };
