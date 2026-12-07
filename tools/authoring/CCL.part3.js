// CCL Products report, part 3: the B2B instant-coffee business: capacity and utilisation, volume, EBITDA per kilo and mix
// (freeze-dried, small packs), Vietnam, and the capacity runway under our forecasts.
const X = require('./CCL.ctx2');
const { n0, n1, C, fy26, fy25, SEGF, AS, F, VBR, YRS } = X;
const PF = C.profile, CAP = PF.capacityT, UE = C.unitEconomics, NG = C.pl.ngonFy26, VB = AS.volumeBuild;
const utilPath = u0 => VBR.map(r => Math.round(u0 * r.volIdx));
const volImplied = { icra: Math.round(C.pl.fy26.icraOpbdita * 1e7 / 140 / 1e6) * 1000, mgmt: Math.round(C.pl.fy26.companyEbitda * 1e7 / 140 / 1e6) * 1000 }; // rounded to 1,000 t

const b2b = {
  id: 'b2b', nav: 'B2B instant coffee', kicker: 'Core business', title: `B2B instant coffee: ₹${n0(fy26.b2bRev)} cr, ~19% volume growth and ~₹140 of EBITDA a kilo; 77,000 t of capacity, ~60-70% used, gives two to three years of runway`,
  blocks: [
    { p: `B2B is CCL. It sold ₹${n0(fy26.b2bRev)} cr in FY26 (+${Math.round((fy26.b2bRev / fy25.b2bRev - 1) * 100)}%, mostly coffee price) to coffee brands, retailers and food-service companies abroad and ~₹210 cr to Indian clients and cafés. CCL does not disclose tonnes ("we will not detail out the volume numbers"), but EBITDA divided by EBITDA per kilo implies ~${n0(volImplied.icra)}-${n0(volImplied.mgmt)} t in FY26, depending on whether one uses ICRA's FX-free OPBDITA or the company's EBITDA, i.e. ~60-70% of the 77,000 t capacity, which matches what ICRA (~60%) and management (~65%, ~70% in Q4FY26 and 65-70% in Q1FY27) say. Volume grew 18-20% in FY26 and ~20% in Q1FY27 as the new Vietnam capacity ramped up and clients signed longer contracts once coffee prices calmed; management still guides only ~15% for FY27 because clients are in "wait and watch" mode, and ICRA expects 10-12%. The mix has improved: freeze-dried, which earns 30-40% more per kilo than spray-dried, ran above average utilisation and some of it is contracted long-term; small packs rose to ~20% of the business. That took EBITDA per kilo from ~₹125-130 to ~₹140. Management guides it flat for FY27 and says further freeze-dried mix may even dilute it, offset by small packs and direct clients.` },
    { exhibit: { type: 'table', title: 'Capacity, utilisation and unit economics', head: ['Item', 'Figure', 'Source / comment'], wide: [2], rows: [
      ['Installed capacity', `~${n0(CAP.total)} t a year (FY26); ${n0(CAP.fy23)} t in FY23; ~${n0(CAP.fy22)} t in FY22`, 'ICRA (30-Jul-2026); Choice (9-Apr-2026)'],
      ['of which Vietnam (Ngon, Dak Lak)', `${n0(CAP.vietnam)} t (from 10,000 t), spray and freeze-dried, operational FY26`, `AR FY26; Ngon FY26 revenue ₹${n0(NG.revenue)} cr, profit ₹${n0(NG.pat)} cr, tax nil`],
      ['of which India (Duggirala, Kuvvakolli)', `~${n0(CAP.indiaDerived)} t (derived: total less Vietnam)`, 'Parent capacity "constant for 10+ years"; growth comes from subsidiaries (Q1FY27 call)'],
      ['Utilisation', 'FY26 ~60% (ICRA), ~65% (management); Q4FY26 ~70%; Q1FY27 65-70%', 'Freeze-dried above the average'],
      ['Implied FY26 volume', `~${n0(volImplied.icra)}-${n0(volImplied.mgmt)} t`, 'EBITDA ÷ ~₹140/kg (GAM; not disclosed)'],
      ['EBITDA per kilo', `${UE.ebitdaPerKg.fy24_25} → ${UE.ebitdaPerKg.q3fy26} (Q3FY26) → ${UE.ebitdaPerKg.q4fy26} (Q4) → ${UE.ebitdaPerKg.q1fy27} (Q1FY27)`, 'Calls; ICRA; Keynote'],
      ['Freeze-dried premium', '30-40% more EBITDA per kilo than spray-dried', 'CEO, Q1FY27 call'],
      ['Freight terms', '~70% FOB (buyer pays freight), ~30% CIF', 'Keynote (Q4FY26 call takeaways)'],
      ['Customers', '110+ countries; top-5 ~15% of revenue; overseas ~87%', 'ICRA'],
    ], source: 'As cited' } },
    { pair: [
      { type: 'column', title: 'Volume growth: ~19% in FY26, ~20% in Q1FY27; we model 15% / 13% / 11%', unit: 'B2B volume growth (%); FY26 and Q1FY27 per management, FY27-29E GAM', x: ['FY26', 'Q1FY27', ...YRS], series: [{ name: 'Volume growth', values: [19, 20, ...VB.volumeGrowth], fmt: 'pct0' }], labels: 'all', source: 'Q4FY26 and Q1FY27 calls; GAM' },
      { type: 'column', title: 'Utilisation under our volumes: ~85-90% by FY29E, so capacity is needed in FY29', unit: 'Utilisation of 77,000 t (%), starting from ICRA\'s 60% and management\'s 65% for FY26', x: ['FY26', ...YRS], series: [{ name: 'From 60%', values: [60, ...utilPath(60)], fmt: 'pct0' }, { name: 'From 65%', values: [65, ...utilPath(65)], fmt: 'pct0' }], labels: 'all', source: 'ICRA; Q4FY26 call; GAM' },
    ] },
    { callout: `**Our B2B assumptions:** volume +${VB.volumeGrowth.join('% / +')}% (FY27E at guidance despite Q1's ~20%; slowing as utilisation passes 80%), realisation ${VB.realisationChange.map(v => `${v >= 0 ? '+' : ''}${v}%`).join(' / ')} (cheaper coffee in FY27E, then no coffee-price view) and EBITDA per kilo ${VB.ebitdaPerKgChange.map(v => `+${v}%`).join(' / ')} (flat as guided, then mix). B2B revenue ₹${SEGF.b2b.revenue.map(n0).join(' / ')} cr and EBITDA ₹${SEGF.b2b.adjEbitda.map(n0).join(' / ')} cr (${SEGF.b2b.adjEbitda.map((e, i) => n1(e / SEGF.b2b.revenue[i] * 100)).join('% / ')}%). We include ₹300 cr of FY29E capex for a brownfield addition; management has not announced one.` },
  ],
};

module.exports = { b2b, volImplied };
