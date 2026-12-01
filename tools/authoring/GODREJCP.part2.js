// GCPL report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./GODREJCP.ctx');
const { C, D, F, n0, n1, fy26, fy25, fy24, SK, SNAME, Q1, NS, histM } = X;
const share = k => Math.round(fy26[`${k}Rev`] / fy26.totRev * 1000) / 10;
const QS = Q1.segments;

const business = {
  id: 'business', nav: 'What GCPL does', kicker: 'The business', title: 'An Indian home-and-personal-care company with an emerging-markets arm: insecticides, soaps and hair colour at home; hair, insecticides and air care in Indonesia, Africa and Latin America',
  blocks: [
    { p: `GCPL makes household insecticides (Good Knight coils, liquid vaporisers, incense sticks and creams; HIT sprays), soaps and body wash (Cinthol, Godrej No.1, Magic handwash), hair colour (Godrej Expert crème, shampoo hair colour), air fresheners (Aer), Fab liquid detergent, Spic toilet cleaner and the brands bought from Raymond in 2023 (Park Avenue and KS deodorants and perfumes, KamaSutra condoms) and Muuchstac men's face wash (2025). India is ${share('in')}% of FY26 revenue (₹${n0(fy26.inRev)} cr). Abroad, Indonesia (${share('id')}%) sells insecticides (HIT), shampoo hair colour, air care (Stella) and baby care; Africa, the USA and the Middle East (${share('af')}%, "GAUM") is hair fashion (braids, extensions), wet hair care and, increasingly, air fresheners and insecticides, plus Strength of Nature in the US (ethnic hair care); Latin America and others (${share('ot')}%) is mainly Argentina and Chile.` },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue by geography: India is three-fifths', unit: '% of FY26 revenue from operations (bars); AR segment margin in labels', x: SK.map(k => `${SNAME[k]} (margin ${n1(histM(fy26, k))}%)`), series: [{ name: 'Share of revenue', values: SK.map(share), fmt: 'pct' }], labels: 'all', source: 'AR FY26 note 51 (segment result ÷ revenue after inter-segment eliminations)' },
      { type: 'hbar', title: 'FY26 segment result: India earns ~70% of group EBITDA', unit: '₹ crore, segment result (EBITDA basis; includes intra-group royalty flows)', x: SK.map(k => SNAME[k]), series: [{ name: 'Segment result', values: SK.map(k => fy26[`${k}Ebitda`]), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 51' },
    ] },
    { exhibit: { type: 'table', title: 'The four geographies at a glance', head: ['Geography', 'FY26 revenue (₹ cr)', 'Segment margin FY25 → FY26', 'Main brands / categories', 'Q1FY27 growth (CC) / volume'], wide: [3], rows: [
      ['India', n0(fy26.inRev), `${n1(histM(fy25, 'in'))}% → ${n1(histM(fy26, 'in'))}%`, 'Good Knight, HIT, Cinthol, Godrej No.1, Godrej Expert, Aer, Fab, Spic, Park Avenue, KamaSutra, Muuchstac', `+${QS.in.g}% / UVG ${QS.in.uvg}%`],
      ['Indonesia', n0(fy26.idRev), `${n1(histM(fy25, 'id'))}% → ${n1(histM(fy26, 'id'))}%`, 'HIT insecticides, Stella air care, shampoo hair colour, baby care', `+${QS.id.g}% (${QS.id.cc}%) / UVG ${QS.id.uvg}%`],
      ['Africa, USA & Middle East', n0(fy26.afRev), `${n1(histM(fy25, 'af'))}% → ${n1(histM(fy26, 'af'))}%`, 'Hair fashion (braids, extensions), wet hair care, Aer air care, Strength of Nature (US)', `+${QS.af.g}% (${QS.af.cc}%) / UVG ${QS.af.uvg}%`],
      ['Latin America & others', n0(fy26.otRev), `${n1(histM(fy25, 'ot'))}% → ${n1(histM(fy26, 'ot'))}%`, 'Hair colour and air care in Argentina, Chile; SAARC', `+${QS.ot.g}% (${QS.ot.cc}%)`],
    ], source: 'AR FY25-26 note 51 (FY25 restated); Q1FY27 deck (7-Aug-2026); brand list from GCPL decks' } },
    { callout: '**So what:** GCPL is an Indian staples company with a large, volatile emerging-markets tail. India earns most of the profit; Indonesia is profitable but went backwards for two years; Africa was restructured (East Africa sold, ₹1,391 cr written off in FY24) and is now growing fast in rupees partly because African currencies strengthened against a weak rupee. The stock is valued on the India story, but ~40% of revenue is translated from currencies that can move 20-30% in a year.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: an acquisitive past (Indonesia, Africa, Latin America), a 2024 reset in Africa and the family split, and a CEO change in Aug-2026',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions that change the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['Before FY21', 'Acquisitions abroad built businesses in Indonesia, Africa (hair), the US (Strength of Nature) and Latin America (Argentina, Chile)', 'The ~40% international business and most of the goodwill (Mar-25: Indonesia ₹1,838 cr, Africa incl. SON ₹2,169 cr, Argentina ₹357 cr, India ₹569 cr)'],
      ['18-Oct-2021', 'Sudhir Sitapati becomes MD & CEO', 'Strategy of category development, portfolio transformation, cost simplification'],
      ['8-May-2023', 'FMCG business of Raymond Consumer Care bought for ₹2,825 cr cash (slump sale)', `₹${n0(466)} cr revenue in the first 11 months; ₹87.83 cr stamp duty and costs in FY24 exceptional items; net cash used`],
      ['Q4FY24', 'Africa strategy reset: impairment of goodwill and brands; East Africa (Tanzania) and the Kenya dry-hair business sold (26-Mar-2024)', '₹2,476.86 cr exceptional loss, not tax-deductible; FY24 reported EPS −₹5.48; Africa revenue falls in FY25'],
      ['30-Apr-2024 to 27-Dec-2024', 'Godrej family realignment; Jamshyd Godrej and Smita Godrej Crishna branches reclassified from promoter to public', 'Promoter holding 63.0% → 53.0%; GCPL stays with the Adi/Nadir Godrej branch'],
      ['FY25', 'MAT credit derecognised and deferred-tax charge; Mozambique and Chile supply-chain restructuring', 'Tax rate 31%; ₹63 cr exceptional items'],
      ['10-Nov-2025', 'Muuchstac (men\'s face wash, digital-first) bought for ~₹428 cr (₹289 cr upfront)', '~₹78 cr annual revenue; brand ₹375 cr on the balance sheet'],
      ['Q4FY26', 'Revenue presentation changed (ICAI EAC opinion, Feb-2026): promotional spends netted from revenue; FY25 restated', `FY25 revenue −₹${n0(C.fy26.restatementFy25)} cr (~2.6%); EBITDA and profit unchanged; margins ~0.5pp higher`],
      ['10/11-Aug-2026', 'Sudhir Sitapati resigns; Aasif Malbari (CFO, Africa President) becomes MD & CEO; Vishal Kedia interim CFO', 'Stock −10% on 12-Aug; India CEO and Global CFO to be hired; guidance unchanged'],
    ], source: 'AR FY24-FY26; GCPL filings and decks; NSE/BSE reclassification filings (2024); Aug-11-2026 call transcript' } },
    { callout: '**Why it matters for valuation:** none of these actions changed the share count (all cash deals), so the P/E history needs no price restatement. But FY24 reported EPS was negative because of the Africa write-offs, which would make FY24 a "trough year" under the house rule and remove a year of history. We therefore use EPS before exceptional items (FY24 ₹18.7, flat on FY25) for the multiple; the reported-EPS median is a sensitivity. East Africa\'s exit removed loss-making revenue, so FY25-26 are cleaner than FY24.' },
  ],
};

const PS = X.SET.map(s => X.P[s]).filter(p => p && p.revenue).sort((a, c) => c.mcapCr - a.mcapCr);
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian FMCG: a policy-led recovery in FY26, an oil shock in 2026, and a sector that trades ~27% below its five-year P/E',
  blocks: [
    { p: `Indian consumer staples had two weak years (FY24-25: food inflation, slow urban demand, price cuts as commodities fell), then a policy push in FY26: income-tax cuts, repo cuts to 5.25% and GST 2.0 from 22-Sep-2025, which moved soaps, shampoos and most personal-care items to 5%; GCPL's Q2FY26 was hit by the GST transition (India UVG 3%) before recovering to 8-9%. From Mar-2026 the West Asia war lifted crude to ~$100 and trebled the price of middle distillates. GCPL is the FMCG company most exposed to that basket: it is the largest FMCG user of LPG (aerosol propellant) and kerosene (insecticide solvents) and a large user of LABSA (detergents). A below-normal monsoon (El Nino) is the next test: it hurts mosquito season in India's H1 but tends to help Indonesia and India's winter.` },
    { p: 'GCPL\'s categories are low in usage rather than in penetration: household insecticides reach ~80% of homes but daily use is low and illegal incense sticks took share for a decade; two-thirds of hair-colour users still use powder formats; liquid detergent, toilet cleaner (~₹3,000 cr, double-digit growth) and liquid dishwash (₹2,500-3,000 cr, mid-teens penetration) are early. Digital-first brands and quick commerce lower entry barriers in face wash and deodorants, which is why GCPL bought Muuchstac.' },
    { exhibit: { type: 'table', title: `Listed FMCG peers at the ${X.ASOF_TXT} close (trailing)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median P/E', 'ROE'], rows: [
      ['**Godrej Consumer**', n0(X.P.GODREJCP.mcapCr), n0(X.P.GODREJCP.revenue), X.P.GODREJCP.ebitdaMargin + '%', `${n1(X.P.GODREJCP.pe)} (Screener)`, X.pc(X.derate.GODREJCP), X.P.GODREJCP.roe + '%'],
      ...PS.map(p => [X.shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), X.pc(X.derate[p.symbol]), p.roe + '%']),
      [`${X.shortName('NESTLEIND')} (excluded from the set)`, n0(X.P.NESTLEIND.mcapCr), n0(X.P.NESTLEIND.revenue), X.P.NESTLEIND.ebitdaMargin + '%', n1(X.P.NESTLEIND.pe), '–', X.P.NESTLEIND.roe + '%'],
    ], source: `Screener.in, trailing multiples scaled to the NSE close on ${X.ASOF_TXT} (asof-peers.js); five-year medians Sep-2021 to Sep-2026 (sector-factor.js). GCPL's Screener P/E uses reported trailing EPS; on EPS before exceptional items GCPL trades at ${n1(X.peTtm)}x trailing` } },
    { callout: `**So what:** the whole sector de-rated: the median FMCG-set company trades ${Math.abs(X.SET_FACTOR)}% below its five-year median P/E; GCPL is ${Math.abs(Math.round(X.ownDrScr))}% below on Screener's series and ${Math.abs(Math.round(X.ownDr))}% below its forward median on our basis. The market stopped paying 55-60x for mid-single-digit earnings growth; GCPL's extra discount reflects the CEO exit and its exposure to crude derivatives.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do the tailwinds reach GCPL? GST and rural demand helped volumes, currencies flatter Africa, but the oil shock hits GCPL harder than peers',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach GCPL?', 'Evidence (to 30-Sep-2026)', 'Verdict'], wide: [2], rows: [
      ['GST 2.0 rate cuts (22-Sep-2025)', 'Volumes yes, after a hit', 'Q2FY26 India UVG 3% (transition); 9% in Q3FY26; soaps "improving affordability post GST"; soap volumes positive in Q1FY27', 'Positive for volume; passed on in price'],
      ['Rural recovery', 'Yes', 'India UVG 5-9% for four of the last five quarters; ₹15 hair-colour crème is now a mass rural product', 'Positive; El Nino a risk for H1 HI'],
      ['African currency strength vs the rupee', 'Yes, in rupee revenue', `GAUM +${Q1.segments.af.g}% in rupees vs +${Q1.segments.af.cc}% in constant currency in Q1FY27; tailwind for "another 4-5 months"; "it hits margins"`, 'Flattering; reverses without warning'],
      ['Premiumisation and new formats', 'Yes', 'Speedboats 8% (FY24) → 17% (Q1FY27) of India sales; body wash, liquid detergent, toilet cleaner, incense sticks', 'Positive; needs media'],
      ['Falling commodity costs', 'No (reversed)', 'Palm up ~10% in early 2026; LPG/kerosene/LABSA trebled in Q1FY27; India cost impact ~6% over plan', 'Headwind in H1FY27'],
      ['Lower interest rates', 'Small positive', 'Net debt ₹727 cr; commercial paper at 5.9-7.45% reprices lower; treasury yields also fall', 'Roughly neutral'],
    ], source: 'Q2FY26-Q1FY27 decks and calls; AR FY26' } },
    { callout: `**Verdict:** the demand tailwinds reach GCPL through volume, but the cost basket is unusually exposed to crude derivatives, and part of FY27's revenue growth is currency translation in Africa. That is why we model revenue +{{F.salesGrowth.0|pct}} but EPS only ~${n1((F.eps[0] / 20.47 - 1) * 100)}% higher in FY27.` },
  ],
};

module.exports = { business, history, industry, tailwind };
