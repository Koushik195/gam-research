// Pfizer Ltd report, part 3: business-unit chapters (vaccines, internal medicine, hospitals and launches), dealings with the
// parent (Minipress XL, Upjohn, Cipla, service income), price control, competitive advantage scorecard.
const X = require('./PFIZER.ctx');
const { C, n0, n1, FY26, MP, mpShare, lumpSum, lumpPs, SHARES, price, BL, build, YRS } = X;
const RP = C.relatedParty;
const mpRev = BL.base.minipress, mpEbitdaGuess = mpRev * 0.45;

const vaccines = {
  id: 'vaccines', nav: 'Vaccines', kicker: 'Business unit', title: 'Vaccines: Prevenar 13 is mature and flat; Prevenar 20 for adults is the best launch in years',
  blocks: [
    { p: 'Pfizer\'s vaccine business is the pneumococcal franchise. Prevenar 13 (children) holds 52% of units and 60% of value in its market (IQVIA MAT Mar-26), but its IQVIA sales fell 4.2% to ₹383 cr in MAT Jun-26 and were flat in Q1FY27, as cheaper vaccines and government programmes cover more children. Prevenar 20, launched for adults in Aug-2025, reached a 12.1% value share by Mar-26, ₹116 cr of IQVIA sales in its first eleven months and ~₹39 cr in Q1FY27 alone (ICICI Direct); the AR calls it one of India\'s top two new pharmaceutical launches. Vaccines as a whole grew 24.9% (MAT Jun-26) to ₹500 cr, 15% of Pfizer\'s IQVIA sales.' },
    { pair: [
      { type: 'column', title: 'Pneumococcal vaccines: Prevenar 20 adds ₹116 cr in year one', unit: 'IQVIA sales (₹ crore, MAT June)', x: ['Jun-23', 'Jun-24', 'Jun-25', 'Jun-26'], series: [{ name: 'Prevenar 13', values: [290, 346, 400, 383], fmt: 'num' }, { name: 'Prevenar 20', values: [0, 0, 0, 116], fmt: 'num' }], labels: 'all', source: 'IQVIA via ICICI Direct (29-Jul-2026)' },
      { type: 'column', title: 'Growth by therapy: hospitals and vaccines lead, vitamins and women\'s health shrink', unit: 'IQVIA growth, MAT Jun-26 (%)', x: ['Anti-infectives', 'Oncology/immunology', 'Vaccines', 'Cardiac', 'Hormones', 'Gastro', 'Vitamins', 'Gynaecology', 'CNS'], series: [{ name: 'Growth', values: [69.6, 51.1, 24.9, 10.7, 4.7, 1.8, -1.7, -6.5, -12.7], fmt: 'pct' }], labels: 'all', source: 'IQVIA via ICICI Direct (29-Jul-2026)' },
    ] },
  ],
};

const internal = {
  id: 'internal', nav: 'Internal medicine', kicker: 'Business unit', title: 'Internal medicine: Eliquis grows 20-30%, the legacy brands shrink, and Minipress XL is gone',
  blocks: [
    { p: 'Internal Medicine is the largest unit: cardiovascular (Eliquis, Minipress XL until Sep-2026), vitamins (Becosules), gastro (Gelusil, Mucaine), women\'s health (Folvite, Ovral L), pain (Dolonex) and CNS (Ativan, Nurtec ODT). Eliquis, Pfizer Inc\'s anticoagulant, is the growth engine: #1 novel oral anticoagulant with a 37% share, +30% in FY26 (AR) and +29% in Q1FY27. The rest is old: Becosules (₹301 cr, −2.1%), Mucaine (₹177 cr, +4.3%), Gelusil (₹121 cr, −1.6%); all brands outside the top ten grew 5.5% in MAT Jun-26 and 0.1% a year over three years. Four legacy brands (Corex Dx, Corex LS, Dolonex, Neksium) are now sold by Cipla under a five-year exclusive supply and marketing agreement from Dec-2025; Pfizer makes and supplies them, so it books supply revenue instead of sales to distributors and no longer pays the field force.' },
    { exhibit: { type: 'table', title: 'Minipress XL: what the discontinuation costs (our estimates)', head: ['', 'Value', 'Basis'], wide: [2], rows: [
      ['IQVIA sales, MAT Jun-26 / Jul-26', `₹${n1(MP.iqviaMatJun26)} cr / ₹${n1(MP.iqviaMatJul26)} cr`, 'ICICI Direct exhibit 1 / Medical Dialogues (8-Sep-2026); −5.6% YoY'],
      ['Estimated FY26 revenue to Pfizer Ltd', `~₹${n0(mpRev)} cr (${n1(mpShare)}% of revenue)`, 'IQVIA value × 0.72 (sale of products ₹2,377 cr ÷ IQVIA sales ₹3,324 cr); GAM estimate'],
      ['Revenue in our FY27E / FY28E', `₹${n0(build.minipress[0])} cr / ₹0`, '159 days to 6-Sep-2026 in FY27E'],
      ['Illustrative EBITDA lost a full year', `~₹${n0(mpEbitdaGuess)} cr`, 'If the brand earned ~45% (no promotion; imported): illustration only, not disclosed'],
      ['Lump sum from Pfizer Inc', `US$13.9 mn ≈ ₹${n1(lumpSum)} cr (~₹${n0(lumpPs)} a share before tax)`, 'Booked as a one-off; not in our EPS or target'],
      ['Price paid by Novartis India to Pfizer Inc for the trademarks', '₹1,250 cr', 'Medical Dialogues (8-Sep-2026); goes to the parent, not the listed company'],
    ], source: 'Medical Dialogues and Business Today (8-Sep-2026); ICICI Direct (29-Jul-2026); GAM Research' } },
    { callout: `**So what:** the lump sum is ~${n1(lumpSum / mpRev)}x one year's revenue of the brand, while Novartis paid ~${n1(1250 / MP.iqviaMatJun26)}x its IQVIA sales for the trademarks. The difference went to Pfizer Inc. This is our reading, not a finding of wrongdoing: the trademarks belonged to Pfizer Inc and Pfizer Products Inc, and Pfizer Ltd sold the brand under a licence. But it shows what minorities own: a distribution right, revocable by the parent.` },
  ],
};

const hospitals = {
  id: 'hospitals', nav: 'Hospitals & launches', kicker: 'Business unit', title: 'Hospitals and launches: anti-infectives +70%, Emblaveo and Nurtec added; the parent decides what comes next',
  blocks: [
    { p: 'The Hospitals unit sells critical-care antibiotics: Magnex (₹210 cr, +122% as supply recovered from ₹30 cr in MAT Jun-24), Meronem (₹140 cr, +48%), Zavicefta (₹131 cr, +22%, 42% of its market) and, from Oct-2025, Emblaveo (aztreonam-avibactam for multidrug-resistant infections). Anti-infectives are now Pfizer\'s largest therapy (₹585 cr, +69.6%). Inflammation & Immunology sells Enbrel and Betrecep (6th in an 85-brand market). FY26 brought three launches, Prevenar 20, Emblaveo and Nurtec ODT; Pfizer gives no pipeline list, and ICICI Direct names "parent pushing new products via unlisted entity" as a key risk.' },
    { exhibit: { type: 'table', title: 'Launches and growth products (IQVIA, ₹ crore)', head: ['Product', 'Launched / role', 'MAT Jun-25', 'MAT Jun-26', 'Growth'], rows: [
      ['Eliquis', 'Anticoagulant', '212', '258', '+21.5%'], ['Magnex', 'Hospital antibiotic', '95', '210', '+122%'], ['Meronem', 'Hospital antibiotic', '95', '140', '+47.8%'],
      ['Zavicefta', 'Hospital antibiotic', '108', '131', '+21.6%'], ['Prevenar 20', 'Adult vaccine, Aug-2025', '–', '116', 'new'], ['Emblaveo', 'ICU antibiotic, Oct-2025', 'n.d.', 'n.d.', '–'], ['Nurtec ODT', 'Migraine, Nov-2025', 'n.d.', 'n.d.', '–'],
    ], source: 'IQVIA via ICICI Direct (29-Jul-2026); AR FY26; Business Standard (17-Nov-2025). n.d. = not disclosed' } },
  ],
};

const parent = {
  id: 'parent', nav: 'Dealings with the parent', kicker: 'Related parties', title: 'Dealings with the parent: it supplies a quarter of revenue, pays for services, takes 64% of dividends, and decides the portfolio',
  blocks: [
    { exhibit: { type: 'table', title: 'Related-party flows with Pfizer group companies (₹ crore)', head: ['', 'FY25', 'FY26', 'Comment'], wide: [3], rows: [
      ['Purchases of finished goods (Pfizer Service Company BVBA)', n0(RP.fy25.purchasesStockInTrade), n0(RP.fy26.purchasesStockInTrade), '21% of FY26 revenue; prices set inside the group'],
      ['Purchases of raw and bulk materials', n0(RP.fy25.purchasesRawBulk), n0(RP.fy26.purchasesRawBulk), ''],
      ['Service income from group companies', n0(RP.fy25.serviceIncome), n0(RP.fy26.serviceIncome), '5.6% of revenue at ~100% margin; −7% in FY26'],
      ['Dividends paid to promoter companies', n0(RP.fy25.dividendToPromoters), n0(RP.fy26.dividendToPromoters), 'FY26 includes the FY25 specials'],
      ['Royalty or trademark fees', '–', '–', 'None disclosed'],
    ], source: 'AR FY26 note 37 (related-party transactions)' } },
    { bullets: [
      '**What the parent gives:** patented products (Eliquis, Zavicefta, Prevenar 20, Emblaveo, Nurtec), supply, brands without a disclosed royalty, and ₹142 cr a year of service income.',
      `**What the parent takes or redirects:** the Upjohn brands (FY23, ₹180 cr consideration), Minipress XL (Sep-2026, US$13.9 mn to Pfizer Ltd against ₹1,250 cr to Pfizer Inc for the trademarks), and products routed to unlisted Pfizer companies in India (Dalacin C sat with Pfizer Products India Pvt Ltd before the Cipla deal).`,
      '**Disclosure:** no earnings calls since Aug-2020, no brand or unit revenue, no pipeline list. Minorities learn of portfolio changes from stock-exchange filings.',
    ] },
    { callout: '**Our view:** the listed company is a distributor and brand manager for Pfizer Inc in India, and a good one (36-38% EBITDA margin). The risk is not that the parent extracts cash through fees (there is no royalty), but that it can move products in or out for global reasons, and when it moves them out the listed company is paid little. That risk is why the market pays ~20x forward earnings, not 30x.' },
  ],
};

const pricing = {
  id: 'pricing', nav: 'Price control', kicker: 'Regulation', title: 'Price control: old DPCO disputes, ceiling prices on essential molecules, and annual increases tied to inflation',
  blocks: [
    { p: 'Medicines on the National List of Essential Medicines carry ceiling prices set by the National Pharmaceutical Pricing Authority (NPPA), raised each April in line with wholesale inflation; other brands may raise prices ~10% a year. Several of Pfizer\'s legacy molecules (folic acid, B-complex, antacids, older antibiotics) sit in or near the list, which is why the old brands grow by price only modestly. Pfizer and the companies merged into it (Parke-Davis, Pharmacia, Wyeth) face pricing demands under DPCO 1979, 1987, 1995 and 2013 (alleged differential prices on bulk drugs, product categorisation, delayed price cuts); the company disputes them in court, has provided for some and deposited money under court orders (AR FY26 note 38a). The auditor lists these litigations as a key audit matter. We found no NPPA action on Pfizer products dated in 2026 up to 30-Sep.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: brand trust and the Pfizer pipeline are real, but both are on loan from the parent',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: [
      ['Brands prescribed by name', 'MEDIUM', 'Becosules, Gelusil, Mucaine, Folvite are decades old and still large, but shrinking 2-6% a year'],
      ['Patented and hard-to-copy products', 'MEDIUM', 'Prevenar (60% value share), Eliquis (#1 NOAC, 37%), Zavicefta (42%); patent terms in India not disclosed'],
      ['Access to the parent\'s pipeline', 'LOW-MEDIUM', 'Three launches in FY26, but at the parent\'s discretion; two portfolio exits in four years'],
      ['Scale and reach', 'LOW', 'IQVIA sales ₹3,324 cr; 1,244 employees; legacy brands handed to Cipla and GoApptiv for reach'],
      ['Cost position', 'MEDIUM', '36-38% EBITDA margin; imports priced inside the group'],
    ], source: 'IQVIA via ICICI Direct (29-Jul-2026); AR FY26; GAM Research' } },
    { callout: '**Verdict: a narrow moat that the shareholder does not own.** The franchise earns high returns because doctors trust Pfizer\'s brands and Pfizer Inc supplies patented products. Both depend on the parent\'s choices, and the record (Upjohn, Minipress XL) shows the parent will move products out when it suits its global plans. We score competitive position AMBER.' },
  ],
};

module.exports = { vaccines, internal, hospitals, parent, pricing, moat };
