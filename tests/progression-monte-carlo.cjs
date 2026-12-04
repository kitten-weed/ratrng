'use strict';
const RARITY_BANDS = [
  { name: 'COMMON',      tier: 0, minOdds: 2,          maxOdds: 12,          count: 900, sellBase: 2       },
  { name: 'UNCOMMON',    tier: 1, minOdds: 16,         maxOdds: 64,          count: 800, sellBase: 7       },
  { name: 'RARE',        tier: 2, minOdds: 80,         maxOdds: 384,         count: 700, sellBase: 26      },
  { name: 'SUPER',       tier: 2, minOdds: 512,        maxOdds: 2048,        count: 600, sellBase: 95      },
  { name: 'EPIC',        tier: 3, minOdds: 3000,       maxOdds: 12000,       count: 500, sellBase: 360     },
  { name: 'MYTHIC',      tier: 3, minOdds: 16384,      maxOdds: 65536,       count: 420, sellBase: 1400    },
  { name: 'LEGENDARY',   tier: 4, minOdds: 100000,     maxOdds: 500000,      count: 350, sellBase: 5800    },
  { name: 'CELESTIAL',   tier: 4, minOdds: 1000000,    maxOdds: 5000000,     count: 280, sellBase: 24000   },
  { name: 'AKASHIC',     tier: 5, minOdds: 10000000,   maxOdds: 25000000,    count: 220, sellBase: 95000   },
  { name: '5D_GOD',      tier: 5, minOdds: 50000000,   maxOdds: 100000000,   count: 180, sellBase: 400000  },
  { name: 'SINGULARITY', tier: 5, minOdds: 150000000,  maxOdds: 300000000,   count: 120, sellBase: 1600000 },
  { name: 'UNSTITCHED',  tier: 5, minOdds: 400000000,  maxOdds: 600000000,   count: 85,  sellBase: 6400000 },
  { name: 'PATAPHYSIC',  tier: 5, minOdds: 700000000,  maxOdds: 900000000,   count: 65,  sellBase: 25000000 },
  { name: 'EXCEPTION',   tier: 5, minOdds: 950000000,  maxOdds: 1000000000,  count: 30,  sellBase: 99999999 }
];
const BAND_ODDS_ARR = RARITY_BANDS.map(b => Math.round(Math.sqrt(b.minOdds * b.maxOdds)));
const BAND_COUNT = RARITY_BANDS.length;

function effLuckV601(rawLuck, asc, setMult, shrineLv) {
  let luck = rawLuck;
  const softCap = 40 * (1 + asc * 1.5);
  if (luck > softCap) luck = softCap + Math.pow(luck - softCap, 0.76);
  let eff = Math.max(1, luck * setMult * (1 + shrineLv * 0.06));
  const hardCap = 250 * Math.pow(2.2, asc);
  if (eff > hardCap) eff = hardCap + Math.pow(eff - hardCap, 0.70);
  return eff;
}

function rollBand(effLuck) {
  for (let b = BAND_COUNT - 1; b >= 1; b--) {
    const pBand = Math.min(0.28, effLuck / BAND_ODDS_ARR[b]);
    if (Math.random() < pBand) return b;
  }
  return 0;
}

console.log('=== 1. REBALANCED v6.0.1 HIGH-N MONTE CARLO (N = 200,000 per Tier) ===');
const N = 200000;
const tiers = [
  { label: 'Early L0 (raw 1.5x)',   raw: 1.5,  asc: 0, set: 1.0, shrine: 0 },
  { label: 'Mid L0 (raw 12x)',      raw: 12.0, asc: 0, set: 1.3, shrine: 5 },
  { label: 'Late L0 (raw 38x)',     raw: 38.0, asc: 0, set: 1.6, shrine: 12 },
  { label: 'Asc L2 (raw 120x)',     raw: 120,  asc: 2, set: 2.0, shrine: 20 },
  { label: 'Endgame L5 (raw 500x)', raw: 500,  asc: 5, set: 2.5, shrine: 35 }
];

for (const lt of tiers) {
  const eff = effLuckV601(lt.raw, lt.asc, lt.set, lt.shrine);
  const counts = new Array(BAND_COUNT).fill(0);
  for (let i = 0; i < N; i++) counts[rollBand(eff)]++;
  const pct = (b) => ((counts[b] / N) * 100).toFixed(3) + '%';
  console.log(
    `${lt.label.padEnd(22)} -> effLuck=${eff.toFixed(1).padStart(6)} | ` +
    `COM=${pct(0)} RARE=${pct(2)} EPIC=${pct(4)} MYTH=${pct(5)} LEG=${pct(6)} CEL=${pct(7)} AKA+=${((counts.slice(8).reduce((a,b)=>a+b,0)/N)*100).toFixed(4)}%`
  );
}

console.log('\n=== 2. REBALANCED 5D REBOOT BAND-SEAL CURVE (Expected Rolls & Hours @ ~1,080 rolls/hr) ===');
for (let asc = 0; asc <= 4; asc++) {
  const sealBands = [Math.min(12, 4 + asc), Math.min(13, 5 + asc)];
  const reqChests = Math.round(600 * Math.pow(2.4, asc));
  const reqUnique = Math.min(5000, Math.round(140 * Math.pow(1.75, asc)));
  const reqHearts = Math.round(18000 * Math.pow(7.5, asc));
  const typEff = effLuckV601(35 * (1 + asc * 0.65) * 1.4, asc, 1.5 + asc * 0.25, 10 + asc * 5);
  const bTop = sealBands[1];
  // Probability of hitting bTop OR HIGHER on a single roll!
  let pAnyTopOrHigher = 0;
  for (let b = bTop; b < BAND_COUNT; b++) pAnyTopOrHigher += Math.min(0.28, typEff / BAND_ODDS_ARR[b]);
  const expRolls = Math.round(1 / Math.min(1, pAnyTopOrHigher));
  const expHrs = (expRolls / 1080).toFixed(1);
  console.log(
    `L${asc}->L${asc+1} | seals=[${sealBands.map(b=>RARITY_BANDS[b].name+'+').join(', ')}] | ` +
    `reqChests=${reqChests.toLocaleString()} reqUnique=${reqUnique} reqHearts=${reqHearts.toLocaleString()} | ` +
    `effLuck=${typEff.toFixed(1)} | TopSeal expected: ${expRolls.toLocaleString()} rolls (~${expHrs}h) | +${1 + ((asc+1)%3===0?1:0)} Core`
  );
}

console.log('\n=== 3. REBALANCED EARLY-GAME PET vs ACTIVE INCOME (First 30 Minutes) ===');
const petHearts30m = Math.round(0.25 * 2.1 * 60 * 30);
const activeHearts30m = Math.round(5 * 6 * 30);
console.log(`Early 30m passive BIT_RAT (STG 0) hearts: ${petHearts30m.toLocaleString()} vs Active chest-sell hearts: ${activeHearts30m.toLocaleString()} (Ratio: ${(petHearts30m/activeHearts30m).toFixed(2)}x)`);
