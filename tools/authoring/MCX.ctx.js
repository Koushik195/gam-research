// MCX (Multi Commodity Exchange of India) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27).
//
// PEER SET (capital-market set at the top of 544467.ctx.js: CDSL, BSE, MCX, CAMS, KFINTECH; MCX itself excluded)
// Base (P/E, five-year move from 30-Sep-2021): CDSL, CAMS, KFINTECH. BSE is excluded as distorted on the house test (pharma rule:
// a loss point or a P/E above 100x inside the window): Screener's BSE P/E reached 106.2x inside the window. 'With BSE' is a
// sensitivity row (it moves the median by under a point). KFINTECH listed in Dec-2022 (Screener series from 30-Dec-2022), so its median runs from listing (peers
// whose window starts after listing use the same-window move). NSDL (544467) listed Aug-2025: no five-year history. Three usable
// names, so no widening is needed. IEX (power exchange) is not in the settled set and its screener.json was not on disk when we
// built; it is not used. Brokers cover MCX with the capital-market names (MOSL, HSIE, ICICI Securities sector notes).
// Result at the 30-Sep-2026 close: computed in MCX.ctx2.js (CDSL ~+0%, CAMS ~-19%, KFINTECH ~-18%; median ~-18%).
module.exports = require('./MCX.ctx1');
