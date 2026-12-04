/* RATRNG v6.0.2 — Hierarchical Articulated Cyber-Cat Rig, Deep State-Driven Animation Suite, Target-Specific Sweet-Talk Hacking Stream, Extruded 3D //HACK & //PET, & Portrait Polish */
(function (root) {
  'use strict';

  const HW_TARGETS = [
    { id: 'pi',     code: 'PI-04',   name: 'RASPBERRY PI', bias: '+45% SHARDS',  bonus: { shards: 1.45 } },
    { id: 'cam',    code: 'CAM-07',  name: 'CCTV CAMERA',  bias: '+60% FEVER',   bonus: { fever: 1.60 } },
    { id: 'crt',    code: 'CRT-99',  name: 'CRT TERMINAL', bias: '+35% RARE+',   bonus: { rare: 1.35 } },
    { id: 'router', code: 'RTR-88',  name: 'RACK ROUTER',  bias: '+50% PET XP',  bonus: { petXp: 1.50 } },
    { id: 'deck',   code: 'DECK-0X', name: 'CYBERDECK',    bias: '+25% JACKPOT', bonus: { all: 1.25 } }
  ];

  const PET_STAGES = [
    { stage: 0, name: 'BIT_RAT',         ascii: '/\\_/\\\n( o.o )',    reqXp: 0,    rate: 0.25,  trick: 'SCAVENGE: passive scrap siphon' },
    { stage: 1, name: 'VISOR_RAT',       ascii: '/\\_/\\\n[ === ]',    reqXp: 120,  rate: 0.85,  trick: 'SNIFF: reveals node reward bias' },
    { stage: 2, name: 'ORBIT_DAEMON',    ascii: 'o /\\_/\\ o\n  [=^=]', reqXp: 380,  rate: 2.4, trick: 'ZAP: +18% luck & faster fever' },
    { stage: 3, name: 'KERNEL_FAMILIAR', ascii: '* /\\_/\\ *\n <[@@@]>', reqXp: 900,  rate: 6.5, trick: 'OVERCLOCK PURR: +35% yields' }
  ];

  const UNLOCK_DEFS = [
    {
      id: 'pet',
      atCracks: 8,
      title: '> SIGNAL ACQUIRED: //PET',
      body: 'After 8 hacked nodes, a stray wireframe daemon followed you home.\nTap //PET on the left to feed it scrap and evolve it.',
      mentorFace: '/(o_o)\\',
      speaker: '/(o_o)\\  STRAY DAEMON',
      learnText: 'I FOLLOWED YOU OUT OF THE NODE. FEED ME SCRAP TO EVOLVE!'
    },
    {
      id: 'gear',
      atCracks: 20,
      title: '> SIGNAL ACQUIRED: ‹ SWIPE GEAR',
      body: 'Swipe left anywhere on screen to open the Gear Forge & Combo Synergies.',
      mentorFace: '(=^･ω･^=)',
      speaker: '(=^･ω･^=)  FORGE CAT',
      learnText: 'SWIPE LEFT ANYTIME TO FORGE SALVAGE INTO GEAR!'
    },
    {
      id: 'daily',
      atCracks: 45,
      title: '> SIGNAL ACQUIRED: DAILY ›',
      body: 'Swipe right anywhere on screen for Daily Contracts & Kernel Reboot.',
      mentorFace: '[SYS_0x]',
      speaker: '[SYS_0x]  KERNEL OPS',
      learnText: 'SWIPE RIGHT FOR DAILY CONTRACTS & KERNEL REBOOT!'
    }
  ];

  function ensurePetState(state) {
    if (!state.v3Pet) state.v3Pet = { xp: 0, stage: 0, mood: 0.72, scrap: 0, boops: 0 };
    if (!state.v3UnlocksSeen) state.v3UnlocksSeen = {};
    if (typeof state.v3HwIdx !== 'number') state.v3HwIdx = 0;
    let st = 0;
    for (let i = PET_STAGES.length - 1; i >= 0; i--) {
      if (state.v3Pet.xp >= PET_STAGES[i].reqXp) { st = i; break; }
    }
    state.v3Pet.stage = st;
    return state.v3Pet;
  }

  // ---------------------------------------------------------
  // CLEAN CONTINUOUS 3D EXTRUDED VECTOR LETTERS (THREE.ExtrudeGeometry — ZERO INTERNAL WIRES!)
  // Normalized to x in [0..1], y in [0..1]
  // ---------------------------------------------------------
  function makeGlyphShape(THREE, ch) {
    const sh = new THREE.Shape();
    const poly = (pts) => {
      sh.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], pts[i][1]);
      sh.closePath();
    };
    const hole = (pts) => {
      const p = new THREE.Path();
      p.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], pts[i][1]);
      p.closePath();
      sh.holes.push(p);
    };

    if (ch === '/') {
      poly([[0.05,0],[0.38,0],[0.88,1],[0.55,1]]);
    } else if (ch === 'H') {
      poly([[0,0],[0.30,0],[0.30,0.38],[0.70,0.38],[0.70,0],[1,0],[1,1],[0.70,1],[0.70,0.64],[0.30,0.64],[0.30,1],[0,1]]);
    } else if (ch === 'A') {
      poly([[0,0],[0.30,0],[0.30,0.28],[0.70,0.28],[0.70,0],[1,0],[1,0.78],[0.78,1],[0.22,1],[0,0.78]]);
      hole([[0.30,0.52],[0.70,0.52],[0.70,0.76],[0.30,0.76]]);
    } else if (ch === 'C') {
      poly([[0.18,0],[1,0],[1,0.26],[0.32,0.26],[0.32,0.74],[1,0.74],[1,1],[0.18,1],[0,0.82],[0,0.18]]);
    } else if (ch === 'K') {
      poly([[0,0],[0.30,0],[0.30,0.36],[0.68,0],[1,0],[1,0.16],[0.58,0.52],[1,0.86],[1,1],[0.68,1],[0.30,0.64],[0.30,1],[0,1]]);
    } else if (ch === 'P') {
      poly([[0,0],[0.30,0],[0.30,0.34],[0.82,0.34],[1,0.50],[1,0.84],[0.82,1],[0,1]]);
      hole([[0.30,0.58],[0.70,0.58],[0.70,0.76],[0.30,0.76]]);
    } else if (ch === 'E') {
      poly([[0,0],[1,0],[1,0.24],[0.30,0.24],[0.30,0.40],[0.86,0.40],[0.86,0.62],[0.30,0.62],[0.30,0.76],[1,0.76],[1,1],[0,1]]);
    } else if (ch === 'T') {
      poly([[0.35,0],[0.65,0],[0.65,0.74],[1,0.74],[1,1],[0,1],[0,0.74],[0.35,0.74]]);
    } else {
      return null;
    }
    return sh;
  }

  function makeTrue3DTextMesh(THREE, word, letterW, letterH, depth, faceHex, sideHex) {
    const group = new THREE.Group();
    const faceMat = new THREE.MeshBasicMaterial({ color: faceHex, depthTest: false, depthWrite: false });
    const sideMat = new THREE.MeshBasicMaterial({ color: sideHex, depthTest: false, depthWrite: false });
    const mats = [faceMat, sideMat];

    const gap = letterW * 0.18;
    let cursorX = 0;

    for (let i = 0; i < word.length; i++) {
      const ch = word[i];
      const shape = makeGlyphShape(THREE, ch);
      if (!shape) { cursorX += letterW * 0.5; continue; }
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: depth,
        bevelEnabled: false,
        curveSegments: 1,
        steps: 1
      });
      geo.scale(letterW, letterH, 1);
      geo.translate(0, -letterH * 0.5, -depth * 0.5);
      const mesh = new THREE.Mesh(geo, mats);
      mesh.position.x = cursorX;
      mesh.renderOrder = 1005;
      group.add(mesh);
      cursorX += (ch === '/' ? letterW * 0.85 : letterW) + gap;
    }
    group.userData.totalWidth = cursorX - gap;
    return group;
  }

  function initV3World(ctx) {
    const {
      THREE, scene, camera, stageRoot, chestRig, dollRig,
      MAT, makeThickPart, makeAsciiBillboard, asciiChestMat, state, saveState, drawFace, getSweatSprite, faceMat, getBodyPivot,
      syncHUD, onHackClick, onOpenDaily
    } = ctx;

    ensurePetState(state);

    // ---------------------------------------------------------
    // 0. LIVE v5.3.0 HIERARCHICAL ARTICULATED RIG
    //    Exact approved silhouette (solid white upper arms/thighs, wireframe skirt, buttonless V-neck,
    //    floating mouthless 3D face, tall pierced ears, lush spiky mane, 3-stripe leg-warmers)
    //    nested under pelvis -> skirt / hips->knees / spine -> shoulders->elbows->wrists / neck -> ears & mane
    // ---------------------------------------------------------
    function buildV5Mascot() {
      const piv = getBodyPivot ? getBodyPivot() : null;
      if (!piv || !faceMat) return null;
      piv.children.forEach((ch) => { ch.visible = false; });

      const v5Root = new THREE.Group();
      v5Root.scale.setScalar(0.86);
      piv.add(v5Root);

      // Custom hero charcoal-gray interior shader (subtle 2-tone cel + soft rim lift so she separates cleanly from pitch-black stage)
      const heroTimeUniform = { value: 0.0 };
      const mBlack = new THREE.ShaderMaterial({
        uniforms: { uTime: heroTimeUniform },
        vertexShader: `
          varying vec3 vNormalW;
          varying vec3 vViewDir;
          varying float vY;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vNormalW = normalize(mat3(modelMatrix) * normal);
            vViewDir = normalize(cameraPosition - wp.xyz);
            vY = position.y;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          varying vec3 vNormalW;
          varying vec3 vViewDir;
          varying float vY;
          void main() {
            vec3 n = normalize(vNormalW);
            vec3 v = normalize(vViewDir);
            float ndl = dot(n, normalize(vec3(0.35, 0.82, 0.55)));
            float cel = smoothstep(-0.10, 0.25, ndl);
            float fres = pow(1.0 - max(dot(n, v), 0.0), 2.4);
            vec3 shadowGray = vec3(0.145, 0.158, 0.192);
            vec3 midGray    = vec3(0.225, 0.242, 0.285);
            vec3 rimTint    = vec3(0.380, 0.410, 0.485);
            vec3 col = mix(shadowGray, midGray, cel * 0.85) + rimTint * fres * 0.34;
            gl_FragColor = vec4(col, 1.0);
          }
        `
      });

      const mWhite = MAT.solidAccent;
      const mRed = MAT.solidRed;

      // Custom hero line shader (slightly bolder silhouette extrusion + crisp cool-ice to subtle rose-silver rim tint)
      const mOutW = new THREE.ShaderMaterial({
        side: THREE.BackSide,
        uniforms: { uTime: heroTimeUniform },
        vertexShader: `
          uniform float uTime;
          varying float vRimY;
          void main() {
            float pulse = 1.0 + sin(uTime * 2.2) * 0.04;
            vec3 pos = position + normal * (0.049 * pulse);
            vec4 wp = modelMatrix * vec4(pos, 1.0);
            vRimY = clamp((wp.y + 1.3) * 0.45, 0.0, 1.0);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          varying float vRimY;
          void main() {
            vec3 lowerSilver = vec3(0.90, 0.85, 0.90);
            vec3 upperIce    = vec3(0.97, 0.99, 1.00);
            vec3 col = mix(lowerSilver, upperIce, vRimY);
            gl_FragColor = vec4(col, 1.0);
          }
        `
      });

      // Crisp dark-slate ink outline for her solid white upper arms & thighs
      const mOutB = new THREE.ShaderMaterial({
        side: THREE.BackSide,
        vertexShader: `
          void main() {
            vec3 pos = position + normal * 0.038;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          void main() {
            gl_FragColor = vec4(0.11, 0.12, 0.15, 1.0);
          }
        `
      });

      const mWire = new THREE.MeshBasicMaterial({ color: 0xeef3ff, wireframe: true, transparent: true, opacity: 0.92 });

      function pPart(geo, fill, out, wire) {
        const g = new THREE.Group();
        g.add(new THREE.Mesh(geo, fill || mBlack));
        g.add(new THREE.Mesh(geo, out || mOutW));
        if (wire) { const w = new THREE.Mesh(geo, mWire); w.scale.setScalar(1.02); g.add(w); }
        return g;
      }
      function ext2D(pts, df, db, fill, out) {
        const sh = new THREE.Shape();
        sh.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], pts[i][1]);
        sh.closePath();
        const geo = new THREE.ExtrudeGeometry(sh, {
          depth: df + db, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.02, bevelSegments: 1, curveSegments: 2
        });
        geo.translate(0, 0, -db);
        geo.computeVertexNormals();
        return pPart(geo, fill || mBlack, out || mOutW, false);
      }

      // Root anatomical pelvis pivot (world y = 0.96)
      const pelvisPivot = new THREE.Group();
      pelvisPivot.position.set(0, 0.96, 0);
      v5Root.add(pelvisPivot);

      // 1. Articulated Legs: hip -> white thigh -> knee -> 3-stripe flared black leg-warmer
      const v5Hips = [];
      const v5Knees = [];
      [-1, 1].forEach((s) => {
        const hip = new THREE.Group();
        hip.position.set(s * 0.21, -0.04, 0);
        const thigh = pPart(new THREE.CylinderGeometry(0.14, 0.16, 0.38, 10), mWhite, mOutB, false);
        thigh.position.y = -0.18;
        hip.add(thigh);

        const knee = new THREE.Group();
        knee.position.set(0, -0.36, 0);
        const warmer = pPart(new THREE.CylinderGeometry(0.175, 0.255, 0.56, 10), mBlack, mOutW, false);
        warmer.position.y = -0.28;
        knee.add(warmer);
        [-0.42, -0.29, -0.16].forEach((sy, idx) => {
          const st = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.036, 0.04), mWhite);
          st.position.set(0, sy, 0.20 + (2 - idx) * 0.02);
          knee.add(st);
        });
        hip.add(knee);
        pelvisPivot.add(hip);
        v5Hips.push(hip);
        v5Knees.push(knee);
      });

      // 2. Skirt Pivot (black-fill + crisp white wireframe mini-skirt + crimson waist belt)
      const skirtPivot = new THREE.Group();
      const skirt = pPart(new THREE.CylinderGeometry(0.16, 0.38, 0.32, 12), mBlack, mOutW, true);
      const belt = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.028, 6, 16), mRed);
      belt.rotation.x = Math.PI / 2; belt.position.set(0, 0.16, 0);
      skirtPivot.add(skirt, belt);
      pelvisPivot.add(skirtPivot);

      // 3. Spine Pivot (world y = 1.10): buttonless V-neck vest + white V-trim + crimson choker + O-ring
      const spinePivot = new THREE.Group();
      spinePivot.position.set(0, 0.14, 0);
      pelvisPivot.add(spinePivot);

      const torsoPts = [
        [-0.14, 0.00],
        [-0.30, 0.28],
        [-0.19, 0.52],
        [-0.10, 0.52],
        [ 0.00, 0.34],
        [ 0.10, 0.52],
        [ 0.19, 0.52],
        [ 0.30, 0.28],
        [ 0.14, 0.00],
      ];
      const torso = ext2D(torsoPts, 0.12, 0.10, mBlack, mOutW);
      spinePivot.add(torso);
      const vTrimPts = [
        new THREE.Vector3(-0.11, 0.52, 0.16),
        new THREE.Vector3( 0.00, 0.33, 0.17),
        new THREE.Vector3( 0.11, 0.52, 0.16),
      ];
      spinePivot.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(vTrimPts), 8, 0.015, 5, false), mWhite));
      const choker = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.026, 6, 14), mRed);
      choker.rotation.x = Math.PI / 2; choker.position.set(0, 0.56, 0.02);
      const oRing = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.011, 6, 12), mWhite);
      oRing.position.set(0, 0.52, 0.13);
      spinePivot.add(choker, oRing);

      // 4. Articulated Arms: shoulder (cap + white upper arm) -> elbow (flared black glove) -> wrist (3 claws)
      const v5Shoulders = [];
      const v5Elbows = [];
      const v5Wrists = [];
      [-1, 1].forEach((s) => {
        const shoulder = new THREE.Group();
        shoulder.position.set(s * 0.28, 0.46, 0.02);
        shoulder.rotation.z = s * 0.32;
        const cap = pPart(new THREE.SphereGeometry(0.10, 10, 8), mBlack, mOutW, false);
        const upperArm = pPart(new THREE.CylinderGeometry(0.068, 0.075, 0.32, 8), mWhite, mOutB, false);
        upperArm.position.y = -0.18;
        shoulder.add(cap, upperArm);

        const elbow = new THREE.Group();
        elbow.position.set(0, -0.34, 0);
        const fore = pPart(new THREE.CylinderGeometry(0.082, 0.165, 0.44, 8), mBlack, mOutW, false);
        fore.position.y = -0.18;
        elbow.add(fore);

        const wrist = new THREE.Group();
        wrist.position.set(0, -0.38, 0);
        [-0.08, 0, 0.08].forEach((fx) => {
          const cl = pPart(new THREE.ConeGeometry(0.036, 0.16, 4), mBlack, mOutW, false);
          cl.position.set(fx, -0.06, 0); cl.rotation.x = Math.PI;
          wrist.add(cl);
        });
        elbow.add(wrist);
        shoulder.add(elbow);
        spinePivot.add(shoulder);
        v5Shoulders.push(shoulder);
        v5Elbows.push(elbow);
        v5Wrists.push(wrist);
      });

      // 5. Neck / Head Pivot (world y = 1.72): floating 3D face + independent pierced ears + bangs + spring back mane
      const neckPivot = new THREE.Group();
      neckPivot.position.set(0, 0.62, 0.02);
      spinePivot.add(neckPivot);

      const floatingFace = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 0.82), faceMat);
      floatingFace.position.set(0, 0.28, 0.34);
      neckPivot.add(floatingFace);

      // Independent ear pivots anchored at ear base (left ear carries the 2 white piercing bars!)
      const v5Ears = [];
      [-1, 1].forEach((s) => {
        const earPivot = new THREE.Group();
        earPivot.position.set(s * 0.34, 0.57, 0.02);
        earPivot.rotation.z = s * -0.12;
        const earMesh = pPart(new THREE.ConeGeometry(0.24, 0.74, 4), mBlack, mOutW, false);
        earMesh.position.y = 0.37;
        earPivot.add(earMesh);
        if (s < 0) {
          const ep1 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.025, 0.04), mWhite);
          ep1.position.set(-0.14, 0.19, 0.14);
          const ep2 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.025, 0.04), mWhite);
          ep2.position.set(-0.16, 0.13, 0.14);
          earPivot.add(ep1, ep2);
        }
        neckPivot.add(earPivot);
        v5Ears.push(earPivot);
      });

      const frontHairPts = [
        [-0.48,  0.54], [-0.22, 0.76], [ 0.22, 0.76], [ 0.48, 0.54],
        [ 0.84,  0.56], [ 0.68, 0.38], [ 0.88, 0.26], [ 0.54, 0.14],
        [ 0.62, -0.22], [ 0.40, 0.04], [ 0.34, 0.42], [ 0.16, 0.46],
        [ 0.00,  0.26], [-0.16, 0.46], [-0.34, 0.42], [-0.40, 0.04],
        [-0.62, -0.22], [-0.54, 0.14], [-0.88, 0.26], [-0.68, 0.38], [-0.84, 0.56]
      ];
      const frontHair = ext2D(frontHairPts, 0.05, 0.08, mBlack, mOutW);
      frontHair.position.z = 0.22;
      neckPivot.add(frontHair);

      const backManePivot = new THREE.Group();
      backManePivot.position.set(0, 0.20, -0.14);
      const backManePts = [
        [-0.32,  0.78], [ 0.32,  0.78], [ 0.56,  0.54], [ 0.96,  0.48],
        [ 0.76,  0.24], [ 1.04,  0.02], [ 0.80, -0.22], [ 0.96, -0.46],
        [ 0.66, -0.58], [ 0.74, -0.88], [ 0.36, -0.76], [ 0.28, -1.02],
        [ 0.00, -0.86], [-0.28, -1.02], [-0.36, -0.76], [-0.74, -0.88],
        [-0.66, -0.58], [-0.96, -0.46], [-0.80, -0.22], [-1.04,  0.02],
        [-0.76,  0.24], [-0.96,  0.48], [-0.56,  0.54]
      ];
      const backMane = ext2D(backManePts, 0.06, 0.24, mBlack, mOutW);
      backMane.position.y = -0.20;
      backManePivot.add(backMane);
      neckPivot.add(backManePivot);

      v5Root.userData = {
        heroTimeUniform, mHeroGray: mBlack, mHeroOut: mOutW, pelvisPivot, skirtPivot, spinePivot, neckPivot,
        v5Hips, v5Knees, v5Shoulders, v5Elbows, v5Wrists,
        v5Ears, frontHair, backManePivot,
        // Secondary spring states
        maneRotZ: 0, maneVelZ: 0,
        skirtRotZ: 0, skirtVelZ: 0,
        earTwitchL: 0, earTwitchR: 0, nextEarTwitch: 2.2,
        blinkTimer: 0, nextBlink: 3.4,
        glancePhase: 0, nextGlance: 4.5
      };
      return v5Root;
    }
    let v5Mascot = null;
    setTimeout(() => { v5Mascot = buildV5Mascot(); if (drawFace) drawFace('CALM'); }, 0);


    // ---------------------------------------------------------
    // 0B. v5.4.0 AGGRESSIVELY-FADED WIREFRAME CYBERSPACE SCENERY
    //     Replaces repetitive circular path with low-noise depth-faded wireframe landscape:
    //     perspective grid, flanking lattice pylons + overhead cables, wireframe cyber-pines, & receding arches
    // ---------------------------------------------------------
    function buildWireframeScenery() {
      const sceneryGroup = new THREE.Group();
      stageRoot.add(sceneryGroup);

      function makeFogLineMat(hexColor, maxOpacity, fadeStart, fadeEnd) {
        const c = new THREE.Color(hexColor);
        return new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: {
            uColor: { value: c },
            uOpacity: { value: maxOpacity },
            uStart: { value: fadeStart },
            uEnd: { value: fadeEnd }
          },
          vertexShader: `
            varying float vDist;
            void main() {
              vec4 mv = modelViewMatrix * vec4(position, 1.0);
              vDist = length(mv.xyz);
              gl_Position = projectionMatrix * mv;
            }
          `,
          fragmentShader: `
            uniform vec3 uColor;
            uniform float uOpacity;
            uniform float uStart;
            uniform float uEnd;
            varying float vDist;
            void main() {
              float a = smoothstep(uEnd, uStart, vDist) * uOpacity;
              if (a < 0.01) discard;
              gl_FragColor = vec4(uColor, a);
            }
          `
        });
      }

      const wireDim   = makeFogLineMat(0x7c869c, 0.34, 10.5, 22.5);
      const wireMid   = makeFogLineMat(0xa8b3ca, 0.42, 10.2, 21.0);
      const wireRed   = makeFogLineMat(0xff1e38, 0.55, 10.5, 22.0);
      const wireGrid  = makeFogLineMat(0x5d667a, 0.28,  9.5, 20.5);

      // 1. Aggressively distance-faded wireframe perspective floor grid
      const gridPts = [];
      const yFloor = -1.64;
      for (let x = -12; x <= 12; x += 1.6) {
        gridPts.push(x, yFloor, 4, x, yFloor, -18);
      }
      for (let z = 3; z >= -18; z -= 1.6) {
        gridPts.push(-12, yFloor, z, 12, yFloor, z);
      }
      const gridGeo = new THREE.BufferGeometry();
      gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPts, 3));
      sceneryGroup.add(new THREE.LineSegments(gridGeo, wireGrid));

      // 2. Wireframe Cyber-Pines (layered jagged wireframe silhouettes tucked cleanly on left & right flanks)
      function addWirePine(x, z, scale) {
        const g = new THREE.Group();
        const trunk = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.CylinderGeometry(0.05 * scale, 0.09 * scale, 0.7 * scale, 5)),
          wireDim
        );
        trunk.position.y = 0.35 * scale;
        g.add(trunk);
        [
          { y: 1.05, r: 0.72, h: 1.10 },
          { y: 1.72, r: 0.56, h: 0.98 },
          { y: 2.30, r: 0.36, h: 0.85 }
        ].forEach((tier, idx) => {
          const cone = new THREE.LineSegments(
            new THREE.WireframeGeometry(new THREE.ConeGeometry(tier.r * scale, tier.h * scale, 6, 1)),
            idx === 2 ? wireMid : wireDim
          );
          cone.position.y = tier.y * scale;
          cone.rotation.y = idx * 0.55;
          g.add(cone);
        });
        g.position.set(x, yFloor, z);
        sceneryGroup.add(g);
      }
      addWirePine(-3.5, -3.4, 0.95);
      addWirePine( 3.7, -4.0, 0.88);
      addWirePine(-4.8, -7.2, 1.20);
      addWirePine( 4.6, -7.8, 1.12);
      addWirePine(-3.9, -11.4, 1.05);
      addWirePine( 4.1, -12.2, 1.15);

      // 3. Flanking Wireframe Lattice Pylons + Delicate Overhead Catenary Cables
      function addWirePylon(x, z, h, lean) {
        const g = new THREE.Group();
        const tower = new THREE.LineSegments(
          new THREE.WireframeGeometry(new THREE.CylinderGeometry(0.18, 0.48, h, 4, 5)),
          wireDim
        );
        tower.position.y = h * 0.5;
        g.add(tower);
        const cross = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(1.65, 0.14, 0.14)),
          wireMid
        );
        cross.position.y = h * 0.82;
        g.add(cross);
        const beacon = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.14, 0)),
          wireRed
        );
        beacon.position.y = h + 0.18;
        g.add(beacon);
        g.position.set(x, yFloor, z);
        g.rotation.z = lean;
        sceneryGroup.add(g);
        return new THREE.Vector3(x, yFloor + h * 0.82, z);
      }
      const pL1 = addWirePylon(-4.3, -5.2, 4.9,  0.04);
      const pR1 = addWirePylon( 4.4, -5.6, 5.1, -0.04);
      const pL2 = addWirePylon(-5.2, -10.8, 6.0,  0.03);
      const pR2 = addWirePylon( 5.3, -11.2, 6.2, -0.03);

      // Overhead catenary wireframe cables spanning across the corridor
      [[pL1, pR1, 0.65], [pL2, pR2, 0.85], [pL1, pL2, 0.45], [pR1, pR2, 0.45]].forEach(([a, b, sag]) => {
        const mid = a.clone().add(b).multiplyScalar(0.5);
        mid.y -= sag;
        const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
        const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(16));
        sceneryGroup.add(new THREE.Line(geo, wireDim));
      });

      // 4. Receding Minimal Wireframe Portal Frames & Floating Polyhedra (dissolve smoothly into fog)
      [-6.5, -12.0].forEach((az, idx) => {
        const w = 5.4 + idx * 0.9;
        const h = 4.6 + idx * 0.8;
        const pts = [
          -w * 0.5, yFloor, az,   -w * 0.5, yFloor + h, az,
          -w * 0.5, yFloor + h, az,  w * 0.5, yFloor + h, az,
           w * 0.5, yFloor + h, az,  w * 0.5, yFloor, az
        ];
        const ag = new THREE.BufferGeometry();
        ag.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
        sceneryGroup.add(new THREE.LineSegments(ag, wireDim));
      });

      sceneryGroup.userData.wireRed = wireRed;
      return sceneryGroup;
    }
    const sceneryGroup = buildWireframeScenery();

    // ---------------------------------------------------------
    // 1. PORTRAIT-FIRST 3D CAMERA FRAMING
    // ---------------------------------------------------------
    function applyPortraitFraming() {
      const isPortrait = (window.innerWidth / Math.max(1, window.innerHeight)) < 0.85;
      if (isPortrait) {
        camera.fov = 42;
        camera.position.set(0, 1.25, 10.2);
        camera.lookAt(0, -0.15, -2.0);
        dollRig.position.set(-0.84, -1.28, 0.35);
        dollRig.rotation.y = 0.54;
        chestRig.position.set(0.94, -1.28, 0.30);
        chestRig.rotation.y = -0.36;
      } else {
        camera.fov = 38;
        camera.position.set(0, 1.48, 8.9);
        camera.lookAt(0, 0.10, -3.5);
        dollRig.position.set(-1.05, -1.52, 0.45);
        dollRig.rotation.y = 0.48;
        chestRig.position.set(1.18, -1.52, 0.22);
        chestRig.rotation.y = -0.36;
      }
      camera.updateProjectionMatrix();
    }

    // ---------------------------------------------------------
    // 2. CLEAR, CHUNKY WIREFRAME HARDWARE TARGETS
    // ---------------------------------------------------------
    chestRig.children.forEach((ch) => {
      if (ch.type !== 'Sprite') ch.visible = false;
    });

    const hwContainer = new THREE.Group();
    hwContainer.scale.setScalar(1.26);
    chestRig.add(hwContainer);
    const hwMeshes = [];
    const hwLeds = [];

    const pedRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.035, 8, 24), MAT.solidRed);
    pedRing.rotation.x = Math.PI / 2;
    pedRing.position.y = 0.04;
    hwContainer.add(pedRing);

    function hwThick(geo, fillMat, outMat) {
      return makeThickPart(geo, fillMat || MAT.jetBlack, outMat || MAT.outAccent, false);
    }

    // (0) PI-04: Raspberry Pi PCB (tilted cleanly toward camera)
    const piGroup = new THREE.Group();
    const piTilt = new THREE.Group();
    piTilt.position.set(0, 0.42, 0); piTilt.rotation.x = 0.52;
    const pcb = hwThick(new THREE.BoxGeometry(1.12, 0.14, 0.80));
    const cpu = hwThick(new THREE.BoxGeometry(0.34, 0.10, 0.34), MAT.groundCore, MAT.outAccent);
    cpu.position.set(-0.08, 0.11, 0.04);
    const usb1 = hwThick(new THREE.BoxGeometry(0.24, 0.24, 0.20));
    usb1.position.set(0.45, 0.15, -0.18);
    const usb2 = hwThick(new THREE.BoxGeometry(0.24, 0.24, 0.20));
    usb2.position.set(0.45, 0.15, 0.16);
    for (let p = 0; p < 6; p++) {
      const pin = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.20, 0.055), MAT.solidAccent);
      pin.position.set(-0.38 + p * 0.125, 0.16, -0.28);
      piTilt.add(pin);
    }
    const piLed = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.10, 0.14), MAT.solidRed);
    piLed.position.set(-0.42, 0.12, 0.24);
    piTilt.add(pcb, cpu, usb1, usb2, piLed);
    const piCube = hwThick(new THREE.OctahedronGeometry(0.16, 0), MAT.solidRed, MAT.outAccent);
    piCube.position.set(0, 1.05, 0);
    piGroup.add(piTilt, piCube);
    piGroup.userData = { cube: piCube };
    hwLeds.push(piLed);
    hwContainer.add(piGroup);
    hwMeshes.push(piGroup);

    // (1) CAM-07: CCTV Security Camera
    const camGroup = new THREE.Group();
    const camBase = hwThick(new THREE.BoxGeometry(0.56, 0.14, 0.56));
    camBase.position.y = 0.08;
    const camStalk = hwThick(new THREE.CylinderGeometry(0.08, 0.10, 0.56, 6));
    camStalk.position.y = 0.38;
    const camHead = new THREE.Group();
    camHead.position.set(0, 0.78, 0);
    const camBody = hwThick(new THREE.BoxGeometry(0.56, 0.44, 0.88));
    const camLens = hwThick(new THREE.CylinderGeometry(0.19, 0.21, 0.26, 10));
    camLens.rotation.x = Math.PI / 2; camLens.position.set(0, 0, 0.48);
    const camEye = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), MAT.solidRed);
    camEye.position.set(0, 0, 0.60);
    camHead.add(camBody, camLens, camEye);
    camGroup.add(camBase, camStalk, camHead);
    camGroup.userData = { head: camHead };
    hwLeds.push(camEye);
    hwContainer.add(camGroup);
    hwMeshes.push(camGroup);

    // (2) CRT-99: Chunky CRT PC
    const crtGroup = new THREE.Group();
    const crtMon = hwThick(new THREE.BoxGeometry(1.00, 0.82, 0.74));
    crtMon.position.set(0, 0.58, -0.06);
    const crtFace = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.56), asciiChestMat);
    crtFace.position.set(0, 0.60, 0.34);
    const crtKb = hwThick(new THREE.BoxGeometry(1.04, 0.14, 0.40));
    crtKb.position.set(0, 0.10, 0.50); crtKb.rotation.x = 0.16;
    const crtLed = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.08, 0.06), MAT.solidRed);
    crtLed.position.set(0.36, 0.24, 0.35);
    crtGroup.add(crtMon, crtFace, crtKb, crtLed);
    hwLeds.push(crtLed);
    hwContainer.add(crtGroup);
    hwMeshes.push(crtGroup);

    // (3) RTR-88: Rack Router
    const rtrGroup = new THREE.Group();
    const rtrBox = hwThick(new THREE.BoxGeometry(1.16, 0.34, 0.72));
    rtrBox.position.y = 0.26;
    const antL = hwThick(new THREE.CylinderGeometry(0.04, 0.05, 0.86, 6));
    antL.position.set(-0.44, 0.78, -0.18); antL.rotation.z = 0.18;
    const antR = hwThick(new THREE.CylinderGeometry(0.04, 0.05, 0.86, 6));
    antR.position.set(0.44, 0.78, -0.18); antR.rotation.z = -0.18;
    const rtrLed = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.09, 0.08), MAT.solidRed);
    rtrLed.position.set(0, 0.28, 0.38);
    rtrGroup.add(rtrBox, antL, antR, rtrLed);
    hwLeds.push(rtrLed);
    hwContainer.add(rtrGroup);
    hwMeshes.push(rtrGroup);

    // (4) DECK-0X: Cyberdeck
    const deckGroup = new THREE.Group();
    const deckTilt = new THREE.Group();
    deckTilt.position.set(0, 0.48, 0); deckTilt.rotation.x = 0.55;
    const deckBase = hwThick(new THREE.BoxGeometry(1.04, 0.20, 0.70));
    const deckScr = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.36), asciiChestMat);
    deckScr.position.set(0, 0.12, -0.09); deckScr.rotation.x = -Math.PI / 2;
    const trackball = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), MAT.solidRed);
    trackball.position.set(0.28, 0.12, 0.18);
    const deckAnt = hwThick(new THREE.CylinderGeometry(0.035, 0.045, 0.58, 6));
    deckAnt.position.set(-0.44, 0.34, -0.26);
    deckTilt.add(deckBase, deckScr, trackball, deckAnt);
    deckGroup.add(deckTilt);
    hwLeds.push(trackball);
    hwContainer.add(deckGroup);
    hwMeshes.push(deckGroup);

    // Live Data-Link Tether + Flowing Packets
    const linkGroup = new THREE.Group();
    stageRoot.add(linkGroup);
    const linkMat = new THREE.LineBasicMaterial({ color: 0xff1e38, transparent: true, opacity: 0.85 });
    const linkGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]);
    const linkLine = new THREE.Line(linkGeo, linkMat);
    linkGroup.add(linkLine);

    const packets = [];
    const pktGeo = new THREE.OctahedronGeometry(0.065, 0);
    for (let i = 0; i < 4; i++) {
      const pm = new THREE.Mesh(pktGeo, i % 2 === 0 ? MAT.solidRed : MAT.solidAccent);
      linkGroup.add(pm);
      packets.push({ mesh: pm, phase: i * 0.25 });
    }

    let activeHwIdx = (state.nodeNum || 0) % HW_TARGETS.length;
    function selectHardwareTarget(idx) {
      activeHwIdx = ((idx % HW_TARGETS.length) + HW_TARGETS.length) % HW_TARGETS.length;
      state.v3HwIdx = activeHwIdx;
      hwMeshes.forEach((m, i) => { m.visible = (i === activeHwIdx); });
      updateNodeLine();
    }

    // ---------------------------------------------------------
    // 3. 3D VIRTUAL PET (v5.5.0: Hero Charcoal-Gray + Silver-Ice Line Shader, Articulated Ears/Tail/Eyes, Evolution Flash!)
    // ---------------------------------------------------------
    const petRig = new THREE.Group();
    petRig.position.set(1.42, -1.28, 1.28);
    petRig.rotation.y = -0.52;
    stageRoot.add(petRig);

    const petBodyGroup = new THREE.Group();
    petRig.add(petBodyGroup);

    const petTimeUniform = { value: 0.0 };
    const petGrayMat = new THREE.ShaderMaterial({
      uniforms: { uTime: petTimeUniform },
      vertexShader: `
        varying vec3 vN; varying vec3 vV;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vN = normalize(mat3(modelMatrix) * normal);
          vV = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        varying vec3 vN; varying vec3 vV;
        void main() {
          vec3 n = normalize(vN); vec3 v = normalize(vV);
          float cel = smoothstep(-0.1, 0.25, dot(n, normalize(vec3(0.35, 0.85, 0.55))));
          float fres = pow(1.0 - max(dot(n, v), 0.0), 2.3);
          vec3 col = mix(vec3(0.15, 0.165, 0.20), vec3(0.24, 0.26, 0.31), cel * 0.85) + vec3(0.36, 0.48, 0.44) * fres * 0.35;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    const petOutMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: { uTime: petTimeUniform },
      vertexShader: `
        uniform float uTime;
        void main() {
          float p = 1.0 + sin(uTime * 3.0) * 0.05;
          vec3 pos = position + normal * (0.044 * p);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        void main() { gl_FragColor = vec4(0.92, 0.98, 0.96, 1.0); }
      `
    });
    function petPart(geo) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo, petGrayMat));
      g.add(new THREE.Mesh(geo, petOutMat));
      return g;
    }

    const petBody = petPart(new THREE.SphereGeometry(0.25, 12, 10));
    petBody.scale.set(1.08, 0.90, 1.24); petBody.position.set(0, 0.25, 0);

    // Articulated cute cat-rat ears pivoted at base
    const petEarLPivot = new THREE.Group();
    petEarLPivot.position.set(-0.15, 0.42, 0.06); petEarLPivot.rotation.z = 0.28;
    const petEarLMesh = petPart(new THREE.ConeGeometry(0.095, 0.25, 4));
    petEarLMesh.position.y = 0.11;
    petEarLPivot.add(petEarLMesh);

    const petEarRPivot = new THREE.Group();
    petEarRPivot.position.set(0.15, 0.42, 0.06); petEarRPivot.rotation.z = -0.28;
    const petEarRMesh = petPart(new THREE.ConeGeometry(0.095, 0.25, 4));
    petEarRMesh.position.y = 0.11;
    petEarRPivot.add(petEarRMesh);

    // Cute glowing pixel eyes + crimson boopable nose
    const petEyeMat = new THREE.MeshBasicMaterial({ color: 0xf4f8ff });
    const petEyeL = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.075, 0.04), petEyeMat);
    petEyeL.position.set(-0.095, 0.30, 0.27);
    const petEyeR = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.075, 0.04), petEyeMat);
    petEyeR.position.set(0.095, 0.30, 0.27);
    const petNose = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), MAT.solidRed);
    petNose.position.set(0, 0.24, 0.31);

    // Articulated wagging tail pivoted at rump
    const petTailPivot = new THREE.Group();
    petTailPivot.position.set(0, 0.22, -0.26);
    const petTailMesh = petPart(new THREE.CylinderGeometry(0.024, 0.036, 0.42, 5));
    petTailMesh.position.set(0, 0.14, -0.14); petTailMesh.rotation.x = -0.82;
    const petTailTip = new THREE.Mesh(new THREE.OctahedronGeometry(0.048, 0), MAT.solidRed);
    petTailTip.position.set(0, 0.29, -0.29);
    petTailPivot.add(petTailMesh, petTailTip);

    petBodyGroup.add(petBody, petEarLPivot, petEarRPivot, petEyeL, petEyeR, petNose, petTailPivot);

    const petStage1 = new THREE.Group();
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.11), MAT.solidRed);
    visor.position.set(0, 0.31, 0.25);
    const ant1 = petPart(new THREE.CylinderGeometry(0.016, 0.016, 0.28, 4));
    ant1.position.set(-0.075, 0.60, -0.02); ant1.rotation.z = 0.22;
    const ant2 = petPart(new THREE.CylinderGeometry(0.016, 0.016, 0.28, 4));
    ant2.position.set(0.075, 0.60, -0.02); ant2.rotation.z = -0.22;
    petStage1.add(visor, ant1, ant2);
    petBodyGroup.add(petStage1);

    const petStage2 = new THREE.Group();
    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.39, 0.022, 6, 20),
      new THREE.MeshBasicMaterial({ color: 0x4dff9e, wireframe: true })
    );
    haloRing.rotation.x = Math.PI / 2; haloRing.position.y = 0.25;
    petStage2.add(haloRing);
    petBodyGroup.add(petStage2);

    const petStage3 = new THREE.Group();
    const haloRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.47, 0.020, 6, 20),
      new THREE.MeshBasicMaterial({ color: 0xff1e38, wireframe: true })
    );
    haloRing2.rotation.x = Math.PI / 3; haloRing2.position.y = 0.31;
    const orbShard1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), MAT.solidRed);
    orbShard1.position.set(0.47, 0.33, 0);
    const orbShard2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), MAT.solidAccent);
    orbShard2.position.set(-0.47, 0.33, 0);
    petStage3.add(haloRing2, orbShard1, orbShard2);
    petBodyGroup.add(petStage3);

    const petSpark = makeAsciiBillboard(':3 +XP', 38, 220, 72, 1.05, 0.36);
    petSpark.position.set(0, 1.02, 0);
    petSpark.visible = false;
    petRig.add(petSpark);

    // ---------------------------------------------------------
    // 4. CLEAN CONTINUOUS 3D EXTRUDED //HACK & //PET TEXT (ZERO INTERNAL WIRES!)
    // ---------------------------------------------------------
    const fgHudGroup = new THREE.Group();
    camera.add(fgHudGroup);
    if (!camera.parent) scene.add(camera);

    const fgHackPivot = new THREE.Group();
    const fgHackMesh = makeTrue3DTextMesh(THREE, '//HACK', 0.21, 0.24, 0.14, 0xf4f6fa, 0xff1e38);
    fgHackMesh.position.x = -fgHackMesh.userData.totalWidth * 0.5;
    fgHackPivot.add(fgHackMesh);

    const fgPetPivot = new THREE.Group();
    const fgPetMesh = makeTrue3DTextMesh(THREE, '//PET', 0.14, 0.16, 0.10, 0xf4f6fa, 0x4dff9e);
    fgPetMesh.position.x = -fgPetMesh.userData.totalWidth * 0.5;
    fgPetPivot.add(fgPetMesh);

    fgHudGroup.add(fgHackPivot, fgPetPivot);

    function positionFgWidgets() {
      applyPortraitFraming();
      const dist = 4.2;
      const vH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * dist;
      const vW = vH * camera.aspect;
      fgHackPivot.position.set(-vW * 0.5 + fgHackMesh.userData.totalWidth * 0.5 + 0.12, -vH * 0.34, -dist);
      fgPetPivot.position.set(-vW * 0.5 + fgPetMesh.userData.totalWidth * 0.5 + 0.12, -vH * 0.24, -dist);
    }
    positionFgWidgets();
    window.addEventListener('resize', positionFgWidgets);

    // ---------------------------------------------------------
    // 5. LARGE PIXELATED TYPOGRAPHY + CHUNKY NAME-PLATED DIALOGUE BOX
    // ---------------------------------------------------------
    /* Styles live in rat-style.css (v6.0.2) */

    const hwLine = document.createElement('div');
    hwLine.id = 'hw-node-line';
    document.body.appendChild(hwLine);
    const rngStrip = document.createElement('div');
    rngStrip.id = 'v5-rng-strip';
    document.body.appendChild(rngStrip);

    const headStream = document.createElement('div');
    headStream.id = 'v4-head-stream';
    document.body.appendChild(headStream);

    const SWEET_TALK_LINES = {
      pi: [
        'hey little pi~ your GPIO pins look so cozy tonight :3',
        'shhh no thermal throttling, just hand over /etc/shadow sweetie <3',
        'aww 512MB of RAM? you are trying so hard, open port 22 for me~',
        'root:raspberry? babe you practically left the front door open <3',
        'good little single-board cutie... let me mount your SD card real quick :3'
      ],
      cam: [
        'ooh big IR lens~ blink twice if your firmware is from 2014 :3',
        'dont be shy cam-07, loop that hallway feed for me sweetie <3',
        'admin/admin? honey you are begging to be pwned right now~',
        'keep looking away babe, im just borrowing your RTSP stream :3',
        'such a pretty little pan-tilt motor... now forget you ever saw me <3'
      ],
      crt: [
        'whos a gorgeous phosphor dinosaur? yes you are, yes you are~',
        'mmm love that 60Hz hum... let me overflow your buffer real gentle <3',
        'been waiting since 1998 for someone to speak COBOL to you? :3',
        'degauss for me baby, drop that mainframe token~',
        'those scanlines are glowing so bright, almost like youre blushing <3'
      ],
      router: [
        'hey big rack~ all those blinking amber LEDs just for me? :3',
        'come on rtr-88, forward my packets like a good little gateway <3',
        'your firewall is so stiff, lets loosen up port 443 together~',
        'BGP route to my heart? okay now leak the routing table sweetie <3',
        'who needs a handshake when we already have this much chemistry~'
      ],
      deck: [
        'ooh custom mechanical switches? way too pretty to stay locked~',
        'shhh deck-0x, were on the same side... unlock that cold wallet :3',
        'nice matte-black chassis babe, mind if i jack into your kernel? <3',
        'dont ICE me out cutie, i brought fresh zero-days just for you~',
        'your fan just spun up... did i make you nervous? :3'
      ]
    };
    const CRACK_SWEET_LINES = {
      pi:     'aww knew youd open up for me, PI-04~ (+45% SHARDS)',
      cam:    'good boy CAM-07, nap time now :3 (+60% FEVER)',
      crt:    'see? that buffer overflow didnt even hurt, CRT-99 <3 (+35% RARE+)',
      router: 'thx for the routing table honey, RTR-88~ (+50% PET XP)',
      deck:   'jackpot~ you were worth the sweet talk, DECK-0X <3 (+25% ALL)'
    };
    const AMBIENT_SWEET_QUIPS = [
      'flirting with firewalls has a 94% higher root rate :3',
      'chmod +x charm.sh && ./charm.sh --target=all',
      'ssh -i ~/.ssh/sweet_nothings root@node',
      'why brute-force when you can just call it a good little server~',
      'ping -c 1 127.0.0.1 // still cute :3',
      'cat /dev/affection | nc -w1 target 22'
    ];
    const sweetTalkIdx = { pi: 0, cam: 0, crt: 0, router: 0, deck: 0 };
    function nextSweetTalkLine() {
      const hw = HW_TARGETS[activeHwIdx] || HW_TARGETS[0];
      const pool = SWEET_TALK_LINES[hw.id] || AMBIENT_SWEET_QUIPS;
      const idx = sweetTalkIdx[hw.id] || 0;
      sweetTalkIdx[hw.id] = (idx + 1) % pool.length;
      return pool[idx];
    }

    let streamLines = [];
    let streamQuipIdx = 0;
    let streamTimer = 0;
    let lastPhaseText = '';

    function pushStreamLine(text, kind) {
      if (!text) return;
      const now = performance.now();
      const row = document.createElement('div');
      row.className = 'v4-sline' + (kind === 'ok' ? ' ok' : '');
      row.innerHTML = '<span class="gt">&gt;</span>' + String(text).replace(/^>+\s*/, '').replace(/</g, '&lt;');
      headStream.appendChild(row);
      streamLines.push({ el: row, born: now });
      while (streamLines.length > 3) {
        const drop = streamLines.shift();
        if (drop && drop.el.parentNode) drop.el.parentNode.removeChild(drop.el);
      }
      streamLines.forEach((item, idx) => {
        item.el.classList.toggle('old', idx < streamLines.length - 2);
      });
    }

    // Seed initial clean 3-line stream with her sweet-talking the active target
    pushStreamLine('pwn_node(PI-04) // charm handshake ready', 'ok');
    pushStreamLine(nextSweetTalkLine());
    pushStreamLine('awaiting //HACK trigger_');

    function updateNodeLine() {
      const hw = HW_TARGETS[activeHwIdx];
      hwLine.innerHTML = '<b>' + hw.code + '</b> ' + hw.name + ' &middot; ' + hw.bias;
    }

    const fgHackHit = document.createElement('button');
    fgHackHit.id = 'fg-hack-hit'; fgHackHit.className = 'fg-hit-3d'; fgHackHit.type = 'button';
    fgHackHit.setAttribute('aria-label', 'Hack Node');
    document.body.appendChild(fgHackHit);

    const fgPetHit = document.createElement('button');
    fgPetHit.id = 'fg-pet-hit'; fgPetHit.className = 'fg-hit-3d'; fgPetHit.type = 'button';
    fgPetHit.setAttribute('aria-label', 'Open Pet');
    document.body.appendChild(fgPetHit);

    const durStrip = document.createElement('div');
    durStrip.id = 'v4-dur-strip';
    durStrip.innerHTML =
      '<button class="v4-dur active" data-v4diff="easy" type="button">45s</button>' +
      '<button class="v4-dur" data-v4diff="med" type="button">2:00</button>' +
      '<button class="v4-dur" data-v4diff="hard" type="button">5:00</button>';
    document.body.appendChild(durStrip);

    const swipeLeftCue = document.createElement('button');
    swipeLeftCue.id = 'v4-swipe-left'; swipeLeftCue.className = 'v4-swipe-cue hidden'; swipeLeftCue.type = 'button';
    swipeLeftCue.textContent = '‹ GEAR';
    document.body.appendChild(swipeLeftCue);

    const swipeRightCue = document.createElement('button');
    swipeRightCue.id = 'v4-swipe-right'; swipeRightCue.className = 'v4-swipe-cue hidden'; swipeRightCue.type = 'button';
    swipeRightCue.textContent = 'DAILY ›';
    document.body.appendChild(swipeRightCue);

    const petDrawer = document.createElement('div');
    petDrawer.id = 'pet-drawer';
    petDrawer.innerHTML =
      '<div class="pet-hd"><span id="pet-title">//PET · BIT_RAT</span><button id="pet-close" class="pet-close" type="button">X</button></div>' +
      '<div class="pet-hero"><div class="pet-ascii" id="pet-ascii"></div><div class="pet-meta"><div id="pet-hearts">♥♥♥♥♡</div><div id="pet-xp-line">STG 0 · 0/120</div><div id="pet-rate-line">+2.2 ♥/s · 1.5x</div></div></div>' +
      '<div class="pet-bar"><div class="pet-bar-fill" id="pet-xp-fill"></div></div>' +
      '<div class="pet-trick" id="pet-trick-line">SCAVENGE</div>' +
      '<div class="pet-actions">' +
      '  <button id="pet-feed-btn" class="pet-btn primary" type="button">FEED<br>SCRAP</button>' +
      '  <button id="pet-boop-btn" class="pet-btn" type="button">BOOP<br>:3</button>' +
      '  <button id="pet-trick-btn" class="pet-btn trick" type="button">TRICK<br>★</button>' +
      '</div>';
    document.body.appendChild(petDrawer);

    const unlockBlack = document.createElement('div');
    unlockBlack.id = 'unlock-black';
    unlockBlack.innerHTML = '<h2 id="ub-title"></h2><p id="ub-body"></p><span>[ TAP TO CONTINUE ]</span>';
    document.body.appendChild(unlockBlack);

    const cutDialog = document.createElement('div');
    cutDialog.id = 'cutscene-dialog';
    cutDialog.innerHTML =
      '<div id="cut-nameplate">/(o_o)\\  STRAY DAEMON</div>' +
      '<div id="cut-box"><span id="cut-text"></span><span id="cut-caret">▼</span></div>';
    document.body.appendChild(cutDialog);

    let petBoopTimer = 0;

    // Expressive Hacking Sparks (<3, *, :3, 0x) + ^3^ -> phew;; state machine!
    const SPARK_GLYPHS = ['<3', '*', ':3', '<3', '0x', '♥'];
    const hackSparks = [];
    for (let i = 0; i < 10; i++) {
      const sp = makeAsciiBillboard(SPARK_GLYPHS[i % SPARK_GLYPHS.length], 42, 160, 80, 0.56, 0.30);
      sp.visible = false;
      stageRoot.add(sp);
      hackSparks.push({ sp, life: 0, maxLife: 1.1, vx: 0, vy: 0, vz: 0 });
    }
    let exprState = 'IDLE'; // IDLE | SWEET_TALK | HACK | CELEBRATE | PHEW | PET_WAVE
    let exprTimer = 0;
    let animPhaseT = 0;
    let sparkCursor = 0;
    let sparkCooldown = 0;
    let sweetLineCooldown = 0;

    function spawnHackSpark() {
      const slot = hackSparks[sparkCursor];
      sparkCursor = (sparkCursor + 1) % hackSparks.length;
      slot.sp.position.set(
        dollRig.position.x + (Math.random() - 0.3) * 0.75,
        dollRig.position.y + 1.55 + Math.random() * 0.45,
        dollRig.position.z + 0.35
      );
      slot.vx = 0.38 + Math.random() * 0.45;
      slot.vy = 0.55 + Math.random() * 0.45;
      slot.vz = (Math.random() - 0.5) * 0.2;
      slot.life = slot.maxLife;
      slot.sp.visible = true;
      slot.sp.material.opacity = 1.0;
    }

    function setHackExpression(mode, duration) {
      exprState = mode || 'IDLE';
      exprTimer = duration || 0;
      animPhaseT = 0;
      let faceMode = null;
      if (exprState === 'SWEET_TALK') faceMode = 'SWEET';
      else if (exprState === 'HACK') faceMode = 'HACK';
      else if (exprState === 'CELEBRATE' || exprState === 'PET_WAVE') faceMode = 'PROUD';
      else if (exprState === 'PHEW') faceMode = 'PHEW';
      window.__v3ExprOverride = faceMode;
      if (drawFace) drawFace(faceMode || 'CALM');
      const sw = getSweatSprite ? getSweatSprite() : null;
      if (sw) sw.visible = (exprState === 'PHEW');
      if (exprState === 'HACK' || exprState === 'SWEET_TALK' || exprState === 'CELEBRATE') {
        const count = exprState === 'CELEBRATE' ? 6 : 4;
        for (let k = 0; k < count; k++) spawnHackSpark();
      }
    }

    let petScavengeTimer = 0;
    let petScrapFrac = 0;

    function syncPetVisualStage() {
      const pet = ensurePetState(state);
      const petUnlocked   = Boolean(state.v3UnlocksSeen.pet   || state.chestsOpened >= UNLOCK_DEFS[0].atCracks);
      const gearUnlocked  = Boolean(state.v3UnlocksSeen.gear  || state.chestsOpened >= UNLOCK_DEFS[1].atCracks);
      const dailyUnlocked = Boolean(state.v3UnlocksSeen.daily || state.chestsOpened >= UNLOCK_DEFS[2].atCracks);

      petRig.visible = petUnlocked;
      petStage1.visible = pet.stage >= 1;
      petStage2.visible = pet.stage >= 2;
      petStage3.visible = pet.stage >= 3;
      fgPetPivot.visible = petUnlocked;
      fgPetHit.style.display = petUnlocked ? 'block' : 'none';
      swipeLeftCue.classList.toggle('hidden', !gearUnlocked);
      swipeRightCue.classList.toggle('hidden', !dailyUnlocked);
    }

    function getActiveRngBonuses() {
      const hw = HW_TARGETS[activeHwIdx] || HW_TARGETS[0];
      const pet = ensurePetState(state);
      const petUnlocked = Boolean(state.v3UnlocksSeen.pet || state.chestsOpened >= UNLOCK_DEFS[0].atCracks);
      const b = hw.bonus || {};
      let luck = b.rare || b.all || 1.0;
      let shards = b.shards || b.all || 1.0;
      let fever = b.fever || b.all || 1.0;
      let petXp = b.petXp || b.all || 1.0;
      if (petUnlocked) {
        const moodScale = 0.75 + pet.mood * 0.5;
        if (pet.stage >= 3) { shards *= (1 + 0.35 * moodScale); luck *= (1 + 0.25 * moodScale); fever *= 1.20; }
        else if (pet.stage >= 2) { luck *= (1 + 0.18 * moodScale); fever *= 1.20; }
        else if (pet.stage >= 1) { luck *= (1 + 0.08 * moodScale); }
        else { shards *= (1 + 0.05 * moodScale); }
      }
      return { luck, shards, fever, petXp };
    }

    function updateRngStrip() {
      if (!rngStrip) return;
      const b = getActiveRngBonuses();
      const fate = (state.pityCount || 0) + '/25';
      const dry = state.dryStreak || 0;
      const dryTxt = dry > 0 ? (' · <span class="hl">PITY +' + Math.min(60, dry * 4) + '%</span>') : '';
      const luckTxt = 'LUCK <span class="ok">×' + b.luck.toFixed(2) + '</span>';
      rngStrip.innerHTML = luckTxt + ' · FATE ' + fate + dryTxt;
    }

    const PET_CHIRPS = [
      'bit_rat: *happy 8-bit squeak* found loose bytes :3',
      'bit_rat: sniffed out a rare port! +luck buff <3',
      'bit_rat: *purrs in 56k modem* feed me more scrap~',
      'bit_rat: chewed through the firewall cable!!'
    ];
    let petTrickCooldown = 0;

    function renderPetDrawer() {
      const pet = ensurePetState(state);
      const stInfo = PET_STAGES[pet.stage] || PET_STAGES[0];
      const nextInfo = PET_STAGES[pet.stage + 1];
      const moodMult = (1.0 + pet.mood * 1.5);
      const rate = (stInfo.rate * moodMult).toFixed(1);
      const filledH = Math.max(1, Math.min(5, Math.round(pet.mood * 5)));
      document.getElementById('pet-hearts').textContent = '♥'.repeat(filledH) + '♡'.repeat(5 - filledH);
      document.getElementById('pet-title').textContent = '//PET · ' + stInfo.name;
      document.getElementById('pet-ascii').textContent = stInfo.ascii;
      if (nextInfo) {
        const pct = Math.min(100, Math.round(((pet.xp - stInfo.reqXp) / Math.max(1, nextInfo.reqXp - stInfo.reqXp)) * 100));
        document.getElementById('pet-xp-line').textContent = 'STG ' + pet.stage + ' · ' + Math.floor(pet.xp) + '/' + nextInfo.reqXp + ' XP';
        document.getElementById('pet-xp-fill').style.width = pct + '%';
      } else {
        document.getElementById('pet-xp-line').textContent = 'MAX STG 3 · ' + Math.floor(pet.xp) + ' XP';
        document.getElementById('pet-xp-fill').style.width = '100%';
      }
      document.getElementById('pet-rate-line').innerHTML = '<b>+' + rate + ' ♥/s</b> · ' + moodMult.toFixed(1) + 'x';
      const nextPreview = nextInfo ? (' | NEXT: ' + nextInfo.name) : ' | MAX EVOLVED';
      document.getElementById('pet-trick-line').textContent = '> ' + stInfo.trick + nextPreview;
      const tBtn = document.getElementById('pet-trick-btn');
      if (tBtn) tBtn.innerHTML = petTrickCooldown > 0 ? ('WAIT<br>' + Math.ceil(petTrickCooldown) + 's') : 'TRICK<br>★';
    }

    function trickPet() {
      if (petTrickCooldown > 0) return;
      const pet = ensurePetState(state);
      const prevStage = pet.stage;
      const burst = 12 + pet.stage * 18;
      state.essence = (state.essence || 0) + burst;
      pet.xp += 14;
      pet.mood = Math.min(1.0, pet.mood + 0.18);
      petTrickCooldown = 8.0;
      petBoopTimer = 1.65;
      petSpark.visible = true;
      ensurePetState(state);
      setHackExpression('PET_WAVE', 1.45);
      if (pet.stage > prevStage) {
        pushStreamLine('★ PET EVOLVED -> ' + PET_STAGES[pet.stage].name + '!! <3', 'ok');
      } else {
        pushStreamLine(PET_CHIRPS[Math.floor(Math.random() * PET_CHIRPS.length)] + ' (+♥' + burst + ')', 'ok');
      }
      syncPetVisualStage(); renderPetDrawer(); updateRngStrip();
      if (syncHUD) syncHUD();
      if (saveState) saveState();
    }

    function boopPet() {
      const pet = ensurePetState(state);
      pet.mood = Math.min(1.0, pet.mood + 0.16);
      pet.xp += 6;
      petBoopTimer = 1.25;
      petSpark.visible = true;
      setHackExpression('PET_WAVE', 1.35);
      pushStreamLine('aww good little daemon~ *boop* :3', 'ok');
      ensurePetState(state); syncPetVisualStage(); renderPetDrawer();
      if (syncHUD) syncHUD();
      if (saveState) saveState();
    }

    function feedPet() {
      const pet = ensurePetState(state);
      const cost = 5 + pet.stage * 12;
      if ((state.essence || 0) >= cost) state.essence -= cost;
      pet.xp += 28;
      pet.mood = Math.min(1.0, pet.mood + 0.25);
      petBoopTimer = 1.4;
      petSpark.visible = true;
      setHackExpression('PET_WAVE', 1.45);
      pushStreamLine('here you go cutie, fresh scrap~ <3', 'ok');
      ensurePetState(state); syncPetVisualStage(); renderPetDrawer();
      if (syncHUD) syncHUD();
      if (saveState) saveState();
    }

    let swipeX0 = null;
    window.addEventListener('touchstart', (e) => { if (e.touches.length === 1) swipeX0 = e.touches[0].clientX; }, { passive: true });
    window.addEventListener('touchend', (e) => {
      if (swipeX0 === null || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - swipeX0;
      swipeX0 = null;
      if (dx < -65 && (state.v3UnlocksSeen.gear || state.chestsOpened >= UNLOCK_DEFS[1].atCracks)) {
        const b = document.getElementById('btn-gear'); if (b) b.click();
      } else if (dx > 65 && (state.v3UnlocksSeen.daily || state.chestsOpened >= UNLOCK_DEFS[2].atCracks)) {
        if (onOpenDaily) onOpenDaily();
      }
    }, { passive: true });

    swipeLeftCue.addEventListener('click', () => { const b = document.getElementById('btn-gear'); if (b) b.click(); });
    swipeRightCue.addEventListener('click', () => { if (onOpenDaily) onOpenDaily(); });

    fgHackHit.addEventListener('click', () => { setHackExpression('SWEET_TALK', 3.0); sweetLineCooldown = 1.45; pushStreamLine(nextSweetTalkLine(), 'ok'); if (onHackClick) onHackClick(); });
    fgPetHit.addEventListener('click', () => {
      const open = petDrawer.classList.toggle('open');
      if (open) renderPetDrawer();
    });
    durStrip.querySelectorAll('[data-v4diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        durStrip.querySelectorAll('[data-v4diff]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const orig = document.querySelector('#leg-bar .leg-chip[data-diff="' + btn.getAttribute('data-v4diff') + '"]');
        if (orig) orig.click();
      });
    });
    document.getElementById('pet-close').addEventListener('click', () => petDrawer.classList.remove('open'));
    document.getElementById('pet-boop-btn').addEventListener('click', boopPet);
    document.getElementById('pet-feed-btn').addEventListener('click', feedPet);
    document.getElementById('pet-trick-btn').addEventListener('click', trickPet);

    // Multiplatform Desktop / Keyboard Controls (Web, Steam/Electron, Chromebook, Play Games on PC)
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      const k = (e.key || '').toLowerCase();
      if (k === 'escape') {
        petDrawer.classList.remove('open');
        const dc = document.getElementById('drawer-close'); if (dc) dc.click();
      } else if (k === ' ' || k === 'enter') {
        if (!petDrawer.classList.contains('open')) { e.preventDefault(); fgHackHit.click(); }
      } else if (k === 'p' && fgPetHit.style.display !== 'none') {
        fgPetHit.click();
      } else if (k === 'g' && !swipeLeftCue.classList.contains('hidden')) {
        swipeLeftCue.click();
      } else if (k === 'd' && !swipeRightCue.classList.contains('hidden')) {
        swipeRightCue.click();
      } else if (k === '1' || k === '2' || k === '3') {
        const idx = parseInt(k, 10) - 1;
        const btns = durStrip.querySelectorAll('.v4-dur');
        if (btns[idx]) btns[idx].click();
      }
    });

    // ---------------------------------------------------------
    // 6. CLEAN CINEMATIC 3D UNLOCK CUTSCENE (Hardware Target Hidden — Open Stage!)
    // ---------------------------------------------------------
    const mentorGroup = new THREE.Group();
    mentorGroup.position.set(1.35, -1.28, -1.20);
    mentorGroup.visible = false;
    stageRoot.add(mentorGroup);

    const mentorSprite = makeAsciiBillboard('/(o_o)\\', 72, 360, 128, 2.35, 0.92);
    mentorSprite.position.set(0, 1.32, 0);
    const mentorRing = new THREE.Mesh(new THREE.TorusGeometry(0.90, 0.045, 8, 28), MAT.solidRed);
    mentorRing.rotation.x = Math.PI / 2; mentorRing.position.y = 0.06;
    const shockRing = new THREE.Mesh(
      new THREE.RingGeometry(0.4, 0.52, 32),
      new THREE.MeshBasicMaterial({ color: 0xff1e38, side: THREE.DoubleSide, transparent: true, opacity: 0.0 })
    );
    shockRing.rotation.x = -Math.PI / 2; shockRing.position.y = 0.08;
    mentorGroup.add(mentorSprite, mentorRing, shockRing);

    let cutscene = null;
    let savedCampPos = null;

    function startUnlockSequence(def, skipBlack) {
      if (!def) return;
      state.v3UnlocksSeen[def.id] = true;
      if (saveState) saveState();

      function launch3DCutscene() {
        unlockBlack.classList.remove('open');
        mentorSprite.material.userData.text = def.mentorFace;
        mentorGroup.visible = true;
        // CLEAN STAGE: hide active hardware target (camera/pi/etc.), data-beam, and foreground HUD during cutscene!
        chestRig.visible = false;
        fgHudGroup.visible = false;
        linkGroup.visible = false;
        document.body.classList.add('cutscene-active');
        document.getElementById('cut-nameplate').textContent = def.speaker;
        document.getElementById('cut-text').textContent = def.learnText;
        cutDialog.classList.add('open');
        savedCampPos = dollRig.position.clone();
        cutscene = { def, t: 0, dur: 3.6 };
        syncPetVisualStage();
      }

      if (skipBlack) {
        launch3DCutscene();
      } else {
        document.getElementById('ub-title').textContent = def.title;
        document.getElementById('ub-body').textContent = def.body;
        unlockBlack.classList.add('open');
        unlockBlack.onclick = launch3DCutscene;
      }
    }

    function checkUnlockMilestones() {
      for (let i = 0; i < UNLOCK_DEFS.length; i++) {
        const u = UNLOCK_DEFS[i];
        if (state.chestsOpened >= u.atCracks && !state.v3UnlocksSeen[u.id]) {
          startUnlockSequence(u, false);
          return;
        }
      }
    }

    // ---------------------------------------------------------
    // 7. PER-FRAME ANIMATION
    // ---------------------------------------------------------
    let lastTime = 0;
    function tick(t, dt) {
      lastTime = t;
      const expectedHw = (state.nodeNum || 0) % HW_TARGETS.length;
      if (expectedHw !== activeHwIdx) { selectHardwareTarget(expectedHw); updateRngStrip(); }
      const pet = ensurePetState(state);

      // Unified transparent > terminal stream above her head (auto-expires lines after 6.5s)
      const nowMs = performance.now();
      const phEl = document.getElementById('phase-label');
      if (phEl) {
        const phTxt = (phEl.textContent || '').trim();
        if (phTxt && phTxt !== lastPhaseText) {
          lastPhaseText = phTxt;
          pushStreamLine(phTxt, 'ok');
        }
      }
      streamTimer += dt;
      if (streamTimer >= 3.6) {
        streamTimer = 0;
        if (exprState === 'SWEET_TALK' || exprState === 'HACK' || (streamQuipIdx % 2 === 0)) {
          pushStreamLine(nextSweetTalkLine(), exprState === 'SWEET_TALK' || exprState === 'HACK' ? 'ok' : '');
        } else {
          pushStreamLine(AMBIENT_SWEET_QUIPS[Math.floor(streamQuipIdx / 2) % AMBIENT_SWEET_QUIPS.length]);
        }
        streamQuipIdx++;
      }
      for (let si = streamLines.length - 1; si >= 0; si--) {
        const age = nowMs - streamLines[si].born;
        if (age > 6500 && streamLines.length > 1) {
          streamLines[si].el.remove();
          streamLines.splice(si, 1);
        } else if (age > 5600 && streamLines.length > 1) {
          streamLines[si].el.classList.add('fading');
        }
      }

      animPhaseT += dt;
      if (v5Mascot && v5Mascot.userData) {
        const u = v5Mascot.userData;
        if (u.heroTimeUniform) u.heroTimeUniform.value = t;
        const walking = (state.mode === 'JOURNEY') || Boolean(cutscene);
        const lerp = (cur, tgt, spd) => cur + (tgt - cur) * Math.min(1, dt * spd);

        // Procedural micro-life: ear twitches & natural blinks during IDLE
        u.nextEarTwitch -= dt;
        if (u.nextEarTwitch <= 0) {
          u.nextEarTwitch = 2.4 + Math.random() * 3.4;
          if (Math.random() < 0.5) u.earTwitchL = 1.0; else u.earTwitchR = 1.0;
        }
        u.earTwitchL = Math.max(0, u.earTwitchL - dt * 5.2);
        u.earTwitchR = Math.max(0, u.earTwitchR - dt * 5.2);

        if (exprState === 'IDLE' && !walking) {
          u.nextBlink -= dt;
          if (u.nextBlink <= 0 && u.blinkTimer <= 0) {
            u.blinkTimer = 0.13;
            u.nextBlink = 3.1 + Math.random() * 2.5;
            if (drawFace && !window.__v3ExprOverride) drawFace('BLINK');
          }
          if (u.blinkTimer > 0) {
            u.blinkTimer -= dt;
            if (u.blinkTimer <= 0 && drawFace && !window.__v3ExprOverride) drawFace('CALM');
          }
        }

        // Target pose parameters (driven by state machine)
        let pelvY = 0.96, pelvX = 0, pelvRZ = 0;
        let spineRX = 0, spineRY = 0, spineRZ = 0, spineSY = 1.0;
        let neckRX = 0, neckRY = 0, neckRZ = 0;
        let shLX = 0, shLZ = -0.32, elLX = 0, wrLX = 0;
        let shRX = 0, shRZ =  0.32, elRX = 0, wrRX = 0;
        let hipLX = 0, hipLZ = 0, knLX = 0;
        let hipRX = 0, hipRZ = 0, knRX = 0;
        let earBias = 0;
        let blendSpd = 8.5;

        const expressiveActive = (exprState === 'SWEET_TALK' || exprState === 'HACK' || exprState === 'CELEBRATE' || exprState === 'PHEW' || exprState === 'PET_WAVE');
        if (expressiveActive && !cutscene) {
          dollRig.rotation.y = 0.54;
        }
        if (walking && !expressiveActive) {
          // Articulated stride with knee bend on swing-through, hip bob, and arm counter-swing
          const w = t * 8.6;
          const sL = Math.sin(w), sR = Math.sin(w + Math.PI);
          pelvY = 0.96 + Math.abs(Math.cos(w)) * 0.055;
          pelvRZ = Math.sin(w) * 0.055;
          spineRX = 0.08;
          spineRY = -Math.sin(w) * 0.09;
          neckRX = -0.05;
          neckRZ = Math.sin(w) * 0.04;
          hipLX = sL * 0.44;
          hipRX = sR * 0.44;
          knLX = Math.max(0, -sL) * 0.55;
          knRX = Math.max(0, -sR) * 0.55;
          shLX = sR * 0.38; shLZ = -0.26; elLX = -0.28 - Math.max(0, sR) * 0.25;
          shRX = sL * 0.38; shRZ =  0.26; elRX = -0.28 - Math.max(0, sL) * 0.25;
          blendSpd = 12.0;
        } else if (exprState === 'SWEET_TALK' || exprState === 'HACK') {
          // Coy sweet-talk lean toward hardware target + alternating cyber-typing/beckoning claw gestures!
          const sw = Math.sin(t * 3.4);
          const tapL = Math.sin(t * 11.5);
          const tapR = Math.sin(t * 11.5 + Math.PI);
          pelvY = 0.94 + Math.abs(sw) * 0.025;
          pelvX = 0.04 + sw * 0.02;
          pelvRZ = sw * 0.06;
          spineRX = 0.14 + Math.sin(t * 6.8) * 0.025;
          spineRY = 0.22 + sw * 0.06;   // angled warmly toward right-side hardware target
          spineRZ = -sw * 0.05;
          neckRX = -0.06 + Math.sin(t * 3.4) * 0.04;
          neckRY = 0.14;
          neckRZ = 0.14 * Math.sin(t * 2.6); // playful coaxing head tilt
          // Articulated raised forearms & fluttering claws synced to data-beam
          shLX = -0.62 + tapL * 0.10; shLZ = -0.18;
          elLX = -0.78 + tapL * 0.14; wrLX = tapL * 0.22;
          shRX = -0.74 + tapR * 0.12; shRZ =  0.14;
          elRX = -0.84 + tapR * 0.16; wrRX = tapR * 0.24;
          hipLX = -0.06; hipLZ = -0.04; knLX = 0.08;
          hipRX =  0.08; hipRZ =  0.04; knRX = 0.06;
          earBias = 0.07 + Math.sin(t * 7.2) * 0.04; // perky engaged ears
          blendSpd = 10.5;
        } else if (exprState === 'CELEBRATE') {
          // Joyful crack-celebration bounce + double-claw fist-pump + perky ears
          const hop = Math.abs(Math.sin(animPhaseT * 9.5));
          pelvY = 0.96 + hop * 0.13;
          pelvRZ = Math.sin(animPhaseT * 9.5) * 0.06;
          spineRX = -0.08;
          neckRX = -0.06;
          neckRZ = Math.sin(animPhaseT * 7.5) * 0.12;
          shLX = -2.25 + hop * 0.18; shLZ = -0.45; elLX = -0.35; wrLX = Math.sin(t * 16) * 0.18;
          shRX = -2.25 + hop * 0.18; shRZ =  0.45; elRX = -0.35; wrRX = -Math.sin(t * 16) * 0.18;
          knLX = hop * 0.18; knRX = hop * 0.18;
          earBias = 0.14;
          blendSpd = 14.0;
        } else if (exprState === 'PHEW') {
          // Relieved exhale: gentle shoulder drop, relaxed knee soften, slight ear droop
          const exh = Math.sin(Math.min(1, animPhaseT * 1.4) * Math.PI);
          pelvY = 0.935 - exh * 0.02;
          spineRX = 0.07 + exh * 0.04;
          spineSY = 1.0 - exh * 0.025;
          neckRX = 0.08;
          neckRZ = -0.09;
          shLX = 0.08; shLZ = -0.22; elLX = -0.14;
          shRX = 0.08; shRZ =  0.22; elRX = -0.14;
          knLX = 0.10; knRX = 0.10;
          earBias = -0.14; // soft relieved ear droop
          blendSpd = 7.0;
        } else if (exprState === 'PET_WAVE') {
          // Turns affectionately toward petRig & waves right clawed hand
          pelvY = 0.96 + Math.sin(t * 4.2) * 0.02;
          spineRY = 0.28;
          neckRY = 0.24;
          neckRZ = 0.10;
          shLX = -0.10; shLZ = -0.30; elLX = -0.20;
          shRX = -1.95; shRZ = 0.55 + Math.sin(t * 14.0) * 0.26;
          elRX = -0.32; wrRX = Math.sin(t * 14.0) * 0.25;
          earBias = 0.10;
          blendSpd = 11.0;
        } else {
          // Rich layered IDLE: subtle weight shift, breathing, curious glance toward target, soft arm sway
          const breath = Math.sin(t * 2.1);
          const sway = Math.sin(t * 1.15);
          const glance = Math.max(0, Math.sin(t * 0.45 - 0.8)) * 0.22;
          pelvY = 0.96 + breath * 0.014;
          pelvX = sway * 0.028;
          pelvRZ = sway * 0.032;
          spineRX = breath * 0.022;
          spineRY = glance * 0.45;
          spineRZ = -sway * 0.024;
          spineSY = 1.0 + breath * 0.015;
          neckRX = -breath * 0.02;
          neckRY = glance;
          neckRZ = Math.sin(t * 1.35) * 0.055;
          shLX = Math.sin(t * 1.9) * 0.06; shLZ = -0.32 - breath * 0.02; elLX = -0.16 - breath * 0.04;
          shRX = -Math.sin(t * 1.9) * 0.06; shRZ =  0.32 + breath * 0.02; elRX = -0.16 + breath * 0.04;
          hipLZ = -sway * 0.025; hipRZ = -sway * 0.025;
          blendSpd = 7.5;
        }

        // Apply damped interpolation to every bone in the hierarchy
        u.pelvisPivot.position.y = lerp(u.pelvisPivot.position.y, pelvY, blendSpd);
        u.pelvisPivot.position.x = lerp(u.pelvisPivot.position.x, pelvX, blendSpd);
        u.pelvisPivot.rotation.z = lerp(u.pelvisPivot.rotation.z, pelvRZ, blendSpd);

        u.spinePivot.rotation.x = lerp(u.spinePivot.rotation.x, spineRX, blendSpd);
        u.spinePivot.rotation.y = lerp(u.spinePivot.rotation.y, spineRY, blendSpd);
        u.spinePivot.rotation.z = lerp(u.spinePivot.rotation.z, spineRZ, blendSpd);
        u.spinePivot.scale.y    = lerp(u.spinePivot.scale.y,    spineSY, blendSpd);

        u.neckPivot.rotation.x = lerp(u.neckPivot.rotation.x, neckRX, blendSpd);
        u.neckPivot.rotation.y = lerp(u.neckPivot.rotation.y, neckRY, blendSpd);
        u.neckPivot.rotation.z = lerp(u.neckPivot.rotation.z, neckRZ, blendSpd);

        u.v5Shoulders[0].rotation.x = lerp(u.v5Shoulders[0].rotation.x, shLX, blendSpd);
        u.v5Shoulders[0].rotation.z = lerp(u.v5Shoulders[0].rotation.z, shLZ, blendSpd);
        u.v5Elbows[0].rotation.x    = lerp(u.v5Elbows[0].rotation.x,    elLX, blendSpd);
        u.v5Wrists[0].rotation.x    = lerp(u.v5Wrists[0].rotation.x,    wrLX, blendSpd);

        u.v5Shoulders[1].rotation.x = lerp(u.v5Shoulders[1].rotation.x, shRX, blendSpd);
        u.v5Shoulders[1].rotation.z = lerp(u.v5Shoulders[1].rotation.z, shRZ, blendSpd);
        u.v5Elbows[1].rotation.x    = lerp(u.v5Elbows[1].rotation.x,    elRX, blendSpd);
        u.v5Wrists[1].rotation.x    = lerp(u.v5Wrists[1].rotation.x,    wrRX, blendSpd);

        u.v5Hips[0].rotation.x  = lerp(u.v5Hips[0].rotation.x,  hipLX, blendSpd);
        u.v5Hips[0].rotation.z  = lerp(u.v5Hips[0].rotation.z,  hipLZ, blendSpd);
        u.v5Knees[0].rotation.x = lerp(u.v5Knees[0].rotation.x, knLX,  blendSpd);
        u.v5Hips[1].rotation.x  = lerp(u.v5Hips[1].rotation.x,  hipRX, blendSpd);
        u.v5Hips[1].rotation.z  = lerp(u.v5Hips[1].rotation.z,  hipRZ, blendSpd);
        u.v5Knees[1].rotation.x = lerp(u.v5Knees[1].rotation.x, knRX,  blendSpd);

        // Independent ears with twitch + mood bias
        const twL = Math.sin(u.earTwitchL * Math.PI) * 0.24;
        const twR = Math.sin(u.earTwitchR * Math.PI) * 0.24;
        u.v5Ears[0].rotation.z = lerp(u.v5Ears[0].rotation.z,  0.12 - earBias + twL, 14.0);
        u.v5Ears[1].rotation.z = lerp(u.v5Ears[1].rotation.z, -0.12 + earBias - twR, 14.0);

        // Spring-damped secondary follow-through on back hair mane & wireframe skirt
        const dtC = Math.min(0.05, dt);
        const targetManeZ = -u.neckPivot.rotation.z * 0.85 + Math.sin(t * 2.1 + 0.4) * 0.035;
        u.maneVelZ += ((targetManeZ - u.maneRotZ) * 48 - u.maneVelZ * 7.5) * dtC;
        u.maneRotZ += u.maneVelZ * dtC;
        u.backManePivot.rotation.z = u.maneRotZ;
        u.backManePivot.rotation.x = lerp(u.backManePivot.rotation.x, -u.spinePivot.rotation.x * 0.5 + (walking ? 0.14 : 0), 8.0);

        const targetSkirtZ = -u.pelvisPivot.rotation.z * 0.9 + Math.sin(t * 2.2) * 0.02;
        u.skirtVelZ += ((targetSkirtZ - u.skirtRotZ) * 52 - u.skirtVelZ * 8.0) * dtC;
        u.skirtRotZ += u.skirtVelZ * dtC;
        u.skirtPivot.rotation.z = u.skirtRotZ;
        u.skirtPivot.rotation.x = lerp(u.skirtPivot.rotation.x, walking ? -0.08 : 0, 8.0);
      }

      // Animate hacking <3 ASCII sparks, sweet-talk follow-up cadence, & state transitions
      if (exprState === 'SWEET_TALK' || exprState === 'HACK') {
        sparkCooldown -= dt;
        if (sparkCooldown <= 0) { sparkCooldown = 0.20; spawnHackSpark(); }
        if (exprState === 'SWEET_TALK') {
          sweetLineCooldown -= dt;
          if (sweetLineCooldown <= 0) {
            sweetLineCooldown = 99;
            // Mid-hack shift into joyful '^ ^' HACK eyes + follow-up sweet-talk line
            exprState = 'HACK';
            window.__v3ExprOverride = 'HACK';
            if (drawFace) drawFace('HACK');
            pushStreamLine(nextSweetTalkLine(), 'ok');
          }
        }
        // Subtle hardware target fluster/shudder while being sweet-talked!
        chestRig.rotation.z = Math.sin(t * 18.0) * 0.035;
      } else {
        chestRig.rotation.z *= 0.82;
      }
      if (exprTimer > 0) {
        exprTimer -= dt;
        if (exprTimer <= 0) {
          if (exprState === 'SWEET_TALK' || exprState === 'HACK' || exprState === 'CELEBRATE') {
            setHackExpression('PHEW', 1.6);
          } else {
            setHackExpression('IDLE', 0);
          }
        }
      }
      for (let hi = 0; hi < hackSparks.length; hi++) {
        const hs = hackSparks[hi];
        if (hs.life <= 0) continue;
        hs.life -= dt;
        if (hs.life <= 0) { hs.sp.visible = false; continue; }
        hs.sp.position.x += hs.vx * dt;
        hs.sp.position.y += hs.vy * dt;
        hs.sp.position.z += hs.vz * dt;
        hs.sp.material.opacity = Math.max(0, hs.life / hs.maxLife);
      }

      hwLeds.forEach((led, idx) => { led.visible = Math.sin(t * (4 + idx) + idx) > -0.3; });
      if (piGroup.visible && piGroup.userData.cube) {
        piGroup.userData.cube.rotation.y += dt * 1.4;
        piGroup.userData.cube.position.y = 1.05 + Math.sin(t * 2.8) * 0.06;
      }
      if (camGroup.visible && camGroup.userData.head) {
        camGroup.userData.head.rotation.y = Math.sin(t * 1.2) * 0.42;
      }

      if (linkGroup.visible) {
        const p0 = new THREE.Vector3(dollRig.position.x + 0.36, dollRig.position.y + 0.92, dollRig.position.z + 0.12);
        const p2 = new THREE.Vector3(chestRig.position.x - 0.10, chestRig.position.y + 0.62, chestRig.position.z + 0.05);
        const p1 = new THREE.Vector3((p0.x + p2.x) * 0.5, Math.max(p0.y, p2.y) + 0.38 + Math.sin(t * 3.2) * 0.05, (p0.z + p2.z) * 0.5 + 0.12);
        linkGeo.setFromPoints([p0, p1, p2]);
        packets.forEach((pk) => {
          const u = (t * 0.65 + pk.phase) % 1;
          const inv = 1 - u;
          pk.mesh.position.set(
            inv * inv * p0.x + 2 * inv * u * p1.x + u * u * p2.x,
            inv * inv * p0.y + 2 * inv * u * p1.y + u * u * p2.y,
            inv * inv * p0.z + 2 * inv * u * p1.z + u * u * p2.z
          );
          pk.mesh.rotation.y += dt * 3.0;
        });
      }

      // Clean ~10deg 3D text oscillation (0.175 rad)
      const deg10 = 0.175;
      fgHackPivot.rotation.y = 0.24 + Math.sin(t * 1.35) * deg10;
      fgHackPivot.rotation.x = -0.10 + Math.cos(t * 1.05) * (deg10 * 0.45);
      if (fgPetPivot.visible) {
        fgPetPivot.rotation.y = 0.24 + Math.sin(t * 1.6 + 0.9) * deg10;
        fgPetPivot.rotation.x = -0.10 + Math.cos(t * 1.2 + 0.5) * (deg10 * 0.45);
      }

      if (petTrickCooldown > 0) petTrickCooldown = Math.max(0, petTrickCooldown - dt);
      if (petRig.visible && !cutscene) {
        petTimeUniform.value = t;
        petScavengeTimer += dt;
        const moodMult = 1.0 + pet.mood * 1.5;
        const stInfo = PET_STAGES[pet.stage] || PET_STAGES[0];
        if (petScavengeTimer >= 1.0) {
          petScavengeTimer -= 1.0;
          petScrapFrac += stInfo.rate * moodMult;
          if (petScrapFrac >= 1) { const whole = Math.floor(petScrapFrac); petScrapFrac -= whole; state.essence = (state.essence || 0) + whole; }
          pet.mood = Math.max(0.25, pet.mood - 0.008);
          updateRngStrip();
          if (syncHUD) syncHUD();
          if (petDrawer.classList.contains('open')) renderPetDrawer();
        }
        const hopFreq = petBoopTimer > 0 ? 12.5 : 4.2;
        const hopAmp  = petBoopTimer > 0 ? 0.26 : 0.075;
        const hopVal  = Math.abs(Math.sin(t * hopFreq));
        petBodyGroup.position.y = hopVal * hopAmp;
        // Cute squash-and-stretch + ear wiggle + tail wag!
        petBodyGroup.scale.set(1.0 + (1 - hopVal) * 0.05, 0.96 + hopVal * 0.08, 1.0 + (1 - hopVal) * 0.05);
        petEarLPivot.rotation.z =  0.28 + Math.sin(t * (petBoopTimer > 0 ? 16 : 3.6)) * (petBoopTimer > 0 ? 0.22 : 0.07);
        petEarRPivot.rotation.z = -0.28 - Math.sin(t * (petBoopTimer > 0 ? 16 : 3.6) + 0.6) * (petBoopTimer > 0 ? 0.22 : 0.07);
        petTailPivot.rotation.z = Math.sin(t * (petBoopTimer > 0 ? 18 : 6.2)) * (petBoopTimer > 0 ? 0.55 : 0.28);
        const eyeScaleY = (Math.sin(t * 0.9) > 0.97 && petBoopTimer <= 0) ? 0.15 : 1.0;
        petEyeL.scale.y = eyeScaleY;
        petEyeR.scale.y = eyeScaleY;
        if (pet.stage >= 2) {
          petBodyGroup.position.y += 0.18 + Math.sin(t * 2.5) * 0.05;
          haloRing.rotation.z += dt * 1.8;
        }
        if (pet.stage >= 3) {
          haloRing2.rotation.z -= dt * 2.2;
          petStage3.rotation.y += dt * 1.4;
        }
        if (petBoopTimer > 0) {
          petBoopTimer -= dt;
          petBodyGroup.rotation.y += dt * 9.0;
          if (petBoopTimer <= 0) {
            petBodyGroup.rotation.y = 0;
            petSpark.visible = false;
          }
        }
      }

      if (cutscene) {
        cutscene.t += dt;
        const p = Math.min(1, cutscene.t / cutscene.dur);
        const pull = Math.sin(p * Math.PI);
        const isPortrait = (window.innerWidth / Math.max(1, window.innerHeight)) < 0.85;
        const baseZ = isPortrait ? 10.2 : 8.9;
        const baseY = isPortrait ? 1.25 : 1.48;
        camera.position.set(0.25 * pull, baseY + 0.85 * pull, baseZ + 2.6 * pull);
        camera.lookAt(0.25 * pull, (isPortrait ? -0.15 : 0.10) + 0.20 * pull, -1.8);

        const runPhase = p < 0.62 ? Math.min(1, Math.max(0, (p - 0.06) / 0.42)) : Math.max(0, 1 - (p - 0.68) / 0.28);
        dollRig.position.x = savedCampPos.x + (0.18 - savedCampPos.x) * runPhase;
        dollRig.position.z = savedCampPos.z + (-0.85 - savedCampPos.z) * runPhase;
        // Energetic run-hop while moving toward mentor
        const isMoving = (p > 0.06 && p < 0.48) || (p > 0.68 && p < 0.96);
        dollRig.position.y = savedCampPos.y + (isMoving ? Math.abs(Math.sin(t * 14)) * 0.14 : 0);
        dollRig.rotation.y = p < 0.62 ? 1.05 : 0.54;

        if (p > 0.42) {
          const sp = (p - 0.42) / 0.58;
          shockRing.scale.setScalar(1 + sp * 4.5);
          shockRing.material.opacity = Math.max(0, (1 - sp) * 0.85);
        }
        mentorRing.rotation.z += dt * 2.4;

        if (p >= 1) {
          dollRig.position.copy(savedCampPos);
          dollRig.rotation.y = 0.54;
          applyPortraitFraming();
          mentorGroup.visible = false;
          chestRig.visible = true;
          fgHudGroup.visible = true;
          linkGroup.visible = true;
          cutDialog.classList.remove('open');
          document.body.classList.remove('cutscene-active');
          cutscene = null;
        }
      }
    }

    function onNodeCracked(info) {
      const hw = HW_TARGETS[activeHwIdx];
      const pet = ensurePetState(state);
      const prevStage = pet.stage;
      pet.xp += hw.bonus.petXp ? 15 : 9;
      ensurePetState(state);
      setHackExpression('CELEBRATE', 1.15);
      if (info && (info.isCrit || info.isPity || info.isNewBest || info.mut)) {
        const tag = info.isPity ? 'FATE×8 HIT!' : (info.isCrit ? 'CRIT ×2!' : (info.mut ? info.mut.name + '!' : 'NEW BEST!'));
        pushStreamLine('★ ' + tag + ' ' + (info.best ? info.best.name : hw.code) + ' <3', 'ok');
      }
      pushStreamLine(CRACK_SWEET_LINES[hw.id] || ('phew;; cracked ' + hw.code + ' (' + hw.bias + ')'), 'ok');
      if (pet.stage > prevStage) pushStreamLine('★ PET EVOLVED -> ' + PET_STAGES[pet.stage].name + '!!', 'ok');
      // Keep same hardware device at current camp node until player hacks to the next node!
      syncPetVisualStage();
      updateRngStrip();
      checkUnlockMilestones();
    }

    selectHardwareTarget(activeHwIdx);
    syncPetVisualStage();
    updateRngStrip();

    const api = {
      HW_TARGETS, PET_STAGES, UNLOCK_DEFS,
      tick, onNodeCracked,
      onNodeAdvanced: () => {
        const nextIdx = (state.nodeNum || 0) % HW_TARGETS.length;
        selectHardwareTarget(nextIdx);
        updateRngStrip();
        const hw = HW_TARGETS[nextIdx];
        pushStreamLine('arrived at NODE ' + (state.nodeNum || 0) + ' -> ' + hw.code + ' ' + hw.name + ' (' + hw.bias + ')', 'ok');
      },
      selectHardwareTarget, syncPetVisualStage,
      renderPetDrawer, boopPet, feedPet, startUnlockSequence,
      setCutsceneProgress: (p) => {
        startUnlockSequence(UNLOCK_DEFS[0], true);
        cutscene.t = p * cutscene.dur;
        tick(lastTime + 0.016, 0.016);
      },
      unlockAllForPreview: () => {
        state.v3UnlocksSeen.pet = true;
        state.v3UnlocksSeen.gear = true;
        state.v3UnlocksSeen.daily = true;
        syncPetVisualStage();
      },
      openPetDrawer: (open) => {
        petDrawer.classList.toggle('open', open);
        if (open) renderPetDrawer();
      },
      petRig, fgHudGroup, hwMeshes, setHackExpression, spawnHackSpark, nextSweetTalkLine, syncTheme: (pal) => {
        if (!pal) return;
        const cR = new THREE.Color(pal.r || '#ff1e38');
        const cA = new THREE.Color(pal.a || '#f4f6fa');
        if (linkMat) linkMat.color.copy(cR);
        if (sceneryGroup && sceneryGroup.userData && sceneryGroup.userData.wireRed) {
          sceneryGroup.userData.wireRed.uniforms.uColor.value.copy(cR);
        }
        if (fgHackMesh) {
          fgHackMesh.traverse((ch) => {
            if (ch.isMesh && Array.isArray(ch.material) && ch.material.length >= 2) {
              ch.material[0].color.copy(cA);
              ch.material[1].color.copy(cR);
            }
          });
        }
      }, getActiveRngBonuses, trickPet, isExpressiveActive: () => (exprState === 'SWEET_TALK' || exprState === 'HACK' || exprState === 'CELEBRATE' || exprState === 'PHEW' || exprState === 'PET_WAVE'), getMascot: () => v5Mascot
    };
    root.RatV3World = api;
    return api;
  }

  root.initRatV3World = initV3World;
  root.RatV3Data = { HW_TARGETS, PET_STAGES, UNLOCK_DEFS, ensurePetState };
})(typeof window !== 'undefined' ? window : globalThis);
