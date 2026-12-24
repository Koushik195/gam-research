// GAIL: build the model on GAIL's STANDALONE accounts (applied by src/model.js on every build; idempotent).
// Why: the street values GAIL as a sum of the parts of its standalone segments (gas transmission, gas marketing,
// petrochemicals, LPG & liquid hydrocarbons, LPG transmission, other) plus its investments (Petronet LNG, IGL,
// MGL, ONGC, China Gas, GAIL Gas, BCPL...). The consolidated accounts equity-account the same associates (share of
// profit ₹1,504 cr in FY26), which would double count them in a SOTP that values the stakes separately (ONGC is
// built on standalone accounts for the same reason).
// Engine gap: one data/raw/GAIL/screener.json serves both this model and other reports' peer sets (ONGC and Coal
// India use GAIL's consolidated P/E history in their sector move), so we keep that file consolidated and read the
// standalone Screener fetch from data/raw/GAIL/research/screener-standalone.json (same source, `--standalone`
// basis; fetched 26-Nov-2026). Prices, shareholding and documents are identical on both pages.
const fs = require('fs');
const path = require('path');
const SA_FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'GAIL', 'research', 'screener-standalone.json');

function patchRaw(S) {
  if (S._gamPatch && S.basis === 'standalone') return S;
  const SA = JSON.parse(fs.readFileSync(SA_FILE, 'utf8'));
  if (SA.basis !== 'standalone') throw new Error('GAIL patch: screener-standalone.json is not on the standalone basis');
  SA._gamPatch = { note: 'Model built on the standalone Screener fetch (research/screener-standalone.json); screener.json stays consolidated for peer use.', consolidatedFetchedAt: S.fetchedAt, standaloneFetchedAt: SA.fetchedAt };
  return SA;
}

module.exports = { patchRaw };
