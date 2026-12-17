// Embassy Developments report, part B-4: competitive advantage scorecard, earnings quality.
const X = require('./EMBDL.ctx');
const { C, D, n0, n1, n2, sh, goodwill, bookNow } = X;
const f26 = C.fy26;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a good brand in one city and cheap old land; not a moat',
  blocks: [
    { exhibit: { type: 'table', title: 'Scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Brand', 'The Embassy name sells in Bengaluru: 72% of FY26 launches there sold within six months, and its launches took most of the city\'s ₹10 cr-plus sales. In Mumbai the brand is new (first launches in FY26) and in Gurugram it is finishing Indiabulls projects', 'AMBER'],
      ['Land cost', 'Projects are mostly on land bought years ago; management puts land at nil further cost and the cash surplus at about 53% of sales value. This is a real advantage for the next ten years of launches, but it is a stock that runs down, not something that renews itself', 'GREEN'],
      ['Execution record', 'The Embassy group has built over 75 million sq ft, mostly offices. As a listed home builder the record is 20 months: six stalled Indiabulls projects delivered, but FY26 sales guidance missed and nothing yet delivered from its own launches', 'AMBER'],
      ['Cost of capital', 'About 14% on debt, 18% to Blackstone; rating IVR A- from Infomerics. A clear disadvantage against larger developers', 'RED'],
      ['Scale and spread', '₹4,631 cr of pre-sales in FY26; one project (Citadel) is 43% of the launched book', 'AMBER'],
      ['Group links', 'Access to the Embassy group\'s land, office tenants and development-management deals; but also a long list of related-party dealings (see Governance)', 'AMBER'],
    ], source: 'Company investor updates and calls; FY26 annual report; GAM Research' } },
    { p: '**Property development has few moats.** Homes are sold one project at a time; a buyer compares location, price and the builder\'s name. What a developer can have is a brand that lets it sell faster and at a small premium, land bought cheaply, and access to cheap money. Embassy has the first in one city and the second for now. It does not have the third.' },
    { callout: '**Verdict: no durable moat.** The value here is in a fixed set of land parcels and projects, which is why we value the company on those projects. If Embassy sells and delivers the FY26-27 launches well, the brand becomes an asset in Mumbai too and borrowing costs should fall. That would be earned over the next three years; it is not in hand today.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: the accounts are hard to read, for reasons that are mostly not the company\'s fault',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checklist', head: ['Area', 'What we found', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', 'Homes are booked at handover (completed-contract method under Ind AS 115). Conservative, but it makes profit a poor guide: ₹2,560 cr of customer advances sat on the balance sheet at March 2026 as a liability', 'AMBER'],
      ['Reverse-merger accounting', 'FY25 mixes twelve months of one business with two of another. Old Indiabulls inventory and investment property were written up to fair value (combined inventory ₹12,100 cr, investment property ₹3,287 cr at March 2025), so future accounting margins on them are thin', 'AMBER'],
      ['Goodwill', `₹${n0(goodwill)} cr, ${n1(goodwill / bookNow * 100)}% of net worth. Tested for impairment each year; a key audit matter. A write-down would not cost cash but would cut book value by up to ₹${n0(goodwill / sh)} a share`, 'AMBER'],
      ['Interest', '₹549 cr charged to profit in FY26 and a further amount added to project cost. Capitalised interest raises inventory today and lowers margins at handover', 'AMBER'],
      ['One-off items in other income', 'FY26 other income of ₹173 cr included ₹79 cr of old provisions written back and ₹29 cr of interest on an advance to a promoter-group company. FY25 included ₹308 cr of gains on sale of investments', 'AMBER'],
      ['Management metrics', 'Pre-sales, collections, GDV and project surplus are management estimates and are not audited. Surplus excludes selling costs, overheads, interest and tax. The categories in the surplus table changed twice in the last four quarters', 'AMBER'],
      ['Auditor', 'Agarwal Prakash & Co. (re-appointed at the 2025 AGM), a firm outside the large audit networks; opinion unmodified. Key audit matters: revenue recognition, related-party disclosures, valuation of inventory and land, goodwill', 'AMBER'],
      ['Cash against profit', 'Cash from operations was +₹53 cr in FY26 against a loss of ₹872 cr, and −₹285 cr in Q1FY27. Neither figure tells the whole story for a developer in a launch phase', 'AMBER'],
    ], source: 'FY26 annual report (notes on revenue, other income, finance costs; auditor\'s report); investor updates' } },
    { p: '**How to read the next two years of results.** Expect losses of several hundred crore a year. They do not mean the projects are losing money: the cash surplus on a home sold today is expected to be about half its price, and none of that is in the profit and loss account yet. Equally, the ₹30,000 cr of "project surplus" is a management forecast over ten years before many costs. The truth is between the two, and the cash-flow statement and net debt are the best audited guide to it.' },
    { callout: '**Accounting flag: AMBER.** We found no sign of aggressive accounting; if anything revenue recognition is conservative. The flag is for opacity: a reverse merger, fair-value inventory, large goodwill, unaudited operating metrics that change shape, and an auditor outside the large networks.' },
  ],
};
module.exports = { moat, quality };
