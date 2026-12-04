(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./rat-data.js'));
  } else {
    root.RatSim = factory(root.RatData);
  }
})(typeof self !== 'undefined' ? self : this, function (RatData) {
  'use strict';

  function ensureV2State(state, dateKey) {
    if (!state) return state;
    if (!state.kernelMutations || typeof state.kernelMutations !== 'object') state.kernelMutations = {};
    if (!Number.isFinite(Number(state.kernelCores))) state.kernelCores = Math.max(0, state.ascensions || 0);
    if (!Number.isFinite(Number(state.dailyStreak))) state.dailyStreak = 0;
    if (!Array.isArray(state.dailyHistory)) state.dailyHistory = [];
    if (!Number.isFinite(Number(state.overclockRunSec))) state.overclockRunSec = 0;
    if (!Number.isFinite(Number(state.autoMeltCount))) state.autoMeltCount = 0;

    var today = dateKey || RatData.getTodayKey();
    if (!state.dailyPack || state.dailyPack.dateKey !== today) {
      // Anti-clock-jump guard: never reset backwards into an already-completed date!
      if (state.dailyHistory.indexOf(today) === -1) {
        state.dailyPack = RatData.generateDailySeedPack(today, state.nodeNum || 1);
      } else if (!state.dailyPack) {
        state.dailyPack = RatData.generateDailySeedPack(today, state.nodeNum || 1);
        state.dailyPack.contracts.forEach(function (c) { c.prog = c.target; c.claimed = true; });
        state.dailyPack.overclockUsed = true;
      }
    }
    return state;
  }

  function getUnlockedArcs(state) {
    var out = {};
    RatData.PROGRESSION_ARCS.forEach(function (arc) {
      out[arc.id] = !!arc.check(state || {});
    });
    return out;
  }

  function hasKernelMutation(state, id) {
    return !!(state && state.kernelMutations && state.kernelMutations[id]);
  }

  function buyKernelMutation(state, id) {
    ensureV2State(state);
    var def = RatData.KERNEL_MUTATIONS.find(function (m) { return m.id === id; });
    if (!def) return { ok: false, reason: 'unknown' };
    if (hasKernelMutation(state, id)) return { ok: false, reason: 'owned' };
    if ((state.kernelCores || 0) < def.cost) return { ok: false, reason: 'insufficient_cores' };
    state.kernelCores -= def.cost;
    state.kernelMutations[id] = true;
    return { ok: true, mutation: def };
  }

  function getActiveSynergies(state, ctx) {
    return RatData.COMBO_SYNERGIES.filter(function (syn) {
      return !!syn.active(state || {}, ctx || {});
    });
  }

  function getRollModifiers(state, ctx) {
    ensureV2State(state);
    var syns = getActiveSynergies(state, ctx);
    var luckMult = 1.0;
    var echoChance = 0;
    var dualChance = 0;
    var sellBonus = 0;
    var feverRate = 1.0;
    var shardRain = 0;

    syns.forEach(function (syn) {
      if (syn.echoChance) echoChance += syn.echoChance;
      if (syn.sellBonus) sellBonus += syn.sellBonus;
      if (syn.feverBonus) feverRate += syn.feverBonus;
      if (syn.luckPerDepth) luckMult += Math.min(2.0, ((state.swarmDepth || 1) - 1) * syn.luckPerDepth);
    });

    if (hasKernelMutation(state, 'DUAL_PULL')) dualChance += 0.22;
    if (hasKernelMutation(state, 'AUTO_SHATTER')) sellBonus += 0.40;
    if (hasKernelMutation(state, 'REDLINE_LOCK')) {
      feverRate *= 2.0;
      if (ctx && ctx.feverActive) luckMult += 0.50;
    }
    if (hasKernelMutation(state, 'CURSED_VARIANCE') && ctx && ctx.isHardLeg) {
      luckMult *= 1.65;
    }

    // Active Daily 3-Min Overclock modifier
    if ((state.overclockRunSec || 0) > 0 && state.dailyPack && state.dailyPack.modifier) {
      var mod = state.dailyPack.modifier;
      if (mod.luckMult) luckMult *= mod.luckMult;
      if (mod.echoBonus) echoChance += mod.echoBonus;
      if (mod.feverMult) feverRate *= mod.feverMult;
      if (mod.shardRain) shardRain += mod.shardRain;
    }

    return {
      luckMult: Math.round(luckMult * 1000) / 1000,
      echoChance: Math.min(0.65, echoChance),
      dualChance: Math.min(0.65, dualChance),
      sellBonus: sellBonus,
      feverRate: feverRate,
      shardRain: shardRain,
      activeSynergies: syns
    };
  }

  function advanceDailyContract(state, type, amount, dateKey) {
    ensureV2State(state, dateKey);
    var inc = Math.max(0, Number(amount) || 0);
    if (!inc || !state.dailyPack || !Array.isArray(state.dailyPack.contracts)) return [];
    var newlyCompleted = [];
    state.dailyPack.contracts.forEach(function (c) {
      if (c.type !== type || c.claimed) return;
      var wasDone = c.prog >= c.target;
      c.prog = Math.min(c.target, c.prog + inc);
      if (!wasDone && c.prog >= c.target) newlyCompleted.push(c);
    });
    return newlyCompleted;
  }

  function countClaimableDailies(state, dateKey) {
    ensureV2State(state, dateKey);
    if (!state.dailyPack || !Array.isArray(state.dailyPack.contracts)) return 0;
    return state.dailyPack.contracts.filter(function (c) { return !c.claimed && c.prog >= c.target; }).length;
  }

  function claimDailyContract(state, contractId, dateKey) {
    ensureV2State(state, dateKey);
    var pack = state.dailyPack;
    if (!pack || !Array.isArray(pack.contracts)) return { ok: false };
    var c = pack.contracts.find(function (x) { return x.id === contractId; });
    if (!c || c.claimed || c.prog < c.target) return { ok: false };

    c.claimed = true;
    state.hearts = (state.hearts || 0) + c.rewardHearts;
    state.shards = (state.shards || 0) + c.rewardShards;

    var allDone = pack.contracts.every(function (x) { return x.claimed; });
    var streakBonus = null;
    if (allDone && state.dailyHistory.indexOf(pack.dateKey) === -1) {
      state.dailyHistory.push(pack.dateKey);
      if (state.dailyHistory.length > 30) state.dailyHistory = state.dailyHistory.slice(-30);
      state.dailyStreak = (state.dailyStreak || 0) + 1;
      // 7-day rolling streak bonus!
      var bonusShards = (state.dailyStreak % 7 === 0) ? 8 : 3;
      state.shards = (state.shards || 0) + bonusShards;
      streakBonus = { streak: state.dailyStreak, bonusShards: bonusShards };
    }
    return { ok: true, contract: c, streakBonus: streakBonus };
  }

  function startDailyOverclock(state, dateKey) {
    ensureV2State(state, dateKey);
    if (!state.dailyPack || state.dailyPack.overclockUsed) return { ok: false, reason: 'already_used' };
    state.dailyPack.overclockUsed = true;
    state.overclockRunSec = 180; // 3 full minutes!
    return { ok: true, modifier: state.dailyPack.modifier };
  }

  return {
    ensureV2State: ensureV2State,
    getUnlockedArcs: getUnlockedArcs,
    hasKernelMutation: hasKernelMutation,
    buyKernelMutation: buyKernelMutation,
    getActiveSynergies: getActiveSynergies,
    getRollModifiers: getRollModifiers,
    advanceDailyContract: advanceDailyContract,
    countClaimableDailies: countClaimableDailies,
    claimDailyContract: claimDailyContract,
    startDailyOverclock: startDailyOverclock
  };
});
