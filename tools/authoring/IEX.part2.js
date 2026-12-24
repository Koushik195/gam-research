// IEX report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./IEX.ctx');
const { C, D, A, b, n0, n1, Q1, FY26, SA } = X;
const P = C.profile, I = D.industry, V26 = C.segVolumes.FY26, V25 = C.segVolumes.FY25;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A toll of ~4 paise on every unit of electricity traded on India\'s main power exchange',
  blocks: [
    { p: `IEX runs an electronic market where electricity is bought and sold for delivery from the next 15 minutes to a few months ahead. Sellers (generators with spare power, state utilities with a surplus) and buyers (state distribution companies, factories on open access, traders) bid prices and quantities; IEX's engine clears each 15-minute block at one price, collects money from buyers and pays sellers, guaranteeing settlement with members' margins. It never owns the power. It charges a fee on each unit matched, capped by the regulator (CERC) at 2 paise a side, plus annual subscriptions. In FY26 it traded **${FY26.volumeBu} BU of electricity (+${FY26.volumeGrowth}%)** and ${FY26.recLakh} lakh renewable energy certificates, and its operating revenue came to **${SA.at(-1).paise} paise per unit** of electricity (all revenue ÷ electricity units). It has ${P.participants} registered participants and, by management's count, 80-85% of power-exchange volume.` },
    { pair: [
      { type: 'hbar', title: 'Where FY26 volume came from', unit: 'Electricity traded on IEX (BU)', x: ['Day-Ahead (incl. HP-DAM)', 'Real-Time', 'Term-Ahead (incl. contingency)', 'Green (G-DAM, G-TAM)'], series: [{ name: 'FY25', values: [V25.dam, V25.rtm, V25.tam, V25.green], fmt: 'n1' }, { name: 'FY26', values: [V26.dam, V26.rtm, V26.tam, V26.green], fmt: 'n1' }], labels: 'all', source: 'AR FY26 p.44' },
      { type: 'column', title: 'Real-Time Market: +41% in FY26, now 41% of Q1 volume', unit: 'RTM volume (BU)', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'RTM', values: [24.2, 30.1, 38.9, 54.9, 13.0, 16.0], fmt: 'n1' }], labels: 'all', source: 'Analyst-meet deck p.12 (24-Jul-2026); PL 25-Jul-2026' },
    ] },
    { callout: `**What the group adds.** Indian Gas Exchange (IGX, 47.28% owned, an associate) traded 76.8 mn MMBtu of gas in FY26 and earned ₹42 cr (IEX's share ₹${n1(FY26.associateShare)} cr); International Carbon Exchange (a subsidiary) issues international renewable certificates and earned ₹5 cr; Indian Coal Exchange was set up in 2026 after the government notified Coal Exchange Rules on 4-Jun-2026. None of them is yet a material share of profit (meet deck p.40; AR FY26).` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From India\'s first power exchange to a regulatory fight over its own order book',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'AR FY26; analyst-meet deck (24-Jul-2026); PL (25-Jul-2026); Business Today (16-Oct-2025); Screener.in' } },
    { p: `**Effect on the numbers.** The bonus issue in FY22 tripled the share count (equity capital ₹30 cr to ₹90 cr); every per-share figure here, including prices, is on the post-bonus basis. The FY23 buyback cut shares slightly (89.17 cr issued at Mar-26). IGX moved from subsidiary to associate on 17-Jan-2022, so from FY22 its revenue and costs leave the consolidated lines and only IEX's share of its profit sits in other income; before that the effect was small. FY26 EPS ₹${n1(A.eps[b])}.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `The short-term power market reached ${I.shortTermMarketBu} BU in FY26 (+${Math.round((I.shortTermMarketBu / I.shortTermMarketPrevBu - 1) * 100)}%), ${I.shortTermShareOfGen}% of generation; exchanges carry ${I.exchangeShareOfShortTerm}% of it`,
  blocks: [
    { p: `Most of India's electricity is sold under 20-25-year power purchase agreements between generators and state utilities. The short-term market is the flexible remainder: ${I.shortTermMarketBu} BU in FY26 against ${I.shortTermMarketPrevBu} BU in FY25, ${I.shortTermShareOfGen}% of the ${n0(I.generationBu)} BU generated. Power exchanges carried ${I.exchangeShareOfShortTerm}% of it, bilateral deals through traders ${I.bilateralShare}% and the grid's deviation settlement ${I.dsmShare}% (CERC data in AR FY26 p.43). Demand itself barely grew in FY26 (consumption ${n0(I.consumptionBu)} BU, +${I.consumptionGrowth}%, after an early monsoon), but cheap solar at midday and the need to balance it every 15 minutes pushed more trade onto exchanges: the Day-Ahead price fell 14% to ₹${FY26.damMcp}/unit and the Real-Time price 16% to ₹${FY26.rtmMcp}, which drew buyers off expensive contracted power. Three exchanges hold licences: IEX, Power Exchange India (PXIL, owned by NSE, NCDEX and others) and Hindustan Power Exchange (HPX, backed by PTC, BSE and ICICI Bank); neither rival is listed.` },
    { exhibit: { type: 'table', title: 'Regulatory calendar: market coupling (dated events to 30-Sep-2026)', head: ['Date', 'What happened', 'Source wording'], wide: [1, 2], rows: C.coupling.filter(r => r.wording).map(r => [X.shortDate(r.date), r.event, `"${r.wording}"`]), source: 'Analyst-meet deck pp.24-25 (24-Jul-2026); JM (6-Jan-2026); Business Standard / Business Today (16-Oct-2025); Sahi (3-Aug-2026, secondary)' } },
    { callout: '**Status on 30-Sep-2026 (our reading).** The draft regulations naming Grid India as the coupling operator had been heard (10-Jun-2026) but we found no final notification by 30-Sep-2026; the Supreme Court had declined an interim stay (27-Jul-2026, as reported) and CERC told it the rules would come "shortly". Once notified, Grid India has six months to write the procedure, then testing. So coupling of the Day-Ahead Market looks like an FY28-FY29 event (PL: FY28-29 base case; JM: not before Dec-2027), not a FY27 one.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the power-market boom reach IEX? Yes in volume; not in price, and its share is now a regulator\'s decision',
  blocks: [
    { exhibit: { type: 'table', title: 'Industry tailwind vs what IEX captured (FY26)', head: ['Measure', 'Market', 'IEX', 'Verdict'], rows: [
      ['Short-term market / exchange volume', `${I.shortTermMarketBu} BU (+${Math.round((I.shortTermMarketBu / I.shortTermMarketPrevBu - 1) * 100)}%)`, `${FY26.volumeBu} BU (+${FY26.volumeGrowth}%)`, 'Captured, a little behind the market'],
      ['Real-time trade (renewables balancing)', 'Fastest-growing segment', 'RTM 54.9 BU, +41%', 'Ahead: IEX is where RTM liquidity sits'],
      ['Green power', 'RE generation: solar +24%, wind +28% (AR)', 'Green market 10.8 BU, +23%', 'Captured'],
      ['Certificates (RECs)', 'Sell bids collapsed in FY27', 'RECs -81% in Q1FY27, -86.6% in August', 'Headwind to revenue per unit'],
      ['Price per unit traded', 'Fee capped at 2 paise a side', `${SA.at(-2).paise} → ${SA.at(-1).paise} paise (FY25 → FY26); ${X.SQ.at(-1).paise} in Q1FY27`, 'No pricing power; drifting down'],
    ], source: 'AR FY26 pp.43-44; analyst-meet deck p.12; PL 25-Jul-2026; IEX August volume filing (3-Sep-2026); GAM arithmetic' } },
    { callout: '**Verdict: the volume tailwind is real and reaches IEX in full today** (Q1FY27 electricity volume +16%, August +20%), but revenue grows slower than volume (certificates, mix) and the regulator has proposed a change that would let the two small rivals share the same order book. The tailwind is on IEX\'s side; the question is how much of it IEX keeps after coupling (our view).' },
  ],
};

module.exports = { business, history, industry, tailwind };
