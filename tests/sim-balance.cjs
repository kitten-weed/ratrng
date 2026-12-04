'use strict';
const assert = require('assert');
const RatData = require('../rat-data.js');
const RatSim = require('../rat-sim.js');

console.log('=== RATRNG v2.0.0 Headless Pacing & Anti-Exploit Simulator ===');

// 1. Deterministic offline daily seed check
const d1 = RatData.generateDailySeedPack('2026-12-03', 1);
const d2 = RatData.generateDailySeedPack('2026-12-03', 1);
const d3 = RatData.generateDailySeedPack('2026-12-04', 1);
assert.deepStrictEqual(d1, d2, 'Same date must produce identical offline daily pack');
assert.notStrictEqual(JSON.stringify(d1), JSON.stringify(d3), 'Different dates must rotate contracts/modifiers');
console.log('  [PASS] Deterministic offline daily seed:', d1.dateKey, '->', d1.modifier.name);

// 2. Simulate Minute 0 -> Minute 5 -> Hour 1 -> Day 7 progression arcs
const state = {
  chestsOpened: 0, nodeNum: 1, ascensions: 0, hearts: 0, shards: 0,
  equippedGear: [], swarmDepth: 1, kernelCores: 0
};
RatSim.ensureV2State(state, '2026-12-03');

let arcs = RatSim.getUnlockedArcs(state);
assert.strictEqual(arcs.arc0_camp, true);
assert.strictEqual(arcs.arc1_builds, false, 'Minute 0 must keep Builds hidden (zero clutter)');
assert.strictEqual(arcs.arc2_dailies, false, 'Minute 0 must keep Dailies hidden');
assert.strictEqual(arcs.arc3_swarm, false, 'Minute 0 must keep Swarm hidden');

// Minute 5: 3 chests opened -> Builds unlock!
state.chestsOpened = 3;
arcs = RatSim.getUnlockedArcs(state);
assert.strictEqual(arcs.arc1_builds, true, '3 chests unlocks Builds & Synergies');

// Minute 12: 6 chests opened -> TTY2 Dailies unlock!
state.chestsOpened = 6;
arcs = RatSim.getUnlockedArcs(state);
assert.strictEqual(arcs.arc2_dailies, true, '6 chests unlocks TTY2 Dailies');

// Minute 30: 12 chests opened -> TTY1 Swarm unlocks!
state.chestsOpened = 12;
arcs = RatSim.getUnlockedArcs(state);
assert.strictEqual(arcs.arc3_swarm, true, '12 chests unlocks TTY1 Swarm Mine');

// 3. Complete all 3 daily contracts + verify streak + anti-double-claim exploit!
state.dailyPack.contracts.forEach((c) => {
  RatSim.advanceDailyContract(state, c.type, c.target, '2026-12-03');
});
assert.strictEqual(RatSim.countClaimableDailies(state, '2026-12-03'), 3);
let claimedStreak = null;
state.dailyPack.contracts.forEach((c) => {
  const r = RatSim.claimDailyContract(state, c.id, '2026-12-03');
  assert.strictEqual(r.ok, true);
  if (r.streakBonus) claimedStreak = r.streakBonus;
  // Double-claim exploit check!
  const dup = RatSim.claimDailyContract(state, c.id, '2026-12-03');
  assert.strictEqual(dup.ok, false, 'Cannot double-claim daily contract');
});
assert.strictEqual(state.dailyStreak, 1, 'Completing all 3 dailies increments streak to 1');
assert(claimedStreak && claimedStreak.bonusShards === 3, 'Daily completion grants streak shard bonus');

// Anti-clock-rollback exploit check: re-initializing same completed date must NOT regenerate fresh contracts!
RatSim.ensureV2State(state, '2026-12-03');
assert.strictEqual(RatSim.countClaimableDailies(state, '2026-12-03'), 0, 'Clock rollback cannot reset completed date');

// 4. Daily Overclock single-use-per-day check + modifier math
const oc1 = RatSim.startDailyOverclock(state, '2026-12-03');
assert.strictEqual(oc1.ok, true);
const oc2 = RatSim.startDailyOverclock(state, '2026-12-03');
assert.strictEqual(oc2.ok, false, 'Daily Overclock can only run once per day');

// 5. Combo Synergies & Kernel Mutations check
state.equippedGear = ['prism', 'skates'];
state.swarmDepth = 5;
state.kernelCores = 3;
const buyOk = RatSim.buyKernelMutation(state, 'DUAL_PULL');
assert.strictEqual(buyOk.ok, true);
assert.strictEqual(state.kernelCores, 2);
const buyDup = RatSim.buyKernelMutation(state, 'DUAL_PULL');
assert.strictEqual(buyDup.ok, false, 'Cannot buy owned Kernel Mutation twice');
const mods = RatSim.getRollModifiers(state, { activeSets: 1, feverActive: true });
assert(mods.luckMult > 1.5, 'Synergies + Overclock boost luckMult cleanly');
assert(mods.dualChance >= 0.22 && mods.echoChance >= 0.14, 'Dual-pull & Echo-pull procs active');

console.log('  [PASS] Time-Map Arcs, 7-Day Streak, Anti-Exploit Guards, Synergies & Kernel Mutations!');
console.log('ALL RATRNG v2.0.0 SIMULATION TESTS PASSED!');
