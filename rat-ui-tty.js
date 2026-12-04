(function (root) {
  'use strict';

  function initTTY(api) {
    if (!api || !root.RatData || !root.RatSim) return;
    var state = api.state;
    var RatData = root.RatData;
    var RatSim = root.RatSim;
    RatSim.ensureV2State(state);

    // Inject crisp tty console bar + tty2 full-panel overlay styles (zero visual clutter!)
    var style = document.createElement('style');
    style.textContent = [
      '#tty-bar{position:fixed;left:14px;bottom:86px;z-index:26;display:flex;gap:6px;pointer-events:auto;}',
      '.tty-tab{background:rgba(10,11,14,0.82);border:1px solid rgba(161,168,184,0.34);color:var(--signal);font-family:var(--font-ui);font-size:11px;letter-spacing:0.10em;padding:5px 9px;cursor:pointer;border-radius:2px;transition:border-color .15s,color .15s;}',
      '.tty-tab.active{border-color:var(--accent);color:var(--accent);background:rgba(244,246,250,0.08);}',
      '.tty-tab.notify{border-color:#ff1e38;color:#ff4d63;}',
      '.tty-tab.hidden{display:none !important;}',
      '#tty2-panel{position:fixed;inset:0;z-index:42;background:rgba(7,8,11,0.96);display:none;flex-direction:column;padding:20px 22px;overflow-y:auto;font-family:var(--font-ui);color:var(--accent);}',
      '#tty2-panel.open{display:flex;}',
      '.tty2-hdr{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(244,246,250,0.22);padding-bottom:10px;margin-bottom:14px;}',
      '.tty2-title{font-size:16px;font-weight:800;letter-spacing:0.14em;color:#f4f6fa;}',
      '.tty2-close{background:none;border:1px solid rgba(244,246,250,0.4);color:#f4f6fa;padding:4px 10px;cursor:pointer;font-size:12px;letter-spacing:0.1em;}',
      '.tty2-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;max-width:980px;width:100%;margin:0 auto;}',
      '.tty2-card{border:1px solid rgba(161,168,184,0.32);background:rgba(16,18,24,0.88);padding:12px 14px;border-radius:2px;}',
      '.tty2-sec{font-size:11px;letter-spacing:0.14em;color:#4dff9e;margin-bottom:8px;font-weight:700;}',
      '.tty2-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:7px 0;border-top:1px solid rgba(161,168,184,0.14);font-size:12px;}',
      '.tty2-row:first-of-type{border-top:none;}',
      '.tty2-btn{background:rgba(244,246,250,0.08);border:1px solid rgba(244,246,250,0.45);color:#f4f6fa;padding:5px 10px;font-size:11px;letter-spacing:0.08em;cursor:pointer;white-space:nowrap;}',
      '.tty2-btn.ready{border-color:#4dff9e;color:#4dff9e;background:rgba(77,255,158,0.12);}',
      '.tty2-btn:disabled{opacity:0.42;cursor:default;}',
      '.tty2-streak{display:flex;gap:6px;margin:8px 0 4px;font-size:14px;letter-spacing:0.12em;}',
      '.tty2-arc{font-size:11px;padding:4px 0;color:var(--signal);}',
      '.tty2-arc.on{color:#f4f6fa;}'
    ].join('\n');
    document.head.appendChild(style);

    // Create minimal tty console switcher bar
    var bar = document.createElement('div');
    bar.id = 'tty-bar';
    bar.innerHTML =
      '<button id="tty-btn-1" class="tty-tab hidden" type="button">‹ TTY1:MINE</button>' +
      '<button id="tty-btn-0" class="tty-tab active" type="button">TTY0:CAMP</button>' +
      '<button id="tty-btn-2" class="tty-tab hidden" type="button">TTY2:DAILY ›</button>';
    document.body.appendChild(bar);

    // Create dedicated full-screen TTY2 console (Daily Contracts + Overclock + Synergies + Kernel + Time Map)
    var panel = document.createElement('div');
    panel.id = 'tty2-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'TTY2 Daily and Kernel Console');
    document.body.appendChild(panel);

    var currentTTY = 0;

    function syncProgressiveHUD() {
      RatSim.ensureV2State(state);
      var arcs = RatSim.getUnlockedArcs(state);
      var b1 = document.getElementById('tty-btn-1');
      var b0 = document.getElementById('tty-btn-0');
      var b2 = document.getElementById('tty-btn-2');
      var swarmPill = document.getElementById('swarm-pill');
      var gearBtn = document.getElementById('btn-gear');

      // Progressive disclosure: hide locked clutter in Arc 0 (Minutes 0-5)!
      if (b1) b1.classList.toggle('hidden', !arcs.arc3_swarm);
      if (b2) {
        b2.classList.toggle('hidden', !arcs.arc2_dailies);
        var claimable = RatSim.countClaimableDailies(state);
        b2.classList.toggle('notify', claimable > 0);
        b2.textContent = claimable > 0 ? ('TTY2:DAILY [' + claimable + '] ›') : 'TTY2:DAILY ›';
      }
      if (swarmPill) swarmPill.style.display = arcs.arc3_swarm ? '' : 'none';
      if (gearBtn) gearBtn.style.opacity = arcs.arc1_builds ? '1' : '0.45';

      if (b0) b0.classList.toggle('active', currentTTY === 0);
      if (b1) b1.classList.toggle('active', currentTTY === 1);
      if (b2) b2.classList.toggle('active', currentTTY === 2);
    }

    function renderTTY2() {
      RatSim.ensureV2State(state);
      var arcs = RatSim.getUnlockedArcs(state);
      var pack = state.dailyPack;
      var streak = state.dailyStreak || 0;
      var filled = streak % 7 === 0 && streak > 0 ? 7 : (streak % 7);
      var boxes = '';
      for (var i = 0; i < 7; i++) boxes += (i < filled ? '<span style="color:#4dff9e">■</span>' : '<span style="color:rgba(161,168,184,0.35)">□</span>');

      var mod = pack.modifier;
      var ocSec = Math.ceil(state.overclockRunSec || 0);
      var ocBtnLabel = ocSec > 0 ? ('ACTIVE ' + ocSec + 's') : (pack.overclockUsed ? 'USED TODAY' : 'RUN 3:00');

      var contractsHtml = pack.contracts.map(function (c) {
        var ready = !c.claimed && c.prog >= c.target;
        var lbl = c.claimed ? 'CLAIMED' : (ready ? 'CLAIM' : (c.prog + '/' + c.target));
        return '<div class="tty2-row">' +
          '<div><div>' + c.label + '</div><div style="opacity:0.65;font-size:11px;">+♥' + c.rewardHearts + ' · +' + c.rewardShards + ' ◈</div></div>' +
          '<button class="tty2-btn' + (ready ? ' ready' : '') + '" data-claim="' + c.id + '"' + (ready ? '' : ' disabled') + '>' + lbl + '</button>' +
        '</div>';
      }).join('');

      var mods = RatSim.getRollModifiers(state, { activeSets: api.getActiveSetCount ? api.getActiveSetCount() : 0 });
      var synHtml = RatData.COMBO_SYNERGIES.map(function (syn) {
        var on = mods.activeSynergies.some(function (x) { return x.id === syn.id; });
        return '<div class="tty2-row">' +
          '<div><div style="color:' + (on ? '#4dff9e' : '#a1a8b8') + '">' + (on ? '● ' : '○ ') + syn.name + '</div>' +
          '<div style="opacity:0.72;font-size:11px;">' + syn.desc + '</div></div>' +
          '<span style="font-size:10px;opacity:0.75;white-space:nowrap;">' + syn.reqText + '</span>' +
        '</div>';
      }).join('');

      var kernelHtml = RatData.KERNEL_MUTATIONS.map(function (km) {
        var owned = RatSim.hasKernelMutation(state, km.id);
        var canBuy = !owned && arcs.arc4_kernel && (state.kernelCores || 0) >= km.cost;
        return '<div class="tty2-row">' +
          '<div><div style="color:' + (owned ? '#4dff9e' : '#f4f6fa') + '">' + km.name + '</div>' +
          '<div style="opacity:0.72;font-size:11px;">' + km.desc + '</div></div>' +
          '<button class="tty2-btn' + (canBuy ? ' ready' : '') + '" data-km="' + km.id + '"' + (canBuy ? '' : ' disabled') + '>' +
          (owned ? 'ACTIVE' : (km.cost + ' CORE')) + '</button>' +
        '</div>';
      }).join('');

      var mapHtml = RatData.PROGRESSION_ARCS.map(function (a) {
        var on = !!arcs[a.id];
        return '<div class="tty2-arc' + (on ? ' on' : '') + '">' + (on ? '[✓] ' : '[ ] ') + a.name + ' (' + a.timeWindow + ') — ' + a.unlockDesc + '</div>';
      }).join('');

      panel.innerHTML =
        '<div class="tty2-hdr">' +
          '<div class="tty2-title">&gt; TTY2 // DAILY SEED [' + pack.dateKey + '] · CORES: ' + (state.kernelCores || 0) + ' · ◈' + (state.shards || 0) + '</div>' +
          '<button id="tty2-close" class="tty2-close" type="button">[ ‹ TTY0 CAMP ]</button>' +
        '</div>' +
        '<div class="tty2-grid">' +
          '<div class="tty2-card">' +
            '<div class="tty2-sec">&gt; DAILY CONTRACTS · STREAK ' + streak + 'D</div>' +
            '<div class="tty2-streak">' + boxes + '</div>' +
            contractsHtml +
            '<div class="tty2-row" style="margin-top:8px;border-top:1px solid rgba(255,30,56,0.35);padding-top:10px;">' +
              '<div><div style="color:#ff4d63;">DAILY OVERCLOCK: ' + mod.name + '</div><div style="opacity:0.75;font-size:11px;">' + mod.desc + '</div></div>' +
              '<button id="tty2-oc-btn" class="tty2-btn' + (!pack.overclockUsed ? ' ready' : '') + '"' + (pack.overclockUsed ? ' disabled' : '') + '>' + ocBtnLabel + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="tty2-card">' +
            '<div class="tty2-sec">&gt; ACTIVE COMBO SYNERGIES (×' + mods.luckMult.toFixed(2) + ' LUCK)</div>' +
            synHtml +
          '</div>' +
          '<div class="tty2-card">' +
            '<div class="tty2-sec">&gt; KERNEL MUTATIONS ' + (arcs.arc4_kernel ? '(REBOOT CORES: ' + (state.kernelCores || 0) + ')' : '(LOCKED · REACH NODE 3 / ASCEND)') + '</div>' +
            kernelHtml +
          '</div>' +
          '<div class="tty2-card">' +
            '<div class="tty2-sec">&gt; GAMEPLAY TIME MAP</div>' +
            mapHtml +
          '</div>' +
        '</div>';

      var closeBtn = document.getElementById('tty2-close');
      if (closeBtn) closeBtn.addEventListener('click', function () { switchTTY(0); });

      panel.querySelectorAll('[data-claim]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var res = RatSim.claimDailyContract(state, btn.getAttribute('data-claim'));
          if (res.ok) {
            if (api.onReward) api.onReward('DAILY CLAIMED', '+♥' + res.contract.rewardHearts + ' +' + res.contract.rewardShards + ' ◈');
            if (res.streakBonus && api.onReward) api.onReward('STREAK ' + res.streakBonus.streak + 'D', '+' + res.streakBonus.bonusShards + ' ◈ BONUS');
            api.saveAndSync();
            renderTTY2();
            syncProgressiveHUD();
          }
        });
      });

      var ocBtn = document.getElementById('tty2-oc-btn');
      if (ocBtn) {
        ocBtn.addEventListener('click', function () {
          var r = RatSim.startDailyOverclock(state);
          if (r.ok) {
            if (api.onReward) api.onReward('DAILY OVERCLOCK', r.modifier.name + ' (3:00)');
            api.saveAndSync();
            switchTTY(0);
          }
        });
      }

      panel.querySelectorAll('[data-km]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var r = RatSim.buyKernelMutation(state, btn.getAttribute('data-km'));
          if (r.ok) {
            if (api.onReward) api.onReward('KERNEL PATCHED', r.mutation.name);
            api.saveAndSync();
            renderTTY2();
            syncProgressiveHUD();
          }
        });
      });
    }

    function switchTTY(target) {
      var arcs = RatSim.getUnlockedArcs(state);
      if (target === 1 && !arcs.arc3_swarm) return;
      if (target === 2 && !arcs.arc2_dailies) return;
      currentTTY = target;

      if (target === 2) {
        if (api.closeDrawer) api.closeDrawer();
        renderTTY2();
        panel.classList.add('open');
      } else if (target === 1) {
        panel.classList.remove('open');
        if (api.openSwarm) api.openSwarm();
      } else {
        panel.classList.remove('open');
        if (api.closeDrawer) api.closeDrawer();
      }
      syncProgressiveHUD();
    }

    document.getElementById('tty-btn-0').addEventListener('click', function () { switchTTY(0); });
    document.getElementById('tty-btn-1').addEventListener('click', function () { switchTTY(1); });
    document.getElementById('tty-btn-2').addEventListener('click', function () { switchTTY(2); });

    // Clean horizontal console switching: Left -> TTY1 (Swarm), Right -> TTY2 (Daily/Kernel), Escape -> TTY0
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && currentTTY !== 0) { switchTTY(0); return; }
      if (e.key === 'ArrowRight') {
        if (currentTTY === 1) switchTTY(0);
        else if (currentTTY === 0) switchTTY(2);
      } else if (e.key === 'ArrowLeft') {
        if (currentTTY === 2) switchTTY(0);
        else if (currentTTY === 0) switchTTY(1);
      }
    });

    // Tick daily overclock timer & keep HUD synced
    setInterval(function () {
      if ((state.overclockRunSec || 0) > 0) {
        state.overclockRunSec = Math.max(0, state.overclockRunSec - 1);
      }
      syncProgressiveHUD();
    }, 1000);

    syncProgressiveHUD();
    return { switchTTY: switchTTY, syncProgressiveHUD: syncProgressiveHUD, renderTTY2: renderTTY2 };
  }

  root.RatTTY = { init: initTTY };
})(typeof self !== 'undefined' ? self : this);
