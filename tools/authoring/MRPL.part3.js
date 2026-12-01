// Mangalore Refinery & Petrochemicals report, part 3: the refining engine (GRM, throughput, EBITDA per tonne, sensitivity),
// retail / petrochemicals / projects, competitive-advantage scorecard.
const X = require('./MRPL.ctx');
const { C, D, F, SG, n0, n1, EPT, FYH, bld, eptAvg, ebSep, shares, MULT } = X;
const BU = C.business;
const perDollar = 1050; // ₹ cr EBITDA per US$1/bbl of GRM: PL Manthan (10-Aug-2026) implies ~₹1,100 cr at 17.4 MMT and ₹95/$; ~₹1,000 cr at ₹88/$
const perT100 = Math.round(F.years.map((_, i) => bld[i].vol).reduce((s, v) => s + v, 0) / 3 * 100 / 10); // ₹ cr per ₹100/t

const refining = {
  id: 'refining', nav: 'Refining economics', kicker: 'The refining engine', title: 'Profit = GRM × ~17.5 MMT − ~₹4,000 cr: a US$1/bbl swing is ~₹1,000 cr of EBITDA',
  blocks: [
    { p: `MRPL earns money in one way: buying crude and selling products for more. Three things set that spread. (1) Global product cracks: diesel, jet fuel and petrol are ~80% of its output, so Singapore middle-distillate and gasoline cracks drive the GRM. (2) The crude basket: a complex refinery (Nelson ~${BU.nelson}) can run cheaper heavy and sour grades; MRPL ran 273 grades in FY26 and added Russian, Venezuelan, Angolan and Libyan barrels over the years. (3) Government levies: when cracks spike, the Government taxes product exports (the special additional excise duty, SAED), as it did in 2026. Volume is the fourth lever but a small one: the refinery already runs at 105-120% of nameplate, and planned shutdowns (May-June 2025; the next in Sep-2028) cost ~1 MMT in the year they happen.` },
    { exhibit: { type: 'table', title: 'GRM, throughput and EBITDA per tonne', head: ['', ...FYH, ...F.years], rows: [
      ['Reported GRM (US$/bbl)', ...FYH.map(f => n1(X.yr(f).grm)), 'n.d.', 'n.d.', 'n.d.'],
      ['Crude throughput (MMT)', ...FYH.map(f => n1(X.yr(f).throughput)), ...bld.map(r => n1(r.vol))],
      ['EBITDA (₹ cr, Screener basis)', ...FYH.map(f => n0(X.yr(f).refEbitda)), ...bld.map(r => n0(r.ebitda))],
      { hl: true, cells: ['**EBITDA per tonne (₹)**', ...FYH.map(f => `**${n0(EPT[f])}**`), ...bld.map(r => `**${n0(r.ept)}**`)] },
      ['Net sales per tonne (₹)', ...FYH.map(f => n0(X.yr(f).refRev * 10 / X.yr(f).throughput)), ...bld.map(r => n0(r.real))],
    ], source: 'AR FY26 (GRM); company releases via PL (throughput); Screener.in; GAM estimates FY27-29E. MRPL stopped reporting GRM in Q3FY26; we forecast EBITDA per tonne instead.' } },
    { pair: [
      { type: 'column', title: `EBITDA per tonne: ₹1,270 (FY25) to ₹4,730 (FY24); we use ₹3,300-3,400`, unit: 'EBITDA per tonne of throughput (₹)', x: [...FYH, ...F.years], series: [{ name: '₹ per tonne', values: [...FYH.map(f => EPT[f]), ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; company releases via PL; GAM estimates' },
      { type: 'line', title: 'Quarterly EBITDA: ₹2,785 cr in Q3FY26, ₹1,318 cr in Q1FY27', unit: 'EBITDA (₹ crore)', x: X.M.quarterly.labels, series: [{ name: 'EBITDA', values: X.M.quarterly.ebitda, fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { exhibit: { type: 'table', title: 'What moves the value (base case, per year)', head: ['Change', 'EBITDA (₹ cr)', 'Value at our multiple (₹/share)'], rows: [
      ['GRM ± US$1/bbl', `± ~${n0(perDollar)}`, `± ~${n0(perDollar * MULT.base / shares)}`],
      ['EBITDA per tonne ± ₹100', `± ~${n0(perT100)}`, `± ~${n0(perT100 * MULT.base / shares)}`],
      ['Throughput ± 1 MMT (at ₹3,400/t)', '± 340', `± ~${n0(340 * MULT.base / shares)}`],
      ['Net debt ± ₹1,000 cr', '–', `∓ ~${n0(1000 / shares)}`],
    ], source: 'GAM Research; PL Manthan (10-Aug-2026) for the GRM sensitivity (17.4 MMT, ₹95/$)' } },
    { callout: `**So what:** at our ${MULT.base}x, one dollar of GRM is worth ~₹${n0(perDollar * MULT.base / shares)} a share on a ₹${n0(X.price)} stock. The price (₹${n0(X.price)}) needs ~₹${n0((X.price * shares + X.ndSep) / MULT.base / 18 * 10)} of EBITDA per tonne on 18 MMT at our multiple, against a FY22-26 average of ₹${n0(eptAvg)}: the market is pricing either a much higher multiple or a lasting step-up in margins.` },
  ],
};

const growth = {
  id: 'growth', nav: 'Retail, petchem & projects', kicker: 'Beyond refining', title: 'Retail, chemicals and SAF: real options, too small to move FY27-29 earnings',
  blocks: [
    { exhibit: { type: 'table', title: 'The non-refining pieces', head: ['Piece', 'Where it stands (30-Sep-2026)', 'Earnings impact', 'Street value'], wide: [1], rows: [
      ['HiQ retail', `${BU.retail.outletsMar26} outlets (85 added in FY26), first in Andhra Pradesh; 500 in ~3 years, ~1,000 in ~5 years; Devangonthi terminal; depots at Hosur, Hindupur, Kasaragod`, `${BU.retail.msHsdSoldFY26ML} million litres in FY26 (~2% of output); in our capex (~₹500 cr a year extra), not separately in EBITDA`, 'Elara ~₹33/share (500 outlets, ₹6/litre margin, 8x)'],
      ['Polypropylene (440 KTPA)', `${n0(BU.productionFY26.pp * 1000)} kt produced in FY26; new grades; warehousing in Gujarat and Madhya Pradesh`, 'Inside EBITDA; not disclosed separately', '–'],
      ['Aromatics (ex-OMPL)', 'Paraxylene and benzene; pipelines rerouted to jetties 10/11 (Jul-2026)', 'Inside EBITDA; paraxylene output not disclosed', '–'],
      ['Phase IV "crude to chemicals"', '₹30,000-40,000 cr plant reported; ~850 acres being acquired; objects clause widened at the Aug-2026 AGM; not sanctioned', 'None in our forecasts', 'PL ₹23/share option (150 ktpa chemical, 15x, 50% discount)'],
      ['Iso-butyl benzene (IBB)', '200 TPA demo plant, own patented process; mechanically complete Dec-2025', 'Negligible', 'Elara: option'],
      ['Bio-ATF / SAF', '20 KLPD demo unit (₹364 cr) for Jan-2027; ISCC CORSIA certified for co-processing', 'Negligible', '–'],
      ['Green hydrogen', '500 TPA, ₹56 cr, Mar-2027', 'Negligible', '–'],
    ], source: 'AR FY26; Q3FY26 call; PL (16-Jul-2026); Elara (19-Jan-2026); HDFC Securities (8-Feb-2026); results coverage (15-Jul-2026)' } },
    { p: `Management's plan is sensible for a refiner whose domestic customers are its competitors: own more of the route to the motorist. But the arithmetic is slow. Illustratively, 1,000 outlets selling ~4,000 litres a day would move ~1.1 million tonnes a year, under a tenth of output, and each outlet costs ₹1.5-6 cr (Q3FY26 call). We include the capex but no extra margin; the street's ₹23-33 a share for chemicals and retail are shown as sensitivity rows, not in our target.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A good refinery in a good place; no moat',
  blocks: [
    { verdicts: [
      ['Asset quality', 'Good', 'Nelson ~11.7; hydrocracker and coker; diesel-heavy slate; runs 105-120% of capacity; 116+ crude grades processed.', 'Earns a better GRM than simple refineries in most years.'],
      ['Location and logistics', 'Good', 'Port next door (13 VLCCs in FY26), ISPRL caverns leased, product pipeline to Bengaluru, ATF pipeline to the airport authorised.', 'Lower freight and inventory costs; export flexibility.'],
      ['Pricing power', 'None', 'Products priced off Singapore; windfall duties when cracks spike; domestic customers are the PSU marketers.', 'Margins are taken, not set.'],
      ['Scale', 'Weak', 'One 15 MMTPA site vs IOC/BPCL/Reliance multi-refinery groups; no expansion sanctioned.', 'A shutdown or outage hits the whole company.'],
      ['Parentage', 'Mixed', 'ONGC supplies crude credit support (US$500 mn guarantee to Aramco) and HPCL is a customer; but the parent group also decides capital allocation and board appointments.', 'Lower funding risk; weaker minority protection.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Choice (16-Jul-2026); Sahi (9-Sep-2026); GAM Research' },
    { callout: `**Verdict:** ${D.moat}` },
  ],
};

module.exports = { refining, growth, moat };
