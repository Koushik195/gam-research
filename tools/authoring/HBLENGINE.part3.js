// HBL Engineering report, part 3: Kavach (electronics segment), batteries & defence (incl. fuzes, e-drive), moat.
const X = require('./HBLENGINE.ctx');
const { C, D, n0, n1, rup, SA, SQ, QL, BL, YRS, KV, shortDate } = X;
const OR = KV.orders.filter(o => o.customer), pctM = (r, v) => Math.round(r / v * 1000) / 10;

const kavach = {
  id: 'kavach', nav: 'Kavach (electronics)', kicker: 'Segment: electronics', title: 'Kavach: big orders keep coming, but at tender prices; management sees a decline from FY29',
  blocks: [
    { p: `Electronics revenue went from ₹${n0(SA[1].electronics)} cr in FY24 and ₹${n0(SA[2].electronics)} cr in FY25 to ₹${n0(SA[3].electronics)} cr in FY26, and its segment result from ₹${n0(SA[2].resElectronics)} cr to ₹${n0(SA[3].resElectronics)} cr (a ${Math.round(SA[3].resElectronics / SA[3].electronics * 100)}% margin). The driver was HBL's share of the 2024 CLW loco tender: it delivered and installed 1,659 of its 2,200 units by the 13-Dec-2025 deadline, while most rivals had not yet qualified on version 4.0. Two quarters carried the year: Q2FY26 (₹${n0(SQ[5].electronics)} cr, ${pctM(SQ[5].resElectronics, SQ[5].electronics)}% margin) and Q3FY26 (₹${n0(SQ[6].electronics)} cr, ${pctM(SQ[6].resElectronics, SQ[6].electronics)}%). Since then the segment has earned ${pctM(SQ[7].resElectronics, SQ[7].electronics)}% (Q4FY26) and ${pctM(SQ[8].resElectronics, SQ[8].electronics)}% (Q1FY27) on ₹${n0(SQ[7].electronics)}-${n0(SQ[8].electronics)} cr a quarter.` },
    { exhibit: { type: 'table', title: 'Kavach orders announced since Jan-2026', head: ['Date', 'Customer', 'Value (₹ cr, ex-GST)', 'Term'], rows: [
      ...OR.map(o => [shortDate(o.date), o.customer, n0(o.valueExGst), o.months ? `${o.months} months` : 'n.d.']),
      { hl: true, cells: ['**Apr-Aug 2026 (FY27 to date)**', '', `**${n0(KV.fy27OrdersToSep)}**`, ''] },
    ], source: 'HBL exchange disclosures (values incl. 18% GST converted ex-GST where given incl. GST)' } },
    { pair: [
      { type: 'column', title: 'Electronics revenue: lumpy, set by deliveries against each order', unit: 'Electronics segment revenue (₹ crore)', x: QL, series: [{ name: 'Electronics', values: SQ.map(q => q.electronics), fmt: 'num' }], labels: 'all', source: 'Quarterly segment results' },
      { type: 'column', title: 'Our electronics forecast: up in FY27E, down from FY28E', unit: 'Electronics revenue (₹ crore)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Electronics', values: [SA[1].electronics, SA[2].electronics, SA[3].electronics, ...YRS.map(y => BL[y].electronics)], fmt: 'num' }], labels: 'all', source: 'Annual reports; GAM estimates' },
    ] },
    { bullets: [
      `**What management has said (all before 30-Sep-2026).** 15-Jan-2026: FY27 Kavach sales of "at least" ₹1,900 cr (loco ~₹1,000 cr; station orders in hand ~₹900 cr in FY27 and ₹400 cr in FY28), vs ~₹1,880 cr expected for FY26. AR FY26: Kavach ~50% of sales in FY27 "with some growth over FY26"; sales good in FY27 and FY28; "both sales and PBT could decline from FY29 onwards"; margins vary with competitive bidding.`,
      `**Our forecast.** Electronics ₹${n0(BL.FY27E.electronics)} cr in FY27E (+${Math.round((BL.FY27E.electronics / SA[3].electronics - 1) * 100)}%): the CLW ₹1,714 cr and ICF ₹487 cr orders are 12-month contracts, but only ₹227 cr was billed in Q1FY27. ₹${n0(BL.FY28E.electronics)} cr in FY28E and ₹${n0(BL.FY29E.electronics)} cr in FY29E as the order wave passes and new tenders come at lower prices. Segment margin ~33% / 30% / 28%, close to Q1FY27's 31%.`,
      '**The order book is not disclosed regularly.** CARE reported ₹4,479 cr at 31-Jul-2025 and ₹2,999 cr at 31-Dec-2025 plus ₹1,375 cr won in Q4FY26; HBL has published no later figure.',
      '**Risk to the shape.** A further ~7,000 loco units from the cancelled 2024 orders are due for re-tender; if HBL wins a large share at reasonable prices, FY28E could hold near FY27E (our bull case). If rivals keep under-bidding, FY28E could look like FY25.',
    ] },
  ],
};

const batteries = {
  id: 'batteries', nav: 'Batteries & defence', kicker: 'Segments: batteries, defence, new businesses', title: 'Batteries: margins rebuilt from 10% to 25% since FY23; defence batteries shrinking; fuzes and e-trucks are options',
  blocks: [
    { pair: [
      { type: 'column', title: 'Industrial batteries: ~₹1,400 cr a year, margin up to ~25%', unit: 'Segment revenue (₹ crore) and margin', x: SA.map(a => a.fy), series: [{ name: 'Revenue', values: SA.map(a => a.batteries), fmt: 'num' }], labels: 'all', source: 'Annual reports (segment notes)' },
      { type: 'line', title: 'Segment margins: batteries steady, defence batteries volatile', unit: 'Segment result ÷ segment revenue (%)', x: SA.map(a => a.fy), series: [{ name: 'Industrial batteries', values: SA.map(a => pctM(a.resBatteries, a.batteries)), fmt: 'pct' }, { name: 'Defence & aviation batteries', values: SA.map(a => pctM(a.resDefence, a.defence)), fmt: 'pct' }, { name: 'Electronics', values: SA.map(a => pctM(a.resElectronics, a.electronics)), fmt: 'pct' }], labels: 'last', source: 'Annual reports (segment notes)' },
    ] },
    { bullets: [
      `**Industrial batteries (₹${n0(SA[3].batteries)} cr in FY26, ${pctM(SA[3].resBatteries, SA[3].batteries)}% segment margin).** Revenue has been ₹1,400-1,420 cr for three years: Ni-Cd (double-digit growth, ~15% export growth, capacity expansion) and data-centre PLT (sales doubled; capacity being doubled) offset shrinking telecom VRLA. Q1FY27 +7.3% YoY. We grow it ~8% a year to ₹${n0(BL.FY29E.batteries)} cr by FY29E. Exports ₹402 cr in FY26; North America was briefly hit by tariff uncertainty and the Middle East by the West Asia conflict.`,
      `**Defence & aviation batteries (₹${n0(SA[3].defence)} cr, ${pctM(SA[3].resDefence, SA[3].defence)}% margin).** Replacement items for aircraft, missiles, torpedoes, submarines and tanks; every type has a second source. Revenue fell 7% in FY26 and halved in Q1FY27 (₹38 cr); FY26 also took a ₹26 cr write-off on a heavy-weight torpedo battery project. Defence Li-ion cells (~₹200 cr invested, NSTL licence) are the next step.`,
      '**Electronic fuzes.** Developed in-house since 2006 with no imported proprietary parts; grenade fuzes approved by the Home Ministry and selling; Indian Army grenade and 155mm artillery fuze approvals expected during 2027; licensed plant in Telangana. We add ₹40 cr in FY28E and ₹90 cr in FY29E; management lists fuzes among its four biggest growth units to FY30.',
      '**Electric drive trains.** A complete in-house kit (motors, battery packs from imported cells, BMS, electronics) for 55T trucks; ~40,000 km of road trials; homologation expected by Mar-2027 and pilot sales from Jul-2027 after a nine-month delay to design magnet-less motors. Marine drives through the Cochin Shipyard JV, limited until Sep-2027. We include ₹100-160 cr of "others" revenue in FY28-29E and treat it as a cost centre until then.',
    ] },
    { callout: '**So what:** without Kavach HBL is a ~₹1,700-1,900 cr battery and defence company earning ~20% EBITDA margins, which is what it was in FY24-25 (₹2,000-2,200 cr revenue, 19-20% margin, EPS ~₹10). Fuzes and drive trains could add a second leg from FY28-29, but they have slipped before and are not yet approved or selling at scale.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real technology moats in niche batteries; Kavach is a lead, not a moat',
  blocks: [
    { verdicts: [
      ['Kavach technology and execution', 'Moderate', rup(D.moat.kavach), 'Gets HBL into every tender; does not let it set prices.'],
      ['Niche batteries (Ni-Cd, PLT, defence)', 'Strong', rup(D.moat.batteries), 'Durable 20-25% margins; slow growth.'],
      ['Electronic fuzes', 'Moderate', rup(D.moat.fuzes), 'Potentially strong once approved; not yet proven in volumes.'],
      ['Customer concentration', 'Weak', 'Indian Railways production units and zones are ~half of revenue through open tenders; the 2024 order showed the buyer cancels undelivered units at the deadline.', 'Earnings swing with tender outcomes.'],
      ['Scale and cost', 'Moderate', 'Integrated in-house equipment and R&D keep capital needs low; no cell manufacturing (except defence) by choice.', 'High returns, but rivals can match Kavach costs.'],
    ], head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'AR FY26; exchange disclosures; AGM 2025 transcript; GAM Research' },
    { callout: '**Honest verdict:** HBL has genuine, narrow moats in engineering-heavy niche batteries and, potentially, fuzes. Kavach is different: HBL pioneered it and executes well, but it is a government tender market with at least five approved vendors, where the lowest bid wins. The Jan-2026 tender loss and the fall in the electronics margin from ~50% to ~31% are what a lead without pricing power looks like.' },
  ],
};

module.exports = { kavach, batteries, moat };
