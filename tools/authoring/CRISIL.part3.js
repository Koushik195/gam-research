// CRISIL report, part 3: the two segments quarter by quarter, the S&P relationship (who pays whom) and the currency effect.
const X = require('./CRISIL.ctx');
const { C, SA, SQ, H, n0, pc } = X;
const n1 = v => (Math.round(v * 10) / 10).toLocaleString('en-IN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const RP = C.relatedParty, mg = (p, r) => Math.round(p / r * 1000) / 10, g = (a, z) => (z / a - 1) * 100;
const c24 = SA.find(a => a.fy === 'CY24'), c25 = SA.find(a => a.fy === 'CY25'), h25 = H.H1CY25, h26 = H.H1CY26;

const ratings = {
  id: 'ratings', nav: 'Ratings segment', kicker: 'Segment 1', title: `Ratings: revenue ${pc(g(h25.ratRev, h26.ratRev))} and profit ${pc(g(h25.ratProfit, h26.ratProfit))} in H1 CY26 while bond issuance fell 18%`,
  blocks: [
    { p: `Ratings revenue was ₹${n1(c25.ratRev)} cr in CY25 (${pc(g(c24.ratRev, c25.ratRev))}) at a ${mg(c25.ratProfit, c25.ratRev)}% segment margin, and ₹${n1(h26.ratRev)} cr in H1 CY26 (${pc(g(h25.ratRev, h26.ratRev))}; margin ${mg(h26.ratProfit, h26.ratRev)}% vs ${mg(h25.ratProfit, h25.ratRev)}%). It has two parts that behave differently. Domestic Crisil Ratings grew 15.7% in CY25 and 18.9% in Q1 CY26 (Directors' Report; call): the 2024-25 wins now pay annual surveillance fees, bank-loan ratings grew with credit, and the company says investors prefer its ratings for large issues. The GAC grew faster: S&P Global Ratings entities paid ₹${n1(RP.spRatingsCy25)} cr in CY25, +21%. The margin peaks in the first quarter, when many annual surveillance fees fall due; Q2 is usually the weakest quarter.` },
    { pair: [
      { type: 'column', title: 'Ratings revenue by quarter', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.ratRev), fmt: 'n1' }], labels: 'all', source: 'Company decks; Q4CY25 = CY25 (AR) less 9MCY25 (Oct-2025 deck)' },
      { type: 'line', title: 'Ratings segment margin: 41-51%, seasonal', unit: 'Segment profit ÷ revenue (%)', x: SQ.map(q => q.q), series: [{ name: 'Margin', values: SQ.map(q => mg(q.ratProfit, q.ratRev)), fmt: 'pct' }], labels: 'all', min: 35, max: 55, source: 'Company decks; GAM Research' },
    ] },
    { callout: '**Why the gap with issuance will close.** Surveillance fees follow the number of ratings outstanding, which follows past issuance. Issuance was flat in CY25 and fell 18% in H1 CY26, so the pool of new ratings that start paying surveillance in 2027 is smaller. We model Ratings +15% in H2 CY26 and CY27E and +14% in CY28E, below H1\'s 21% and below Kotak\'s ~18% domestic CAGR. The upside is bank-loan ratings and the new right to rate instruments under other regulators; the downside is that a weak bond market lasts.' },
  ],
};

const ras = {
  id: 'ras', nav: 'Research, analytics & solutions', kicker: 'Segment 2', title: `RAS: revenue ${pc(g(h25.rasRev, h26.rasRev))} in H1 CY26, flattered by an acquisition, early renewals and the rupee`,
  blocks: [
    { p: `RAS revenue was ₹${n0(c25.rasRev)} cr in CY25 (${pc(g(c24.rasRev, c25.rasRev))}) at a ${mg(c25.rasProfit, c25.rasRev)}% segment margin. CY24 was flat (₹${n0(c24.rasRev)} cr after ₹${n0(SA.find(a => a.fy === 'CY23').rasRev)} cr in CY23) as global banks cut discretionary spend. H1 CY26 jumped ${pc(g(h25.rasRev, h26.rasRev))} to ₹${n0(h26.rasRev)} cr and segment profit ${pc(g(h25.rasProfit, h26.rasProfit))}. Three things explain much of it: (1) PriceMetrix, consolidated from 7-Nov-2025 (revenue not disclosed); (2) ~US$4.5 mn (~₹40 cr) of Coalition Greenwich renewals closed in Q1 rather than later in the year, which management says will even out; (3) a weaker rupee on dollar and sterling billing. H1 CY25 was also an easy base (+3%). Organic, constant-currency growth is not disclosed, which is the single most useful number we do not have.` },
    { pair: [
      { type: 'column', title: 'RAS revenue by quarter', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rasRev), fmt: 'n1' }], labels: 'all', source: 'Company decks; Q4CY25 = CY25 (AR) less 9MCY25' },
      { type: 'line', title: 'RAS segment margin: 18-26%', unit: 'Segment profit ÷ revenue (%)', x: SQ.map(q => q.q), series: [{ name: 'Margin', values: SQ.map(q => mg(q.rasProfit, q.rasRev)), fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: 'Company decks; GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'RAS sub-businesses (what we know)', head: ['Business', 'Clients', 'Competition', 'What could go wrong'], wide: [1, 2, 3], rows: [
      ['Coalition Greenwich (incl. PriceMetrix)', 'All top-20 investment banks, 21 of the top-25 asset managers', 'Few direct rivals for contributed benchmark data; in-house analytics, consultancies', 'Bank consolidation; budget cuts; a client leaving the data pool'],
      ['Integral IQ', '15 of the top-20 investment banks; 100+ asset and wealth managers', 'KPOs (e.g. Evalueserve, Acuity), Big Four, banks\' own India GCCs', 'GenAI automates research and model work; GCCs take work in-house; price pressure'],
      ['Crisil Intelligence', 'Indian banks, corporates, governments, all mutual funds (debt valuation)', 'ICRA Analytics, CARE Edge, consultancies', 'Government and infrastructure spend; MF valuation pricing'],
    ], source: 'AR 2025 pp.9-13; 20-Apr-2026 call; GAM Research (competitor names are our view)' } },
  ],
};

const parent = {
  id: 'parent', nav: 'S&P relationship & currency', kicker: 'Parent and currency', title: 'S&P is the owner and the biggest customer: ₹476 cr of services in CY25, no royalty, ₹288 cr of dividends back',
  blocks: [
    { exhibit: { type: 'table', title: 'Money between Crisil and the S&P group, CY25 (₹ crore)', head: ['Flow', 'CY24', 'CY25', 'Note'], wide: [3], rows: [
      ['Services sold to S&P group companies', n1(RP.spServicesCy24), n1(RP.spServicesCy25), `${n1(RP.spServicesCy25 / 3649 * 100)}% of revenue; largest single payer S&P Global Ratings (SPFS LLC ₹${n1(RP.spfsCy25)} cr)`],
      ['of which S&P Global Ratings entities (GAC)', n1(RP.spRatingsCy24), n1(RP.spRatingsCy25), 'Fixed transfer-pricing margin on cost'],
      ['Royalty, brand or licence fee paid to S&P', '0', '0', 'None appears in the related-party note'],
      ['Subscriptions and rent paid to S&P', '–', n1(RP.subscriptionPaidToSp + RP.rentPaidToSp), 'Data subscriptions ₹3.6 cr; rent ₹2.9 cr'],
      ['Dividends paid to S&P entities', '–', n1(RP.dividendsToSpCy25), '66.64% of dividends paid'],
    ], source: 'AR 2025 note 40 (GAM sums of the related-party table); 20-Apr-2026 call' } },
    { p: '**What it means for a minority shareholder.** The usual worry with a multinational subsidiary, a rising royalty, does not apply: Crisil pays none. The risk is the reverse: S&P sets the volume and the margin of its own work at Crisil (cost plus a fixed mark-up), so ~10% of revenue is priced by the parent, not the market. ICRA\'s equivalent work for Moody\'s has been shrinking, one reason ICRA de-rated in 2026. So far S&P has sent Crisil more work each year (+21% in CY25).' },
    { p: `**Currency.** About 69% of revenue is billed outside India (North America ${Math.round(C.geography.cy25.NorthAmerica / 3649 * 100)}%, Europe ${Math.round(C.geography.cy25.Europe / 3649 * 100)}%) while most of the work is done in India, so a weaker rupee raises both revenue and margins, and a stronger one does the reverse; management lists "sharp rupee appreciation" as a key risk. Reported other income also carries hedging and translation gains and losses: +₹14.4 cr in Q1 CY26 and −₹8.2 cr in Q2 CY26. We do not forecast currency moves; the valuation chapter shows a 5% stronger rupee would cut Sep-28E EPS by ~₹${n0(X.cutFx)}.` },
  ],
};

module.exports = { ratings, ras, parent };
