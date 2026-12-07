// Telecom peer set (B48), decided in BHARTIARTL.ctx.js (see the comment block at its top for the reasons). Kept in this small
// file so BHARTIARTL.val.js can load it without a circular require; BHARTIARTL.ctx.js re-exports it.
const TELECOM_SET = {
  set: ['BHARTIARTL', 'INDUSTOWER', 'TATACOMM', 'RAILTEL'],
  excluded: { IDEA: 'Distorted: losses except a one-off Q4FY26 AGR write-back gain; EV moved by government dues relief/equity conversion' },
  sensitivityOnly: { BHARTIHEXA: 'Listed 12-Apr-2024: no five-year history' },
  widenedWith: { RAILTEL: "Exchange industry 'Telecom - Services' (thin-peer rule: only INDUSTOWER and TATACOMM usable otherwise)" },
  metric: 'ev', window: ['2021-09-30', '2026-09-30'],
};
module.exports = { TELECOM_SET };
