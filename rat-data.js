(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.RatData = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var VERSION = '2.0.0';

  // 4-Arc Map of Gameplay Time (Progressive Disclosure — UI unfolds with real milestones!)
  var PROGRESSION_ARCS = [
    {
      id: 'arc0_camp',
      name: 'TTY0 · CAMP',
      timeWindow: '0–5 min',
      unlockDesc: 'Active from start — open chests, pull tags, build rhythm.',
      check: function () { return true; }
    },
    {
      id: 'arc1_builds',
      name: 'BUILDS & SYNERGIES',
      timeWindow: '5–45 min',
      unlockDesc: 'Unlocks at 3 chests opened — Gear Bay & interactive combo synergies.',
      check: function (s) { return (s.chestsOpened || 0) >= 3 || (s.ascensions || 0) >= 1; }
    },
    {
      id: 'arc2_dailies',
      name: 'TTY2 · DAILY CONTRACTS',
      timeWindow: 'Day 1+',
      unlockDesc: 'Unlocks at 6 chests opened — offline seeded daily contracts & overclock runs.',
      check: function (s) { return (s.chestsOpened || 0) >= 6 || (s.ascensions || 0) >= 1; }
    },
    {
      id: 'arc3_swarm',
      name: 'TTY1 · SWARM MINE',
      timeWindow: '1–10 hrs',
      unlockDesc: 'Unlocks at 12 chests opened or Node 2 — swipe left to deploy ASCII mining bots.',
      check: function (s) { return (s.chestsOpened || 0) >= 12 || (s.nodeNum || 1) >= 2 || (s.ascensions || 0) >= 1; }
    },
    {
      id: 'arc4_kernel',
      name: 'TTY2 · KERNEL REBOOT',
      timeWindow: 'Day 3–30+',
      unlockDesc: 'Unlocks at Node 3 or first Ascension — permanent rule-bending Kernel Mutations.',
      check: function (s) { return (s.nodeNum || 1) >= 3 || (s.ascensions || 0) >= 1 || (s.chestsOpened || 0) >= 40; }
    }
  ];

  // Interactive Combo Synergies (real rule-changing procs, not flat +5% stat sticks!)
  var COMBO_SYNERGIES = [
    {
      id: 'ECHO_PULL',
      name: 'ECHO_PULL.SO',
      reqText: '2+ EQUIPPED GEAR',
      desc: '14% chance any chest pull triggers a free bonus echo pull at +1.4x luck.',
      active: function (s) { return (s.equippedGear || []).length >= 2; },
      echoChance: 0.14
    },
    {
      id: 'SHARD_MELT',
      name: 'SHARD_MELT.SH',
      reqText: '1+ ACTIVE TAG SET',
      desc: 'Duplicate common pulls feed +25% extra ♥ and +12% faster Redline fever charge.',
      active: function (s, ctx) { return ((ctx && ctx.activeSets) || 0) >= 1; },
      sellBonus: 0.25,
      feverBonus: 0.12
    },
    {
      id: 'DEEP_SYNAPSE',
      name: 'DEEP_SYNAPSE.KO',
      reqText: 'SWARM DEPTH >= 3',
      desc: 'Swarm mining depth feeds +15% luck per stratum into Camp chest pulls.',
      active: function (s) { return (s.swarmDepth || 1) >= 3; },
      luckPerDepth: 0.15
    }
  ];

  // Kernel Mutations (Permanent rule-benders unlocked with Kernel Cores on Reboot/Ascend)
  var KERNEL_MUTATIONS = [
    {
      id: 'DUAL_PULL',
      name: 'FORK_CHEST()',
      cost: 1,
      desc: '22% chance every chest rolls twice and keeps the rarer tag.',
      effect: { dualChance: 0.22 }
    },
    {
      id: 'AUTO_SHATTER',
      name: 'AUTO_SHATTER',
      cost: 1,
      desc: 'Duplicate Commons auto-melt for +40% ♥ and +1 ◈ Shard every 10 melts.',
      effect: { sellMult: 1.40, shardEvery: 10 }
    },
    {
      id: 'REDLINE_LOCK',
      name: 'REDLINE_LOCK',
      cost: 2,
      desc: 'Redline Fever charges 2x faster and grants +0.5x extra luck while active.',
      effect: { feverRate: 2.0, feverLuck: 0.5 }
    },
    {
      id: 'STRATA_DRILL',
      name: 'STRATA_DRILL',
      cost: 2,
      desc: 'Swarm bots mine 2x faster and Black Boxes drop +2 bonus ◈ Shards.',
      effect: { swarmMult: 2.0, boxShards: 2 }
    },
    {
      id: 'CURSED_VARIANCE',
      name: 'CURSED_SEED',
      cost: 3,
      desc: 'Hard >>HACK legs gain +65% Rare+ luck multiplier and guaranteed +1 ◈ Shard.',
      effect: { hardLuckMult: 1.65, hardShard: 1 }
    }
  ];

  // Offline Daily Seeded Overclock Modifiers (deterministic per local YYYY-MM-DD!)
  var DAILY_MODIFIERS = [
    { id: 'GLASS_CANNON', name: 'GLASS CANNON', desc: '×2.0 LUCK · FASTER CHESTS FOR 3 MIN', luckMult: 2.0, speedMult: 1.35 },
    { id: 'ECHO_CHAMBER', name: 'ECHO CHAMBER', desc: '+25% DOUBLE-PULL ECHO CHANCE FOR 3 MIN', luckMult: 1.35, echoBonus: 0.25 },
    { id: 'SHARD_RAIN',   name: 'SHARD RAIN',   desc: '+1 ◈ SHARD ON EVERY RARE+ PULL FOR 3 MIN', luckMult: 1.5, shardRain: 1 },
    { id: 'REDLINE_SURGE',name: 'REDLINE SURGE',desc: '2.5× FEVER CHARGE · ×1.65 LUCK FOR 3 MIN', luckMult: 1.65, feverMult: 2.5 }
  ];

  // Daily Contract Templates (3 distinct contracts seeded deterministically per day!)
  var DAILY_CONTRACT_POOL = [
    { id: 'open_chests',  type: 'chests',  label: 'CRACK {n} CHESTS AT CAMP',         baseTarget: 8,  rewardHearts: 180, rewardShards: 2 },
    { id: 'pull_rare',    type: 'rare',    label: 'PULL {n} UNCOMMON+ TAGS',          baseTarget: 3,  rewardHearts: 240, rewardShards: 3 },
    { id: 'hack_legs',    type: 'legs',    label: 'COMPLETE {n} >>HACK RUN(S)',       baseTarget: 1,  rewardHearts: 220, rewardShards: 2 },
    { id: 'redline_hits', type: 'fever',   label: 'TRIGGER REDLINE FEVER {n} TIME(S)',baseTarget: 1,  rewardHearts: 260, rewardShards: 3 },
    { id: 'swarm_mine',   type: 'swarm',   label: 'MINE {n} SWARM TOKENS (⌘)',        baseTarget: 60, rewardHearts: 250, rewardShards: 3 },
    { id: 'sell_tags',    type: 'sell',    label: 'RECYCLE {n} SPARE TAGS',           baseTarget: 5,  rewardHearts: 160, rewardShards: 2 }
  ];

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashDateKey(dateKey) {
    var s = String(dateKey || '2026-01-01');
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function getTodayKey(dateObj) {
    var d = dateObj instanceof Date ? dateObj : new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function generateDailySeedPack(dateKey, nodeNum) {
    var key = dateKey || getTodayKey();
    var rng = mulberry32(hashDateKey('RATRNG:' + key));
    var scale = Math.max(1, Math.min(4, Math.floor(1 + ((nodeNum || 1) - 1) * 0.45)));
    var pool = DAILY_CONTRACT_POOL.slice();
    // Deterministic Fisher-Yates shuffle
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    var picked = pool.slice(0, 3).map(function (tpl) {
      var target = Math.max(1, Math.round(tpl.baseTarget * (tpl.type === 'legs' || tpl.type === 'fever' ? 1 : scale)));
      return {
        id: tpl.id,
        type: tpl.type,
        label: tpl.label.replace('{n}', String(target)),
        target: target,
        prog: 0,
        claimed: false,
        rewardHearts: Math.round(tpl.rewardHearts * scale),
        rewardShards: tpl.rewardShards + (scale > 2 ? 1 : 0)
      };
    });
    var mod = DAILY_MODIFIERS[Math.floor(rng() * DAILY_MODIFIERS.length)];
    return {
      dateKey: key,
      modifier: mod,
      overclockUsed: false,
      contracts: picked
    };
  }

  return {
    VERSION: VERSION,
    PROGRESSION_ARCS: PROGRESSION_ARCS,
    COMBO_SYNERGIES: COMBO_SYNERGIES,
    KERNEL_MUTATIONS: KERNEL_MUTATIONS,
    DAILY_MODIFIERS: DAILY_MODIFIERS,
    DAILY_CONTRACT_POOL: DAILY_CONTRACT_POOL,
    getTodayKey: getTodayKey,
    generateDailySeedPack: generateDailySeedPack
  };
});
