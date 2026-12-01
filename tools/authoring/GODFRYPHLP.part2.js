// Godfrey Phillips report, part 2: what the company does, and history and corporate actions.
const X = require('./GODFRYPHLP.ctx');
const { C, SA, sa, n0, n1, rup, MB, VOL } = X;
const FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const E = C.revenueLines.exports;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Godfrey does: India\'s number-two cigarette maker, Marlboro\'s manufacturer, and a leaf-tobacco exporter',
  blocks: [
    { p: `${rup(C.profile.what)} In FY26 its consolidated revenue was ₹9,121 cr including excise and ₹${n0(sa('FY26').revenue)} cr net of it; gross sales value including GST, cess and excise was ₹18,379 cr. Domestic cigarettes earned ₹${n0(sa('FY26').domCig)} cr net of excise (65%), leaf tobacco and exports ₹${n0(sa('FY26').leaf)} cr (33%) and confectionery, Ferrero distribution and other income ₹${n0(sa('FY26').other)} cr (2%). The company reports one material segment, so it does not split profit between domestic cigarettes and exports.` },
    { pair: [
      { type: 'stacked', title: 'Net revenue by line: domestic cigarettes two-thirds, leaf exports one-third', unit: '₹ crore, net of excise (FY22-23 also include retail and chewing products)', x: FYS, series: [{ name: 'Domestic cigarettes', values: FYS.map(f => sa(f).domCig), fmt: 'num' }, { name: 'Leaf and exports', values: FYS.map(f => sa(f).leaf), fmt: 'num' }, { name: 'Other', values: FYS.map(f => (sa(f).other || 0) + (sa(f).retail || 0) + (sa(f).chewing || 0)), fmt: 'num' }], minLabel: 400, source: 'AR FY23-FY26 revenue notes; GAM' },
      { type: 'column', title: 'Exports: unmanufactured tobacco ₹442 cr (FY22) → ₹2,010 cr (FY25) → ₹1,945 cr (FY26)', unit: '₹ crore (Board\'s report)', x: FYS, series: [{ name: 'Leaf (unmanufactured tobacco)', values: FYS.map(f => E[f].umt), fmt: 'num' }, { name: 'Cigarettes and cut tobacco', values: FYS.map(f => E[f].cig + E[f].cut), fmt: 'num' }], labels: 'all', source: 'AR FY23-FY26 Board\'s reports' },
    ] },
    { exhibit: { type: 'table', title: 'The portfolio: what we know and what is not disclosed', head: ['Business', 'Brands / facts', 'Size (FY26)', 'Recent trend'], wide: [1, 3], rows: [
      ['Domestic cigarettes (own brands)', 'Four Square (incl. Crush), Red & White, Stellar, Cavanders, North Pole, Jaisalmer', `Volume ${n0(VOL.annual.FY26)} mn sticks a month (all brands incl. Marlboro); net ~₹${n1(sa('FY26').realisation)} a stick`, 'Four Square and Stellar led FY26 (AR); volume +20% FY26, −2% Q1FY27'],
      ['Marlboro (for Philip Morris)', 'Made by Godfrey under exclusive procurement and supply agreements; sold to Philip Morris India Trading (Godfrey 24.8%)', `Sales to the associate ₹2,747 cr incl. excise; ₹290 cr bought back for resale`, 'Brand share of volume not disclosed'],
      ['Leaf tobacco and exports', 'Unmanufactured (mostly burley and other non-FCV) leaf, contract-manufactured and own-brand cigarettes, ~30 countries', `₹${n0(E.FY26.umt + E.FY26.cig + E.FY26.cut)} cr exports; PMI affiliates bought ₹1,362 cr`, 'H1FY26 leaf −15%; Q1FY27 −42% ("geopolitical factors")'],
      ['Confectionery and Ferrero', 'Funda Goli, Naturalz Imli, Lemon Chaskaa; distribution of Ferrero India\'s packaged sweets', 'Confectionery ₹106 cr; Ferrero gross ₹51 cr', 'Confectionery volume +26%, operating profit +31% (FY26)'],
      ['Associates and subsidiaries', 'Philip Morris India Trading (24.8%), KKM Management Centre (36.75%); International Tobacco Co (Guldhar plant), small real-estate subsidiaries', `Associate share ₹${n0(MB.associate.share.FY26)} cr`, 'See the associate chapter'],
      ['Exited', '24Seven convenience stores (closed FY25), chewing products (FY23)', '–', 'Losses ₹62-81 cr a year after tax until FY25'],
    ], source: 'AR FY26 (Board\'s report, notes 27, 45, 46.2, AOC-1); Q4FY26 and Q1FY27 decks; CRISIL 31-Jul-2026' } },
  ],
};

const EV = [
  ['1936', 'Incorporated in Mumbai (CIN L16004MH1936PLC008587); controlled by the K K Modi group, with Philip Morris a large shareholder (25.1% through Philip Morris Global Brands Inc)', 'Both are classified as promoters (72.58% together)'],
  ['Feb-2021', 'Last institutional initiation on record (HDFC Securities retail research, P/E-based)', 'Stock ~7x forward EPS then'],
  ['FY22-FY23', 'Exit from chewing products; leaf exports take off (₹442 cr → ₹780 cr); the Marlboro associate turns profitable (₹84 cr share in FY23)', 'EPS +58% in FY23'],
  ['12-Apr-2024', 'Board decides to exit the 24Seven retail business (150+ stores); closed during FY25', 'FY24-25 restated: losses shown as discontinued (₹42 cr, ₹81 cr after tax)'],
  ['May-Sep 2024', 'Samir Modi (son of the chair) alleges assault at a board meeting; the company denies it; he ceases to be an Executive Director on 6-Sep-2024; Charu Modi (daughter) becomes Executive Director', 'Governance: the family dispute reaches the boardroom'],
  ['Feb-2025', 'Employee share purchase scheme (ESPS 2024): 5.1 lakh shares (post-bonus) at ₹533 through a trust', 'Share-based cost ₹30 cr in FY26'],
  ['FY25', 'Leaf exports reach ₹2,010 cr (+67%); volume +29%', 'EPS +21% after the retail loss'],
  ['4-Aug / 16-Sep-2025', '2:1 bonus approved (AGM 4-Sep-2025), record date 16-Sep-2025; 15.6 cr shares of ₹2', 'All per-share data restated (÷3); no other split or bonus to date'],
  ['10-Oct-2025', 'Fire at a third-party leaf processing plant and warehouse in Prakasam (AP); ₹284 cr insurance claim', '₹100 cr received in Q1FY27'],
  ['1-Feb-2026', 'Cigarette tax reset: cess abolished, GST 40% of retail price, new specific excise', 'Q1FY27 profit −44%'],
  ['May-2025 / Feb-2026', 'Philip Morris nominees Paul Norman Janelle and Marco Mariotti join the board', 'PMI more visible in governance'],
  ['15-May-2026', 'FY26 results; dividend ₹50 a share (₹17 interim + ₹33 final)', 'Payout 51%'],
];
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a 90-year-old company that spent FY22-26 shedding side businesses and riding Marlboro and leaf exports',
  blocks: [
    { p: 'Godfrey Phillips India was incorporated in 1936 and has long been controlled by the K K Modi family, with Philip Morris as a large minority shareholder and, through its Indian trading company, the owner of the Marlboro business that Godfrey manufactures. For years it was a slow-growing number two to ITC with distractions: the 24Seven convenience stores, chewing products and a family dispute after K K Modi\'s death in 2019. FY22-26 changed that: the side businesses were closed, Marlboro and Godfrey\'s own brands took share, leaf exports boomed, and the market re-rated the stock from ~7x to 25-45x forward earnings, before the Feb-2026 tax change.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: EV, source: 'AR FY23-FY26; Q1FY27 results; HDFC Securities (22-Feb-2021); press reports cited in company.json' } },
  ],
};

module.exports = { business, history, _u: SA };
