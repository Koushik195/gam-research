// Tata Motors Ltd (TMCV) report, part 2: what the company does, history & corporate actions, industry, tailwind
// test, competition.
const X = require('./TMCV.ctx');
const { C, D, n0, n1, rup, A26, A25 } = X;
const DC = C.profile.domesticByCategory, VS = C.profile.vahanShare, F26 = C.profile.fy26;
const cats = [['HCV', 'Heavy trucks (HCV)', 'Tractor-trailers, tippers, multi-axle haulage trucks (Prima, Signa)'], ['ILMCV', 'Intermediate, light and medium trucks (ILMCV)', 'City and regional distribution (Ultra, LPT)'], ['SCVPU', 'Small CVs and pickups (SCV & PU)', 'Ace mini-trucks, Intra and Yodha pickups, incl. EVs'], ['CVP', 'CV passenger (buses and vans)', 'Starbus, Magna, Winger, Magic; state transport tenders; e-buses']];
const g = c => X.pc1((DC.FY26[c] / DC.FY25[c] - 1) * 100);

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'India\'s biggest truck and bus maker, plus parts, services and a 50% engine joint venture',
  blocks: [
    { p: rup(C.profile.what) },
    { exhibit: { type: 'table', title: 'What it sells: domestic wholesales and VAHAN share by category', head: ['Category', 'What', 'FY26 units', 'Growth', 'Share FY25', 'Share FY26', 'Share Q1FY27'], wide: [1], rows: [
      ...cats.map(([c, name, what]) => [name, what, n0(DC.FY26[c]), g(c), `${VS.FY25[c]}%`, `${VS.FY26[c]}%`, `${VS.Q1FY27[c]}%`]),
      { hl: true, cells: ['**Domestic total**', '', `**${n0(A26.domestic)}**`, `**${X.pc1((A26.domestic / A25.domestic - 1) * 100)}**`, `${VS.FY25.total}%`, `${VS.FY26.total}%`, `${VS.Q1FY27.total}%*`] },
      ['Exports (from India)', 'SAARC, Africa, Middle East; Indonesia order from FY27', n0(A26.exports), X.pc1((A26.exports / A25.exports - 1) * 100), '', '', ''],
    ], source: 'AR FY26 MD&A (domestic wholesales, VAHAN shares); Q1FY27 presentation (*restated method incl. MP and Andhra: FY26 35.1%). Exports = standalone wholesales less domestic.' } },
    { p: `Revenue per vehicle was ₹${n1(X.rpu26 / 1e5)} lakh in FY26 (all revenue ÷ vehicles), a blend of mini-trucks, pickups, buses and heavy tractor-trailers that also includes spare parts, services, Tata Cummins engine sales and the FleetEdge connected-vehicle platform. Management says these "non-cyclical" businesses (parts, services, digital) grew ~1.6x faster than vehicles in FY26 and wants them at ~1.5x going forward.` },
    { callout: '**So what:** the earnings engine is heavy trucks, where TMCV has 55-56% share and pricing discipline; small CVs are bigger in units but more contested (Mahindra in pickups) and lower margin. A large share of the profit pool is therefore tied to the freight cycle.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From the old Tata Motors to a stand-alone truck company in 15 months, then a bid for Iveco',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Impact on the numbers', 'Source'], wide: [1, 2], rows: C.history.map(r => [r[0], rup(r[1]), rup(r[2]), r[3]]), source: 'AR FY26 (Board\'s report, notes 6, 7, 38, 50); presentations; Reg. 30 filing (4-Sep-2026); Autocar Pro (31-Jul-2025)' } },
    { callout: `**Why this matters for the model:** (1) Screener's FY25 is nine months, so FY26 "growth" (47%) is meaningless; we use the company's 12-month pro forma figures in the text. (2) FY26 profit is after ₹3,700 cr of exceptional charges, ${n0(C.tataCapital.tmfhImpairmentCr)} cr of it a non-cash impairment of TMF Holdings when Tata Capital listed below its carrying value. (3) The shares have traded only since 12-Nov-2025, so the stock's own valuation history is ~10.5 months. (4) Iveco is not in the accounts at 30-Sep-2026 and would change the company completely.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Freight is growing, the cycle is mature, and the GST cut pulled demand into H2FY26',
  blocks: [
    { exhibit: { type: 'table', title: 'What drives Indian CV demand, and where it stood in mid-2026', head: ['Driver', 'Evidence', 'Source'], wide: [1], rows: D.industry.points.map(r => r.map(rup)), source: 'Company presentations and calls; broker notes (dates in the table)' } },
    { p: 'Commercial vehicles are a capital good bought by fleet operators: they buy when freight rates, utilisation and financing are good and stop when they are not. The current upcycle has been long: heavy-truck volumes fell in FY25 (HCV -9% for TMCV, per the CFO) and recovered in FY26 as infrastructure spending and the Sep-2025 GST cut revived buying; Q1FY27 industry wholesales rose 18%. Two things now work against growth: the high base from H2FY26 and cost inflation for operators (higher diesel prices; truck price rises of ~2% in April and 2.5% in July 2026). Replacement of an ageing fleet is the strongest support.' },
    { callout: '**Our read:** we assume the cycle stays positive but slows: domestic volume +8% in FY27E (Q1 +25%, H2 flat), +5% in FY28E and +4% in FY29E. That is not a downturn forecast; the bear case is.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the freight tailwind reach TMCV? Yes in trucks and buses; less so in small CVs',
  blocks: [
    { verdicts: [
      ['Infrastructure and mining (tippers, haulage)', 'Yes', `HCV share rose from ${VS.FY25.HCV}% to ${VS.FY26.HCV}% and ${VS.Q1FY27.HCV}% in Q1FY27; HCV volume +${Math.round((DC.FY26.HCV / DC.FY25.HCV - 1) * 100)}% in FY26.`, 'TMCV is the main beneficiary.'],
      ['E-commerce and last-mile', 'Partly', `SCV & pickups grew only ${g('SCVPU')} in FY26 and share fell to ${VS.FY26.SCVPU}%; Q1FY27 +35% with new Ace/Intra and EVs.`, 'Mahindra takes much of this.'],
      ['Public transport (PM e-Bus Sewa, STU tenders)', 'Yes', `CV passenger share ${VS.Q1FY27.CVP}% in Q1FY27 (+490bp); 850+ e-bus orders; ~4,500 government orders on hand.`, 'Tender wins are lumpy and low-margin at first.'],
      ['Electrification', 'Yes, early', 'EV volumes ~3x YoY in Q1FY27; SCV EV penetration double digits in May-June.', 'PLI helps; cell supply is the constraint.'],
      ['Exports', 'Yes, one order', '70,000 Yodha / Ultra T.7 for Indonesia over FY27-28; Middle East weak.', 'Lumpy; ends in FY28.'],
    ], head: ['Tailwind', 'Reaches TMCV?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'AR FY26; Q1FY27 presentation and call' },
  ],
};

const competition = {
  id: 'competition', nav: 'Competition', kicker: 'Competition', title: 'Competition: Ashok Leyland in trucks and buses, Mahindra in pickups, VECV at the premium end',
  blocks: [
    { exhibit: { type: 'table', title: 'Main rivals', head: ['Rival', 'Where it competes', 'Source'], wide: [1], rows: D.competition.map(r => r.map(rup)), source: 'AR FY26; GAM Research reports on Eicher Motors and Force Motors' } },
    { callout: `**Verdict:** TMCV is the share leader in every truck category, but its overall share (${VS.FY26.total}% in FY26) is below the ~40% it targets for FY28 and the 37.1% of FY25 on the old method; the loss was in small CVs. In heavy trucks, its scale, Tata Cummins engines and dealer reach make it the price-setter.` },
  ],
};

module.exports = { business, history, industry, tailwind, competition };
