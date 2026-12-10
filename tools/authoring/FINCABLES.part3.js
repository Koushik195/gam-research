// Finolex Cables report, part 3: one chapter per important part (electrical cables; communication cables and fibre; FMEG and
// the JV; the Finolex Industries stake and the treasury) and the moat scorecard.
const X = require('./FINCABLES.ctx');
const { C, SA, SQ, QL, n0, n1, n2, F, BL, FIL, filClose, stakeMkt, stakePs, shares, price, divBy } = X;
const Q1 = C.q1fy27, F26 = C.fy26, INV = F26.investments, FJ = F26.fjps;
const AL = SA.map(r => r.fy);

const electrical = {
  id: 'electrical', nav: 'Electrical cables', kicker: 'Segment', title: 'Electrical cables: revenue doubled since FY21, but the margin fell from 15-16% to ~10%',
  blocks: [
    { p: `Electrical cables grew from ₹${n0(SA.find(r => r.fy === 'FY21').ecRev)} cr (FY21) to ₹${n0(SA.at(-1).ecRev)} cr (FY26) and ₹${n0(Q1.ecRev)} cr in Q1FY27 (+47%). Much of that is copper: Finolex passes the metal price on, so revenue tracks copper while profit tracks volume and the spread. The segment EBIT margin was 15-16% in FY19-FY20, 12-13% in FY21-FY24 and ${n1(SA.at(-2).ecMargin)}% / ${n1(SA.at(-1).ecMargin)}% in FY25-FY26; it was 10.3% in Q1FY27 even as revenue jumped. The mix explains part of it: building wire, Finolex's strongest franchise, is ~60% of the segment and its volume was flat in FY26 and up only low single digits in Q1FY27, while the growth came from auto, flexible, solar and agri cables. Management called the ~10.5% margin "sustainable" (Q1FY27 call). We model revenue of ₹${n0(BL['FY27E'].ec)} / ${n0(BL['FY28E'].ec)} / ${n0(BL['FY29E'].ec)} cr and an EBIT margin of ~10.0% / 9.8% / 9.8%.` },
    { pair: [
      { type: 'column', title: 'Electrical cables revenue: ₹2,310 cr (FY21) to ₹5,490 cr (FY26)', unit: '₹ crore', x: AL, series: [{ name: 'Revenue', values: SA.map(r => Math.round(r.ecRev)), fmt: 'num' }], labels: 'all', source: 'Annual reports (segment notes)' },
      { type: 'line', title: 'Segment EBIT margin: 16.0% (FY20) to 10.3% (FY26)', unit: 'EBIT margin (%)', x: AL, series: [{ name: 'Electrical cables', values: SA.map(r => r.ecMargin), fmt: 'pct' }], labels: 'all', min: 6, max: 18, source: 'Annual reports (segment notes)' },
    ] },
    { exhibit: { type: 'table', title: 'Electrical cables by quarter (₹ crore)', head: ['', ...QL], rows: [
      ['Revenue', ...SQ.map(q => n0(q.ecRev))], ['Segment EBIT', ...SQ.map(q => n0(q.ecRes))], ['EBIT margin', ...SQ.map(q => n1(q.ecMargin) + '%')],
    ], source: 'Quarterly results filings (standalone segment information)' } },
    { callout: '**So what:** Finolex has not lost money; it has lost pricing power and share in the fastest-growing parts of the market. The cable boom has been in power and EHV cables (Polycab, KEI), where Finolex is small, and in exports. Its house-wire franchise is exactly where UltraTech (production from 1-Sep-2026) and Adani are entering. We do not assume a margin recovery to the 12-13% of FY21-FY24.' },
  ],
};

const fibre = {
  id: 'fibre', nav: 'Communication cables', kicker: 'Segment', title: 'Communication cables: from break-even to a 30% margin in a year, on a global fibre shortage',
  blocks: [
    { p: `Communication cables earned a 13.5% EBIT margin in FY19 and then 1.6-2.8% in FY21-FY26 (a loss in FY22) as fibre prices collapsed and copper telecom cable faded. Then AI data centres created a global fibre shortage: standard G.652.D fibre rose from $5-6/km in Dec-2025 to $17-18 and settled at $11-13 by August (Q1FY27 call). Finolex sold low-cost inventory at the new prices and exported ₹35-40 cr of fibre and cable to the US and Europe: Q1FY27 revenue rose 62% to ₹${n0(Q1.ccRev)} cr and EBIT to ₹${n1(Q1.ccRes)} cr (${n1(SQ.at(-1).ccMargin)}%), from ₹1.3 cr a year earlier. Management was clear that this will not last: "as that stock gets depleted, you will see a correction in the margins... probably in the low-double digit numbers" by the year-end, and analysts should not annualise Q1. Meanwhile capacity is doubling: ${C.profile.ofc}. We model ₹${n0(BL['FY27E'].cc)} / ${n0(BL['FY28E'].cc)} / ${n0(BL['FY29E'].cc)} cr of revenue at ~19% / 12% / 12% EBIT.` },
    { pair: [
      { type: 'column', title: 'Communication cables EBIT: ₹1-3 cr a quarter, then ₹53 cr in Q1FY27', unit: 'Segment EBIT (₹ crore)', x: QL, series: [{ name: 'EBIT', values: SQ.map(q => q.ccRes), fmt: 'n1' }], labels: 'all', source: 'Quarterly results filings' },
      { type: 'line', title: 'Annual EBIT margin: 13.5% (FY19), ~2% for five years', unit: 'EBIT margin (%)', x: AL, series: [{ name: 'Communication cables', values: SA.map(r => r.ccMargin), fmt: 'pct' }], labels: 'all', source: 'Annual reports (segment notes)' },
    ] },
    { callout: `**So what:** fibre is a real opportunity (India uses ~25 mn fibre-km a year vs 400 mn+ in China; Finolex will be one of two Indian preform makers) but a cyclical one: the last fibre boom (FY18-FY19) was followed by five years at ~2%. Each ₹100 cr of fibre revenue at a 12% margin adds about ₹${n2(100 * 0.12 * 0.77 / shares)} to EPS; the Q1 run-rate (₹${n0(Q1.ccRes * 4)} cr of EBIT a year) would add ~₹${n0(Q1.ccRes * 4 * 0.77 / shares)}. We take management's word that it will normalise.` },
  ],
};

const fmeg = {
  id: 'fmeg', nav: 'FMEG and the JV', kicker: 'Segment', title: 'FMEG is flat at ~₹260 cr; the EHV joint venture finally makes a profit',
  blocks: [
    { p: `"Others" (traded fans, lighting, switches, MCBs, water heaters and conduit) has been ₹225-262 cr a year since FY24 with a 1-2% EBIT margin; Q1FY27 revenue fell 2% to ₹${n0(Q1.othRev)} cr as the LPG shortage hit fan supply and lighting prices kept falling. Management repeats a ₹500 cr FMEG target for FY28 (Q1FY27 call); we model ₹${n0(BL['FY27E'].oth)} / ${n0(BL['FY28E'].oth)} / ${n0(BL['FY29E'].oth)} cr. Peers' FMEG businesses are several times larger (R R Kabel's was ~10% of ₹9,722 cr of FY26 revenue). Separately, Finolex J-Power Systems (FJPS, 49%; EHV cables with J-Power Systems of Japan) made a ₹${n1(FJ.pat)} cr profit on ₹${n0(FJ.rev)} cr of revenue in FY26 and ~₹7 cr on ~₹87 cr in Q1FY27, after years of losses: FCL has written ₹${n0(INV.fjpsImpair)} cr off its ₹${n0(INV.fjpsGross)} cr investment, put in ₹${n0(INV.fjpsAdded)} cr more in FY26 and guarantees ₹${n0(FJ.guarantee)} cr of its bank lines (AR FY26). FJPS is not in standalone profit; we carry it at cost inside the treasury.` },
    { pair: [
      { type: 'column', title: 'Others (FMEG) revenue: ₹225-262 cr for three years', unit: '₹ crore', x: AL, series: [{ name: 'Revenue', values: SA.map(r => Math.round(r.othRev)), fmt: 'num' }], labels: 'all', source: 'Annual reports (segment notes)' },
      { type: 'column', title: 'Copper rod: mostly internal; shut in Q1FY27 for lack of LPG', unit: 'Copper rod revenue, gross (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => Math.round(q.rodRevGross)), fmt: 'num' }], labels: 'all', source: 'Quarterly results filings' },
    ] },
  ],
};

const stake = {
  id: 'stake', nav: 'The pipes stake & treasury', kicker: 'Holdings', title: `The Finolex Industries stake is worth ₹${n0(stakeMkt)} cr; we count it at market less 20%`,
  blocks: [
    { p: `Finolex Cables owns ${n0(FIL.sharesHeldCr * 1e7)} shares of Finolex Industries (FIL, PVC pipes and resin), 32.39%, carried at a cost of ₹${n2(FIL.costCr)} cr in the standalone accounts and worth ₹${n0(INV.filMkt)} cr at Mar-2026 and ₹${n0(stakeMkt)} cr at FIL's ₹${n2(filClose)} close on 30-Sep-2026 (₹${n0(stakeMkt / shares)} per FCL share). FIL in turn owns 14.51% of Finolex Cables. In the standalone accounts the stake shows up only as dividends: ₹80.4 cr in FY22 and FY23, ₹30.1 cr in FY24, ₹50.2 cr in FY25, ₹72.35 cr in FY26 and ~₹55 cr expected in FY27 (₹2.75 a share). In the consolidated accounts FCL books its share of FIL's profit instead (₹${n0(F26.filShare)} cr in FY26). Our SOTP takes the stake at market less 20% (house rule for a listed stake inside an operating company): ₹${n0(stakePs)} a share. Brokers use a 40% holding discount. The liquid treasury (mutual funds and cash, ~₹2,600 cr) stays in core EPS through its income, as the brokers do.` },
    { exhibit: { type: 'table', title: 'Investments at Mar-2026 (₹ crore, standalone)', head: ['Item', 'Book value', 'Note'], wide: [2], rows: [
      ['Current mutual funds (arbitrage, liquid, debt)', n0(INV.currentMf), `₹${n0(INV.currentMfFy25)} cr at Mar-2025`],
      ['Non-current SDL/bond index and arbitrage funds', n0(INV.fvtplNonCurrent), 'Gains go through other income'],
      ['Finolex Industries (32.39%, associate)', n2(INV.fil), `At cost; market value ₹${n0(INV.filMkt)} cr at Mar-2026, ₹${n0(stakeMkt)} cr at 30-Sep-2026`],
      ['Finolex J-Power Systems (49%, JV)', n2(INV.fjps), `Cost ₹${n2(INV.fjpsGross)} cr less impairment ₹${n2(INV.fjpsImpair)} cr`],
      ['Other equity (FVOCI): Finolex Plasson, Bharat Forge, IndusInd Bank and others', n2(INV.fvoci), 'Gains go to equity, not profit'],
    ], source: 'AR FY26 notes 6, 7 and 8' } },
    { pair: [
      { type: 'column', title: 'Dividend from Finolex Industries: ₹30-80 cr a year', unit: '₹ crore received by FCL', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E'], series: [{ name: 'Dividend', values: [2021, 2022, 2023, 2024, 2025, 2026, 2027].map(y => Math.round((divBy[y] || 0) * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'FCL annual reports (other-income notes); FIL board (26-May-2026)' },
      { type: 'line', title: 'The stake per FCL share (at market less 20%)', unit: '₹ per FCL share', x: X.core.map(x => x[0]), series: [{ name: 'Stake value', values: X.core.map(x => x[2]), fmt: 'num' }], labels: 'last', yearTicks: true, yearStep: 1, source: 'Screener.in FINPIPE weekly prices; GAM Research' },
    ] },
    { callout: `**So what:** at ₹${n0(price)} the market values Finolex Cables at ₹${n0(price * shares)} cr. Take out the FIL stake at market (₹${n0(stakeMkt)} cr) and the liquid treasury (~₹2,600 cr) and the cable business is priced at ~₹${n0(price * shares - stakeMkt - 2600)} cr, ~${n1((price * shares - stakeMkt - 2600) / (F.ebitda[1] + F.ebitda[2]) * 2)}x our Sep-28E EBITDA. The stake can only be realised if the cross-holding is unwound, which the family dispute makes unlikely; that is the case for a discount.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a trusted house-wire brand; little else that is hard to copy',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Brand in house wire', 'Sixty years with electricians and dealers; a price premium in building wire, but volume flat in FY26 and Q1FY27', 'Moderate, under attack'],
      ['Backward integration', 'Own copper rod (shut in Q1FY27); own fibre draw and, from FY27, preform (one of two in India)', 'Moderate; real in fibre'],
      ['Balance sheet', 'Debt-free; ~₹2,600 cr liquid treasury; can fund any capex', 'Strong, but unused'],
      ['Power and EHV cables', 'LV/HV only ~7-8% of electrical sales; EHV only through the 49% JV', 'Weak'],
      ['FMEG and distribution breadth', '₹262 cr of traded FMEG vs ~₹970 cr at R R Kabel and far more at Havells', 'Weak'],
      ['Threat of entry', 'UltraTech (from 1-Sep-2026) and Adani have capital and dealer networks; they start in house wire', 'Rising risk'],
    ], source: 'AR FY26; company calls; GAM Research' } },
    { callout: '**Verdict:** a narrow moat: a trusted brand in house wire and, newly, a scarce position in fibre. The electrical-cables margin falling from 15-16% to ~10% over six years says the brand alone has not protected pricing. Core ROCE (27% in FY26, excluding the treasury) is good, but the return on the whole balance sheet (ROE ~13%) is ordinary.' },
  ],
};

module.exports = { electrical, fibre, fmeg, stake, moat };
