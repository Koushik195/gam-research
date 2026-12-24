// Mindspace REIT part 2: business, history, industry, tailwind test.
const X = require('./MINDSPACE.ctx');
const { C, D, n0, n1, n2 } = X;
const PF = C.portfolio, Q1 = C.q1fy27, FY = C.fy26;
const S = { q1: 'Q1FY27 investor presentation (5-Aug-2026)', corp: 'Q1FY27 corporate presentation (21-Aug-2026)', call: 'Q1FY27 earnings call (6-Aug-2026)', q4: 'Q4FY26 investor presentation (29-Apr-2026)', ar21: 'Annual report FY21' };
const cr = mn => n0(mn / 10);

const business = {
  id: 'business', nav: 'The business', kicker: 'What Mindspace REIT does', title: 'A trust that owns business parks in four cities and pays out almost all its cash: 312 tenants, about half of the portfolio let to global capability centres',
  blocks: [
    { p: `Mindspace Business Parks REIT is a trust listed in August 2020. Through companies called SPVs it owns **${PF.totalMsf} msf of offices: ${PF.completedMsf} msf completed and ${PF.ucFutureMsf} msf under construction or planned**, in Hyderabad (Madhapur, the largest park), the Mumbai region (Airoli, Malad, Worli, BKC), Pune and Chennai. It also owns data-centre shells let to Princeton Digital Group, hotel buildings let to Chalet Hotels, and a power distribution and facility-management business inside its parks. Tenants are mostly multinationals: foreign multinationals take ${PF.foreignMncShare}% and Fortune 500 firms ${PF.f500Share}% (company figures, by area), and the top ten tenants pay ${PF.top10Share}% of rent. Global capability centres (GCCs: a multinational's own technology, research or back-office arm in India) are about 54% of the portfolio by the company's measure; third-party IT services firms are about 20% and falling.` },
    { p: `A REIT must distribute at least 90% of its net distributable cash flow (NDCF); Mindspace has paid out 96-97% (CFO, Q1 call). Rent comes in at the SPVs; after property costs, cash tax and SPV interest, the SPVs pass the cash to the trust as dividends, interest and repayment of loans; the trust pays its own interest and distributes the rest. In FY26 that was **₹${cr(FY.distribution)} cr, ₹${n2(FY.dpu)} a unit**, of which ₹${n2(FY.dpuSplit.dividend)} was dividend and ₹${n2(FY.dpuSplit.repayment)} repayment of capital. The manager, K Raheja Corp Investment Managers, is owned by the sponsor group.` },
    { exhibit: { type: 'table', title: 'The portfolio at a glance (Jun-2026)', head: ['Item', 'Value'], rows: [
      ['Leasable area', `${PF.totalMsf} msf (${PF.completedMsf} msf completed, ${PF.underConstructionMsf} msf under construction, ${PF.preLetOfUc} msf of it pre-let)`],
      ['Occupancy', `${PF.committedOcc}% committed (${PF.committedOccExAcq}% excluding the Q1 Chennai acquisitions); ${PF.economicOcc}% economic`],
      ['Weighted average lease expiry (WALE)', `${PF.wale} years`], ['In-place vs market rent', `₹${PF.inPlaceRent} vs ₹${PF.marketRent} psf a month (${PF.mtmPct}% below market; Hyderabad ${PF.hydMtmPct}%)`],
      ['Gross asset value (Mar-2026)', `₹${n0(C.gav.mar26Bn * 100)} cr; completed ₹${n0(C.gav.completedBn * 100)} cr`], ['Tenants', `${PF.tenants}; top ten ${PF.top10Share}% of rent; technology firms ${PF.techShare}%`],
      ['Units outstanding', '66.20 crore (30-Jun-2026)'],
    ], source: `${S.q1} p5, p8, p25, p52, p69, p73` } },
    { exhibit: { type: 'table', title: 'By city (Jun-2026)', head: ['City', 'Total (msf)', 'Completed (msf)', 'Economic occupancy', 'Committed occupancy', 'In-place rent (₹ psf pm)', 'Q1FY27 NOI (₹ cr)'], rows: C.cities.map(c => [c[0], n1(c[1]), n1(c[2]), `${n1(c[3])}%`, `${n1(c[4])}%`, n1(c[5]), n0(C.noiByCity.Q1FY27[c[0]] / 10)]), source: `${S.q1} p67, p69` } },
    { callout: '**What you own:** a claim on rent from large, amenity-rich parks let to multinationals on long leases with contracted escalations, with a sponsor that builds and sells it more. It behaves like a bond with growth: no land bank to monetise and no flats to sell, but the cash rises as leases re-price.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Six years of buying and rebuilding, to 46.2 msf: increasingly paid for with debt and new units',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], rows: [
      ['Aug-2020', 'Listed on NSE and BSE at ₹275 a unit, about 13 times subscribed; first distribution for the December 2020 quarter', S.ar21],
      ['Before FY26', 'Bought Commerzone Raidurg, Hyderabad (1.8 msf, ₹2,038 cr; Mar-2026 value ₹2,585 cr) and Commerzone Porur, Chennai (0.24 msf); dates not in the documents we read', `${S.corp} p16, p18`],
      ['To FY27', 'Rebuilding Madhapur buildings 1A-1B and 7-8: 0.7 msf of old space becomes 3.2 msf, 1.5 msf 100% pre-let and 1.7 msf 84% pre-let', `${S.corp} p17`],
      ['FY26', 'Bought The Square 110, Financial District, Hyderabad (0.8 msf, ₹496 cr at about a 10% cap rate); part to be a 150-key hotel for Chalet', `${S.corp} p19`],
      ['Jan-2026', 'Bought Ascent (Worli), The Square Avenue 98 (BKC) and a Pune IT building from the sponsor for ₹1,820 cr, paid with 3.92 cr units at ₹464.64', 'JM Financial and Nuvama, 1-Dec-2025; Q4FY26 presentation p19'],
      ['May-Jun 2026', 'Bought Commerzone Pallikaranai (2.6 msf, ₹2,540 cr) and 51% of One Radial (2.6 msf, ₹3,000 cr for 100%), both in Chennai; issued 1.37 cr units by preferential issue', `${S.q1} p7, p22; ${S.q4} p8-9`],
    ], source: `${S.q1}; ${S.corp}; ${S.ar21}` } },
    { p: `Net asset value per unit rose from ₹${n1(C.nav.listing)} at listing to ₹${n1(C.nav.mar26)} at Mar-2026, and acquisitions have added about ₹10,700 cr of asset value in all (company). Unitholders numbered ${n0(C.unitholders.count)} at Jun-2026, up from ${n0(C.unitholders.countJun25)} a year earlier. The gap for a unitholder: units rose from 59.30 cr to 66.20 cr (+12%), so DPU growth trails distribution growth.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'India\'s office market is now driven by global capability centres, and Hyderabad is where they have gone fastest',
  blocks: [
    { bullets: D.industry.facts.map(f => `${f.fact} (${f.src})`) },
    { p: 'Five office REITs were listed at 30-Sep-2026: Embassy, Mindspace, Brookfield India, Knowledge Realty Trust (Aug-2025) and Bagmane Prime Office (May-2026); Nexus Select is a mall REIT. Their yields set the market price of Indian office rent: at 30-Sep-2026 trailing distribution yields were about 5.0% for Mindspace, 5.9% for Embassy and 6.5% for Brookfield. Mindspace trades on the lowest yield of the three, which is the market paying for its rent re-pricing.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Mindspace?', title: 'Yes in Hyderabad and Mumbai; Chennai is still to be proved and part of the growth is bought, not organic',
  blocks: [
    { exhibit: { type: 'table', title: 'Sector tailwind vs Mindspace\'s numbers', head: ['Tailwind', 'Evidence at Mindspace', 'Verdict'], rows: [
      ['GCC expansion', 'About 51% of the area leased in Q1FY27 went to GCCs; GCCs about 54% of the portfolio (51% in FY25)', 'Reaching'],
      ['Rent growth', `Re-leasing spread ${FY.releaseSpread}% in FY26, ${Q1.releaseSpread}% in Q1FY27, ${C.expiries.avgSpreadSinceListing}% average since listing; Madhapur deals at about ₹132 vs ₹80 average`, 'Reaching'],
      ['Occupancy', `${PF.committedOccExAcq}% committed on the old portfolio; ${PF.committedOcc}% with the Chennai acquisitions; CEO expects about 97% by Mar-2027`, 'Reaching (Chennai to prove)'],
      ['NOI growth', `Q1FY27 NOI ₹${cr(Q1.noi)} cr, +${n0((Q1.noi / Q1.noiQ1FY26 - 1) * 100)}% (+${Q1.noiLflGrowth}% like-for-like); DPU +${n0((Q1.dpu / Q1.dpuQ1FY26 - 1) * 100)}%`, 'Reaching'],
      ['Lower rates', `Average cost ${C.debt.cost}% (8.2% in FY25); new commercial paper at 7.0%; but 58% of debt matures in FY27-FY29`, 'Mixed'],
      ['Data centres and hotels', '0.25 msf Airoli data centre (Q4FY27) and 0.5 msf (Q2FY28) pre-committed to PDG; hotels pre-let to Chalet', 'Reaching, small'],
    ], source: `${S.q1} p5, p8-9, p20, p23, p29; ${S.call} p9-11` } },
    { callout: '**Verdict:** the demand tailwind reaches Mindspace\'s Hyderabad and Mumbai parks clearly; like-for-like NOI growth of 16% in Q1 proves it. The parts to prove are the Chennai lease-up and how much of the growth unitholders keep after paying for acquisitions with debt and new units.' },
  ],
};

module.exports = { business, history, industry, tailwind };
