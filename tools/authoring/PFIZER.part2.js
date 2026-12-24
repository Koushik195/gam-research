// Pfizer Ltd report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./PFIZER.ctx');
const { C, D, n0, n1, FY26, MP, mpShare } = X;
const RP = C.relatedParty;

const business = {
  id: 'business', nav: 'What Pfizer Ltd does', kicker: 'The business', title: 'What Pfizer Ltd does: sells Pfizer Inc\'s medicines and vaccines in India, two-thirds of them old brands, one-third recent launches',
  blocks: [
    { p: `Pfizer Ltd is the Indian listed arm of Pfizer Inc (63.92%). It sells branded prescription medicines and vaccines to Indian doctors, hospitals and chemists, and nothing abroad of note. FY26 revenue was ₹${n0(FY26.revenue)} cr: ₹${n0(FY26.saleOfProducts)} cr from products and ₹${n0(FY26.saleOfServices)} cr of service income from Pfizer group companies (Pfizer Worldwide Services ₹87 cr, Pfizer Products India ₹43 cr and others), which is pure margin for the support work Pfizer Ltd's staff do for the group. It owns one plant (Goa); the rest is made by contract manufacturers or imported: ₹${n0(RP.fy26.purchasesStockInTrade)} cr of finished goods and ₹${n0(RP.fy26.purchasesRawBulk)} cr of bulk materials came from Pfizer Service Company BVBA, Belgium, in FY26, about 23% of revenue. It runs four business units: Internal Medicine (Eliquis, Becosules, Gelusil, Mucaine, Folvite, Ovral L, Nurtec), Vaccines (Prevenar 13 for children, Prevenar 20 for adults), Hospitals (Magnex, Meronem, Zavicefta, Emblaveo) and Inflammation & Immunology (Enbrel, Betrecep).` },
    { exhibit: { type: 'table', title: 'The ten biggest brands (IQVIA secondary sales, ₹ crore, MAT June)', head: ['Brand', 'Therapy', 'Jun-24', 'Jun-25', 'Jun-26', 'Growth', 'Comment'], wide: [6], rows: [
      ['Prevenar 13', 'Vaccines (children)', '346', '400', '383', '−4.2%', '60% value share; flat in Q1FY27'],
      ['Becosules', 'Vitamins', '318', '308', '301', '−2.1%', 'A 1960s B-complex; >75% of its franchise'],
      ['Eliquis', 'Anticoagulant', '162', '212', '258', '+21.5%', '#1 NOAC, 37% share; +29% in Q1FY27'],
      ['Minipress XL', 'Blood pressure', '226', '247', '233', '−5.6%', 'Discontinued from 7-Sep-2026'],
      ['Magnex', 'Hospital antibiotic', '30', '95', '210', '+122%', 'Supply restored after a disruption'],
      ['Mucaine', 'Antacid', '173', '170', '177', '+4.3%', 'Legacy'],
      ['Meronem', 'Hospital antibiotic', '66', '95', '140', '+47.8%', 'Hospitals'],
      ['Zavicefta', 'Hospital antibiotic', '97', '108', '131', '+21.6%', '42% share of its market'],
      ['Gelusil MPS', 'Antacid', '131', '123', '121', '−1.6%', 'Legacy'],
      ['Prevenar 20', 'Vaccines (adults)', '–', '–', '116', 'new', 'Launched Aug-2025; 12.1% value share'],
      { hl: true, cells: ['**Top ten**', '', '**1,548**', '**1,757**', '**2,071**', '**+17.9%**', '62% of IQVIA sales of ₹3,324 cr'] },
    ], source: 'IQVIA via ICICI Direct Q1FY27 note (29-Jul-2026), exhibit 1; AR FY26 (market shares, MAT Mar-26). IQVIA values are chemist-level secondary sales, not Pfizer\'s revenue' } },
    { callout: `**So what:** the business has two halves. Old brands (Becosules, Gelusil, Mucaine, Prevenar 13, Minipress XL until Sep-2026) are large and shrinking 2-6% a year. Products the parent has brought in over the last five years (Eliquis, Zavicefta, Meronem's new supply, Prevenar 20, Emblaveo, Nurtec) grow 20-50%. Which products the listed company gets, and keeps, is decided by Pfizer Inc. Minipress XL alone was ~${n1(mpShare)}% of FY26 revenue on our estimate.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: brands in, brands out; every big corporate action was decided by the parent',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: [
      ['1950', 'Pfizer starts in India; listed on Indian exchanges', 'One of the oldest MNC drug franchises in India'],
      ['FY15', 'Wyeth Ltd (Pfizer Inc\'s other Indian listed company) amalgamated with Pfizer Ltd', 'Wyeth\'s brands came in; ₹527 cr of goodwill still on the books; 4.57 cr shares since'],
      ['FY20-21', 'Dividend of ₹330 a share for FY20 (₹1,510 cr)', 'Cash and bank fell from ₹2,220 cr to ₹1,115 cr'],
      ['Aug-2022 (FY23)', 'Upjohn business (Lyrica, Viagra, Celebrex, Amlogard, Daxid, Dilantin) transferred to Mylan for ₹180.48 cr, following Pfizer Inc\'s global Viatris deal', 'Gain ₹188.92 cr; revenue −7% in FY23 and −10% in FY24'],
      ['FY25', 'Thane leasehold land and building assigned to Zoetis for ₹264.40 cr', 'Exceptional gain ₹172.81 cr; ₹130 a share of specials (incl. the 75th-year special)'],
      ['Aug-2025 to Nov-2025', 'Prevenar 20 (adults), Emblaveo and Nurtec ODT launched', 'Prevenar 20 ₹116 cr in its first year (IQVIA)'],
      ['Dec-2025', 'Five-year exclusive supply and marketing deal: Cipla sells Corex Dx, Corex LS, Dolonex, Neksium (and Dalacin C from Pfizer Products India)', 'Field-force separation cost ₹41.73 cr (FY26 exceptional); employee cost −14% in Q1FY27'],
      ['7-Sep-2026', `Minipress XL discontinued after Pfizer Inc ended global manufacturing; Pfizer Ltd receives US$13.9 mn (~₹${n0(X.lumpSum)} cr) from Pfizer Inc; Pfizer Inc sells the Minipress trademarks to Novartis India for ₹1,250 cr the same day`, `Loses ~${n1(mpShare)}% of revenue (our estimate); stock −6% on 8-Sep`],
    ], source: 'AR FY24 note 43, AR FY26 notes 36 and 44; Medical Dialogues (20-Dec-2025, 8-Sep-2026); Business Today (8-Sep-2026)' } },
    { callout: '**Pattern:** the listed company has given up two sets of established brands in four years (Upjohn, Minipress XL) because of decisions taken for Pfizer Inc\'s global portfolio, and was paid little for them relative to their sales: ₹180 cr for six Upjohn brands, US$13.9 mn for Minipress XL, against the ₹1,250 cr Novartis India paid Pfizer Inc for the Minipress trademarks. It has also received new launches. Minorities have no say in either direction.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: an ~8%-a-year branded market where price drives growth and trade generics take share',
  blocks: [
    { p: `IQVIA expects the Indian pharmaceutical market to grow at an 8.2% compound rate from 2025 to 2030, to about ₹3,88,800 cr (quoted in Pfizer's AR FY26). In MAT Mar-26 chronic therapies grew 13.6% (heart, diabetes, new anti-obesity drugs) and acute therapies 7.5%, with gastro-intestinal, dermatology and pain slowing; price, not volume, was the main driver. Three forces matter for Pfizer: (1) price control: ceiling prices for medicines on the National List of Essential Medicines, which rise once a year with wholesale inflation; old DPCO demands on Pfizer date back to 1979; (2) trade generics, unbranded copies sold to chemists at high discounts, ~12% of the market by value in 2025 and moving into chronic therapies; (3) new rules on promotion (UCPMP 2024) that limit gifts and samples and favour companies with scientific products. Pfizer's own IQVIA sales grew 12.9% in MAT Jun-26 (74% acute, 26% chronic).` },
    { exhibit: { type: 'table', title: 'Pfizer\'s IQVIA sales by therapy (₹ crore, MAT June)', head: ['Therapy', 'Jun-24', 'Jun-25', 'Jun-26', 'Growth'], rows: [
      ['Anti-infectives', '239', '345', '585', '+69.6%'], ['Cardiac', '429', '506', '560', '+10.7%'], ['Vaccines', '346', '400', '500', '+24.9%'],
      ['Vitamins and minerals', '438', '442', '435', '−1.7%'], ['Gastro-intestinal', '303', '294', '300', '+1.8%'], ['Hormones', '229', '245', '257', '+4.7%'],
      ['Gynaecology', '275', '266', '249', '−6.5%'], ['Oncology / immunology', '103', '96', '146', '+51.1%'], ['Neuro / CNS', '70', '57', '50', '−12.7%'],
      { hl: true, cells: ['**Total IQVIA sales**', '**2,706**', '**2,944**', '**3,324**', '**+12.9%**'] },
    ], source: 'IQVIA via ICICI Direct Q1FY27 note (29-Jul-2026), exhibit 2' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the market\'s growth reaches Pfizer only through new products; the old brands do not ride it',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the sector tailwind reach Pfizer?', head: ['Tailwind', 'Reaches Pfizer?', 'Evidence'], wide: [2], rows: [
      ['Chronic therapies growing ~14%', 'Partly', 'Eliquis +21.5% (MAT Jun-26); cardiac +10.7% overall, but Minipress XL (cardiac) is gone from Sep-2026'],
      ['Adult vaccination', 'Yes', 'Prevenar 20 ₹116 cr in its first year, 12.1% value share'],
      ['Hospital and ICU spending', 'Yes', 'Anti-infectives +69.6% (Magnex, Meronem, Zavicefta, Emblaveo)'],
      ['Price increases', 'Limited', 'Legacy brands with price-controlled molecules; Becosules −2.1%, Gelusil −1.6%'],
      ['Tier-2/3 expansion', 'Through partners', 'Cipla sells five legacy brands; GoApptiv partnership for reach'],
      ['New patented products from the parent', 'At the parent\'s discretion', 'Prevenar 20, Emblaveo, Nurtec came in; Upjohn brands and Minipress XL went out; Dalacin C sat in an unlisted Pfizer company'],
    ], source: 'IQVIA via ICICI Direct (29-Jul-2026); AR FY26; Medical Dialogues (20-Dec-2025, 8-Sep-2026)' } },
    { callout: `**Verdict:** IQVIA sales grew 12.9% to Jun-26, faster than the market, but reported revenue grew 10.4% in FY26 and 8.3% in Q1FY27, and FY27-28 lose Minipress XL. The tailwind reaches Pfizer through what the parent sends; ${D.industry.pfizerIqvia.includes('74:26') ? 'with 74% of sales in acute therapies' : ''}, the old brands behave like slow consumer staples.` },
  ],
};

module.exports = { business, history, industry, tailwind };
