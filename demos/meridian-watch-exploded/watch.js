/* ==========================================================================
   Meridian - procedural three.js watch
   Every part is built from code: no model files, no image files.
   ========================================================================== */

export function createMeridianWatch(THREE, canvas) {
  const TAU = Math.PI * 2;
  const V2 = (x, y) => new THREE.Vector2(x, y);
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
    stencil: false,
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  if (!renderer.getContext()) throw new Error("WebGL context unavailable");

  const MAX_ANISO = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 120);
  camera.position.set(0, 0, 30);
  camera.lookAt(0, 0, 0);
  const visibleHeight = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);

  /* ------------------------------------------------------------------------
     Studio environment (procedural softboxes → PMREM reflections)
     ------------------------------------------------------------------------ */
  function buildEnvironment() {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = new THREE.Scene();
    env.background = new THREE.Color(0x514a43);
    const panelGeo = new THREE.PlaneGeometry(1, 1);
    const addPanel = (w, h, hex, power, pos) => {
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(hex).multiplyScalar(power),
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(panelGeo, mat);
      mesh.scale.set(w, h, 1);
      mesh.position.set(pos[0], pos[1], pos[2]);
      mesh.lookAt(0, 0, 0);
      env.add(mesh);
    };
    addPanel(12, 5.5, 0xfff4e6, 3.4, [0, 8, 4.5]);      // overhead softbox
    addPanel(3.4, 8.5, 0xe8f0ff, 3.8, [-6.2, 2.2, 9]); // cool front-left strip
    addPanel(2.2, 7.5, 0xffd9b9, 3.4, [6.8, 1.0, 8]);  // warm front-right strip
    addPanel(18, 12, 0xfff9f2, 0.88, [0, 2, 13.2]);    // broad front fill (behind camera)
    addPanel(10, 3.4, 0xffdcbf, 1.2, [0, -7.5, 6]);    // lower bounce
    addPanel(6.5, 0.9, 0xffffff, 2.4, [-1.5, 6.2, 11]); // slim highlight strip
    const tex = pmrem.fromScene(env, 0.035).texture;
    panelGeo.dispose();
    env.traverse((o) => {
      if (o.material) o.material.dispose();
    });
    pmrem.dispose();
    return tex;
  }

  scene.environment = buildEnvironment();
  if ("environmentIntensity" in scene) scene.environmentIntensity = 0.9;

  const keyLight = new THREE.DirectionalLight(0xfff2df, 1.85);
  keyLight.position.set(5, 7, 9);
  scene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(0xc8dcff, 0.65);
  fillLight.position.set(-8, -2, 6);
  scene.add(fillLight);
  const rimLight = new THREE.DirectionalLight(0xffffff, 0.9);
  rimLight.position.set(-4, 8, 2);
  scene.add(rimLight);
  scene.add(new THREE.AmbientLight(0xfff4e6, 0.15));

  /* ------------------------------------------------------------------------
     Canvas texture helpers
     ------------------------------------------------------------------------ */
  function makeTexture(w, h, draw, { srgb = true, repeat = null } = {}) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    draw(ctx, w, h);
    const tex = new THREE.CanvasTexture(c);
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = MAX_ANISO;
    if (repeat) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeat[0], repeat[1]);
    }
    return tex;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function spacedText(ctx, text, cx, y, spacing, align = "center") {
    const chars = [...text];
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
    let x = align === "center" ? cx - total / 2 : cx;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    chars.forEach((ch, i) => {
      ctx.fillText(ch, x, y);
      x += widths[i] + spacing;
    });
  }

  /* Dial: opaline ivory, guilloché, meridian motif, date window and minute track */
  const dialTex = makeTexture(1024, 1024, (ctx) => {
    ctx.clearRect(0, 0, 1024, 1024);
    ctx.save();
    ctx.beginPath();
    ctx.arc(512, 512, 512, 0, TAU);
    ctx.clip();

    const bg = ctx.createRadialGradient(448, 404, 24, 512, 512, 536);
    bg.addColorStop(0, "#fcf8ed");
    bg.addColorStop(0.52, "#f0e8d7");
    bg.addColorStop(0.85, "#ded3bd");
    bg.addColorStop(1, "#c8bba0");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 1024);

    const warm = ctx.createRadialGradient(720, 680, 10, 720, 680, 320);
    warm.addColorStop(0, "rgba(255,236,205,.38)");
    warm.addColorStop(1, "rgba(255,236,205,0)");
    ctx.fillStyle = warm;
    ctx.fillRect(0, 0, 1024, 1024);

    // Fine concentric guilloché
    for (let r = 18; r < 506; r += 6.4) {
      ctx.beginPath();
      ctx.arc(512, 512, r, 0, TAU);
      ctx.lineWidth = r > 430 ? 1.7 : 1.1;
      ctx.strokeStyle = `rgba(98,80,52,${0.034 + 0.024 * Math.sin(r * 0.62)})`;
      ctx.stroke();
    }
    // Sunburst rays
    ctx.save();
    ctx.translate(512, 512);
    for (let i = 0; i < 180; i++) {
      ctx.rotate(TAU / 180);
      ctx.beginPath();
      ctx.moveTo(118, 0);
      ctx.lineTo(430, 0);
      ctx.strokeStyle = "rgba(255,255,255,.05)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();

    // Terracotta meridian motif
    ctx.save();
    ctx.translate(512, 512);
    ctx.strokeStyle = "rgba(184,92,50,.34)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 148, 330, 0, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = "rgba(184,92,50,.17)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 74, 330, 0, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = "rgba(184,92,50,.65)";
    ctx.beginPath();
    ctx.arc(0, -330, 4.5, 0, TAU);
    ctx.fill();
    ctx.restore();

    // Minute track
    ctx.save();
    ctx.translate(512, 512);
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * TAU - Math.PI / 2;
      const major = i % 5 === 0;
      const r1 = major ? 452 : 466;
      const r2 = 499;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
      ctx.strokeStyle = major ? "rgba(27,45,39,.88)" : "rgba(27,45,39,.44)";
      ctx.lineWidth = major ? 4.5 : 2;
      ctx.lineCap = "round";
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 446, 0, TAU);
    ctx.strokeStyle = "rgba(27,45,39,.1)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Printed signature
    ctx.fillStyle = "#10211c";
    ctx.font = '600 38px "DM Sans", Arial, sans-serif';
    spacedText(ctx, "MERIDIAN", 512, 324, 9);
    ctx.fillStyle = "rgba(18,34,29,.82)";
    ctx.font = '400 15px "DM Mono", monospace';
    spacedText(ctx, "GENÈVE", 512, 360, 6);

    ctx.fillStyle = "rgba(18,34,29,.82)";
    ctx.font = '500 14px "DM Mono", monospace';
    spacedText(ctx, "AUTOMATIQUE", 512, 806, 5.2);
    ctx.fillStyle = "rgba(18,34,29,.62)";
    ctx.font = '400 11px "DM Mono", monospace';
    spacedText(ctx, "SWISS MADE", 512, 852, 4.2);

    // Date aperture at 4:30
    ctx.save();
    ctx.translate(512 + Math.SQRT1_2 * 312, 512 + Math.SQRT1_2 * 312);
    ctx.fillStyle = "rgba(30,22,10,.16)";
    roundRect(ctx, -30, -22, 76, 54, 10);
    ctx.fill();
    ctx.fillStyle = "#f8f1e3";
    roundRect(ctx, -36, -27, 76, 54, 10);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(29,48,41,.5)";
    ctx.stroke();
    ctx.fillStyle = "#1d2f29";
    ctx.font = '500 37px "DM Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("16", 2, 1);
    ctx.restore();

    const vignette = ctx.createRadialGradient(512, 512, 350, 512, 512, 520);
    vignette.addColorStop(0, "rgba(77,60,36,0)");
    vignette.addColorStop(1, "rgba(77,60,36,.2)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, 1024, 1024);
    ctx.restore();
  });

  /* Movement main plate: circular graining on anthracite */
  const plateTex = makeTexture(1024, 1024, (ctx) => {
    ctx.fillStyle = "#1e2225";
    ctx.fillRect(0, 0, 1024, 1024);
    const g = ctx.createRadialGradient(390, 350, 24, 512, 512, 560);
    g.addColorStop(0, "#5d6369");
    g.addColorStop(0.55, "#3a3f44");
    g.addColorStop(1, "#202427");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(512, 512, 512, 0, TAU);
    ctx.fill();
    for (let r = 10; r < 510; r += 4) {
      ctx.beginPath();
      ctx.arc(512, 512, r, 0, TAU);
      ctx.strokeStyle = r % 8 < 4 ? "rgba(255,255,255,.055)" : "rgba(0,0,0,.11)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    for (let i = 0; i < 230; i++) {
      const a = Math.random() * TAU;
      const r = 50 + Math.random() * 440;
      ctx.beginPath();
      ctx.arc(512, 512, r, a, a + 0.12 + Math.random() * 0.9);
      ctx.strokeStyle = Math.random() > 0.5 ? "rgba(255,255,255,.055)" : "rgba(0,0,0,.085)";
      ctx.lineWidth = 1 + Math.random() * 2;
      ctx.stroke();
    }
    const v = ctx.createRadialGradient(512, 512, 320, 512, 512, 512);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(0,0,0,.45)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, 1024, 1024);
  });

  /* Côtes de Genève stripes for bridges and rotor */
  const genevaTex = makeTexture(
    512,
    512,
    (ctx) => {
      for (let x = 0; x < 512; x += 64) {
        const lg = ctx.createLinearGradient(x, 0, x + 64, 0);
        lg.addColorStop(0, "#878d93");
        lg.addColorStop(0.34, "#f4f5f6");
        lg.addColorStop(0.6, "#c1c5c9");
        lg.addColorStop(1, "#7c8288");
        ctx.fillStyle = lg;
        ctx.fillRect(x, 0, 64, 512);
      }
      for (let i = 0; i < 140; i++) {
        const y = Math.random() * 512;
        ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.06)";
        ctx.fillRect(0, y, 512, 1);
      }
    },
    { repeat: [1, 1] }
  );

  /* Brushed steel for the case and lugs */
  const brushedTex = makeTexture(
    256,
    256,
    (ctx) => {
      ctx.fillStyle = "#d4d6d8";
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 520; i++) {
        const y = Math.random() * 256;
        const x = Math.random() * 256;
        const light = Math.random() > 0.5;
        ctx.strokeStyle = light
          ? `rgba(255,255,255,${0.04 + Math.random() * 0.09})`
          : `rgba(20,24,28,${0.03 + Math.random() * 0.07})`;
        ctx.lineWidth = 0.5 + Math.random();
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 24 + Math.random() * 90, y);
        ctx.stroke();
      }
    },
    { repeat: [2, 1] }
  );

  /* Full-grain leather (near-white map, tinted by material colour) */
  const leatherTex = makeTexture(
    512,
    512,
    (ctx) => {
      ctx.fillStyle = "#f3eee8";
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 9500; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const r = 0.5 + Math.random() * 2.2;
        ctx.fillStyle =
          Math.random() > 0.48
            ? `rgba(58,38,22,${0.025 + Math.random() * 0.075})`
            : `rgba(255,255,255,${0.03 + Math.random() * 0.08})`;
        ctx.beginPath();
        ctx.ellipse(x, y, r * (1 + Math.random() * 1.5), r, Math.random() * Math.PI, 0, TAU);
        ctx.fill();
      }
      for (let i = 0; i < 110; i++) {
        let x = Math.random() * 512;
        let y = Math.random() * 512;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let k = 0; k < 4; k++) {
          x += (Math.random() - 0.5) * 60;
          y += (Math.random() - 0.5) * 60;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(50,35,22,${0.02 + Math.random() * 0.045})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    },
    { repeat: [2, 1.5] }
  );

  /* Soft grounding shadow behind the watch */
  const shadowTex = makeTexture(512, 512, (ctx) => {
    ctx.clearRect(0, 0, 512, 512);
    const g = ctx.createRadialGradient(256, 256, 16, 256, 256, 250);
    g.addColorStop(0, "rgba(20,35,31,.5)");
    g.addColorStop(0.42, "rgba(20,35,31,.24)");
    g.addColorStop(1, "rgba(20,35,31,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
  });

  /* ------------------------------------------------------------------------
     Materials
     ------------------------------------------------------------------------ */
  const M = {};
  M.brushedSteel = new THREE.MeshStandardMaterial({
    map: brushedTex,
    color: 0xe8eaec,
    metalness: 1,
    roughness: 0.28,
    envMapIntensity: 1.08,
    side: THREE.DoubleSide,
  });
  M.polishedSteel = new THREE.MeshStandardMaterial({
    color: 0xd9dcdf,
    metalness: 1,
    roughness: 0.11,
    envMapIntensity: 1.08,
  });
  M.roseGold = new THREE.MeshStandardMaterial({
    color: 0xd1976a,
    metalness: 1,
    roughness: 0.21,
    envMapIntensity: 1.1,
  });
  M.gold = new THREE.MeshStandardMaterial({
    color: 0xcc9d57,
    metalness: 1,
    roughness: 0.23,
    envMapIntensity: 1.0,
  });
  M.copper = new THREE.MeshStandardMaterial({
    color: 0xc16236,
    metalness: 0.96,
    roughness: 0.24,
    envMapIntensity: 1.0,
  });
  M.bridge = new THREE.MeshStandardMaterial({
    map: genevaTex,
    color: 0xd7dadd,
    metalness: 0.97,
    roughness: 0.25,
    envMapIntensity: 1.05,
  });
  M.ruby = new THREE.MeshPhysicalMaterial({
    color: 0xb51b4c,
    metalness: 0,
    roughness: 0.08,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.25,
    emissive: 0x4b0a1f,
    emissiveIntensity: 0.38,
  });
  M.darkMetal = new THREE.MeshStandardMaterial({
    color: 0x15191c,
    metalness: 0.65,
    roughness: 0.4,
    envMapIntensity: 0.8,
  });
  M.ink = new THREE.MeshStandardMaterial({
    color: 0x182d27,
    metalness: 0.55,
    roughness: 0.36,
    envMapIntensity: 0.8,
  });
  M.hairspring = new THREE.MeshStandardMaterial({
    color: 0x2a5e84,
    metalness: 0.9,
    roughness: 0.28,
    envMapIntensity: 1.1,
  });
  M.lume = new THREE.MeshStandardMaterial({
    color: 0xf3eddb,
    metalness: 0,
    roughness: 0.55,
    emissive: 0xfff0d0,
    emissiveIntensity: 0.07,
  });
  M.dial = new THREE.MeshStandardMaterial({
    map: dialTex,
    color: 0xf6f1e7,
    metalness: 0.2,
    roughness: 0.58,
    envMapIntensity: 0.34,
  });
  M.plate = new THREE.MeshStandardMaterial({
    map: plateTex,
    color: 0xffffff,
    metalness: 0.82,
    roughness: 0.44,
    envMapIntensity: 0.85,
  });
  M.leather = new THREE.MeshPhysicalMaterial({
    map: leatherTex,
    color: 0x8c512c,
    metalness: 0,
    roughness: 0.64,
    clearcoat: 0.14,
    clearcoatRoughness: 0.52,
    envMapIntensity: 0.55,
    side: THREE.DoubleSide,
  });
  M.thread = new THREE.MeshStandardMaterial({
    color: 0xd9c8a8,
    metalness: 0,
    roughness: 0.84,
  });
  M.glass = new THREE.MeshPhysicalMaterial({
    color: 0xdff4f0,
    metalness: 0,
    roughness: 0.02,
    transparent: true,
    opacity: 0.22,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    envMapIntensity: 2.1,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  M.glassEdge = new THREE.MeshPhysicalMaterial({
    color: 0xd2efea,
    metalness: 0,
    roughness: 0.06,
    transparent: true,
    opacity: 0.82,
    envMapIntensity: 1.8,
    depthWrite: false,
  });
  M.sapphireBack = new THREE.MeshPhysicalMaterial({
    color: 0xcfe9e5,
    metalness: 0,
    roughness: 0.04,
    transparent: true,
    opacity: 0.2,
    clearcoat: 1,
    envMapIntensity: 1.7,
    depthWrite: false,
  });

  /* ------------------------------------------------------------------------
     Geometry helpers
     ------------------------------------------------------------------------ */
  function addMesh(parent, geo, mat, x = 0, y = 0, z = 0) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  function extrude(shape, depth, bevel = 0.02, bevelSegments = 3, curveSegments = 72) {
    return new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: bevel > 0,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments,
      curveSegments,
      steps: 1,
    });
  }

  function circleShape(r) {
    const s = new THREE.Shape();
    s.absarc(0, 0, r, 0, TAU, false);
    return s;
  }

  function ringShape(outerR, innerR) {
    const s = new THREE.Shape();
    s.absarc(0, 0, outerR, 0, TAU, false);
    const hole = new THREE.Path();
    hole.absarc(0, 0, innerR, 0, TAU, true);
    s.holes.push(hole);
    return s;
  }

  function armShape(x1, y1, x2, y2, w1, w2) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const px = -Math.sin(ang);
    const py = Math.cos(ang);
    const s = new THREE.Shape();
    s.moveTo(x1 - px * w1, y1 - py * w1);
    s.lineTo(x2 - px * w2, y2 - py * w2);
    s.absarc(x2, y2, w2, ang - Math.PI / 2, ang + Math.PI / 2, false);
    s.lineTo(x1 + px * w1, y1 + py * w1);
    s.absarc(x1, y1, w1, ang + Math.PI / 2, ang + (3 * Math.PI) / 2, false);
    return s;
  }

  function sectorShape(radius, a0, a1) {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.absarc(0, 0, radius, a0, a1, false);
    s.lineTo(0, 0);
    return s;
  }

  function makeGearGeometry({
    radius,
    teeth,
    toothDepth = 0.05,
    thickness = 0.045,
    holeRadius = 0.1,
    spokes = 0,
    rim = 0.1,
    hub = 0.18,
  }) {
    const s = new THREE.Shape();
    const rootR = radius - toothDepth / 2;
    const tipR = radius + toothDepth / 2;
    const step = TAU / teeth;
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step;
      const pts = [
        [a0, rootR],
        [a0 + step * 0.16, tipR],
        [a0 + step * 0.42, tipR],
        [a0 + step * 0.58, rootR],
      ];
      pts.forEach(([a, r], k) => {
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        if (i === 0 && k === 0) s.moveTo(x, y);
        else s.lineTo(x, y);
      });
    }
    s.closePath();

    if (spokes > 0) {
      const rOuter = rootR - rim;
      const rInner = Math.max(hub, holeRadius + 0.04);
      if (rOuter - rInner > 0.045) {
        const sector = TAU / spokes;
        const gap = sector * 0.56;
        const startOff = sector * 0.22;
        for (let k = 0; k < spokes; k++) {
          const a0 = k * sector + startOff;
          const a1 = a0 + gap;
          const hole = new THREE.Path();
          hole.absarc(0, 0, rOuter, a0, a1, false);
          hole.absarc(0, 0, rInner, a1, a0, true);
          hole.closePath();
          s.holes.push(hole);
        }
      }
    }
    if (holeRadius > 0) {
      const c = new THREE.Path();
      c.absarc(0, 0, holeRadius, 0, TAU, true);
      s.holes.push(c);
    }
    const geo = new THREE.ExtrudeGeometry(s, {
      depth: thickness,
      bevelEnabled: true,
      bevelThickness: 0.007,
      bevelSize: 0.007,
      bevelSegments: 2,
      curveSegments: 24,
    });
    geo.translate(0, 0, -thickness / 2);
    return geo;
  }

  function mirrorClone(geo, sx, sy) {
    const g = geo.clone();
    g.scale(sx, sy, 1);
    if (sx * sy < 0) {
      if (g.index) {
        const arr = g.index.array;
        for (let i = 0; i < arr.length; i += 3) {
          const tmp = arr[i + 1];
          arr[i + 1] = arr[i + 2];
          arr[i + 2] = tmp;
        }
        g.index.needsUpdate = true;
      } else {
        for (const name of Object.keys(g.attributes)) {
          const attr = g.attributes[name];
          const n = attr.itemSize;
          const arr = attr.array;
          for (let i = 0; i < attr.count; i += 3) {
            for (let k = 0; k < n; k++) {
              const a = (i + 1) * n + k;
              const b = (i + 2) * n + k;
              const tmp = arr[a];
              arr[a] = arr[b];
              arr[b] = tmp;
            }
          }
          attr.needsUpdate = true;
        }
      }
      g.computeVertexNormals();
    }
    return g;
  }

  function makeDecalTexture(text, { color = "#262b2e", font = '500 56px "DM Sans", Arial, sans-serif', spacing = 3, padding = 10 } = {}) {
    const probe = document.createElement("canvas").getContext("2d");
    probe.font = font;
    const chars = [...text];
    let width = 0;
    for (const ch of chars) width += probe.measureText(ch).width + spacing;
    width = Math.ceil(width - spacing + padding * 2);
    const sizeMatch = font.match(/(\d+)px/);
    const fontSize = sizeMatch ? parseInt(sizeMatch[1], 10) : 40;
    const height = Math.ceil(fontSize * 1.45 + padding * 2);
    const c = document.createElement("canvas");
    c.width = width;
    c.height = height;
    const ctx = c.getContext("2d");
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textBaseline = "middle";
    let x = padding;
    for (const ch of chars) {
      ctx.fillText(ch, x, height / 2 + 1);
      x += ctx.measureText(ch).width + spacing;
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = MAX_ANISO;
    return { texture: tex, aspect: width / height };
  }

  function addDecal(parent, text, { width = 0.4, x = 0, y = 0, z = 0, rot = 0, color = "#262b2e", font, spacing = 3 } = {}) {
    const { texture, aspect } = makeDecalTexture(text, { color, font, spacing });
    const mat = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, width / aspect), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.z = rot;
    parent.add(mesh);
    return mesh;
  }

  function addScrew(parent, x, y, z, r = 0.055, rot = 0) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.z = rot;
    addMesh(g, new THREE.CylinderGeometry(r, r, 0.026, 24).rotateX(Math.PI / 2), M.polishedSteel, 0, 0, 0);
    addMesh(g, new THREE.BoxGeometry(r * 1.35, r * 0.2, 0.007), M.darkMetal, 0, 0, 0.016);
    parent.add(g);
    return g;
  }

  function addJewel(parent, x, y, z, r = 0.095) {
    addMesh(parent, new THREE.CylinderGeometry(r, r * 1.04, 0.022, 32).rotateX(Math.PI / 2), M.gold, x, y, z);
    addMesh(parent, new THREE.CylinderGeometry(r * 0.56, r * 0.62, 0.03, 28).rotateX(Math.PI / 2), M.ruby, x, y, z + 0.016);
    addMesh(parent, new THREE.CylinderGeometry(r * 0.16, r * 0.16, 0.012, 16).rotateX(Math.PI / 2), M.gold, x, y, z + 0.035);
  }

  const root = new THREE.Group();
  scene.add(root);

  /* ------------------------------------------------------------------------
     Straps
     ------------------------------------------------------------------------ */
  function roundedProfile(hw, ht, r) {
    const pts = [];
    const corners = [
      [hw - r, ht - r, 0],
      [-(hw - r), ht - r, Math.PI / 2],
      [-(hw - r), -(ht - r), Math.PI],
      [hw - r, -(ht - r), Math.PI * 1.5],
    ];
    for (const [cx, cy, a0] of corners) {
      for (let k = 0; k < 3; k++) {
        const a = a0 + (k / 3) * (Math.PI / 2);
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
    }
    return pts;
  }

  function buildStrap(isTop) {
    const group = new THREE.Group();
    const sgn = isTop ? 1 : -1;
    const curve = new THREE.CatmullRomCurve3(
      [
        V3(0, 0, 0),
        V3(0, 0.48 * sgn, -0.02),
        V3(0, 0.96 * sgn, -0.24),
        V3(0, 1.28 * sgn, -0.66),
        V3(0, 1.27 * sgn, -1.18),
        V3(0, 0.92 * sgn, -1.66),
      ],
      false,
      "catmullrom",
      0.5
    );
    const SEG = 68;
    const halfTh = 0.075;
    const rad = 0.042;
    const X = V3(1, 0, 0);
    const frames = [];
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let i = 0; i <= SEG; i++) {
      const t = i / SEG;
      const p0 = curve.getPoint(t);
      const T = curve.getTangent(t).normalize();
      const Nout = new THREE.Vector3().crossVectors(T, X).normalize();
      if (isTop) Nout.negate();
      const bw = (isTop ? 0.455 : 0.43) + ((isTop ? 0.395 : 0.385) - (isTop ? 0.455 : 0.43)) * t;
      const prof = roundedProfile(bw, halfTh, rad);
      const P = prof.length;
      frames.push({ p0: p0.clone(), T: T.clone(), Nout: Nout.clone(), X: X.clone(), bw });
      for (let j = 0; j < P; j++) {
        const [u, v] = prof[j];
        const pos = p0.clone().addScaledVector(X, u).addScaledVector(Nout, v);
        positions.push(pos.x, pos.y, pos.z);
        uvs.push(j / P, t * 2.4);
      }
    }
    const P = 12;
    for (let i = 0; i < SEG; i++) {
      for (let j = 0; j < P; j++) {
        const jn = (j + 1) % P;
        const a = i * P + j;
        const b = (i + 1) * P + j;
        const c = i * P + jn;
        const d = (i + 1) * P + jn;
        indices.push(a, b, c, b, d, c);
      }
    }
    // End caps
    for (const end of [0, 1]) {
      const f = frames[end * SEG];
      const ci = positions.length / 3;
      positions.push(f.p0.x, f.p0.y, f.p0.z);
      uvs.push(0.5, end * 2.4);
      for (let j = 0; j < P; j++) {
        const jn = (j + 1) % P;
        const a = end * SEG * P + j;
        const c = end * SEG * P + jn;
        if (end === 0) indices.push(ci, c, a);
        else indices.push(ci, a, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const body = new THREE.Mesh(geo, M.leather);
    group.add(body);

    // Stitched edges
    const stitchCount = 30;
    const stitches = new THREE.InstancedMesh(new THREE.BoxGeometry(0.022, 0.064, 0.011), M.thread, stitchCount);
    const dummy = new THREE.Object3D();
    let si = 0;
    const sampleFrame = (t) => {
      const f = t * SEG;
      const i0 = Math.min(SEG - 1, Math.floor(f));
      const k = f - i0;
      const a = frames[i0];
      const b = frames[i0 + 1];
      return {
        p0: a.p0.clone().lerp(b.p0, k),
        T: a.T.clone().lerp(b.T, k).normalize(),
        Nout: a.Nout.clone().lerp(b.Nout, k).normalize(),
        X: a.X,
        bw: a.bw + (b.bw - a.bw) * k,
      };
    };
    for (const side of [-1, 1]) {
      for (let k = 0; k < stitchCount / 2; k++) {
        const t = 0.075 + (k / (stitchCount / 2 - 1)) * 0.85;
        const f = sampleFrame(t);
        const u = side * (f.bw - 0.1);
        const pos = f.p0.clone().addScaledVector(f.X, u).addScaledVector(f.Nout, halfTh + 0.005);
        const zAxis = new THREE.Vector3().crossVectors(f.X, f.T).normalize();
        const basis = new THREE.Matrix4().makeBasis(f.X, f.T, zAxis);
        dummy.position.copy(pos);
        dummy.quaternion.setFromRotationMatrix(basis);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        stitches.setMatrixAt(si++, dummy.matrix);
      }
    }
    stitches.instanceMatrix.needsUpdate = true;
    group.add(stitches);

    // Spring bar at the lugs
    addMesh(group, new THREE.CylinderGeometry(0.038, 0.038, 1.04, 16).rotateZ(Math.PI / 2), M.polishedSteel, 0, 0, 0);
    return group;
  }

  const topStrapGroup = buildStrap(true);
  topStrapGroup.position.set(0, 2.36, -0.19);
  root.add(topStrapGroup);
  const bottomStrapGroup = buildStrap(false);
  bottomStrapGroup.position.set(0, -2.36, -0.19);
  root.add(bottomStrapGroup);

  /* ------------------------------------------------------------------------
     Caseback (exhibition back with rotor)
     ------------------------------------------------------------------------ */
  const casebackGroup = new THREE.Group();
  casebackGroup.position.set(0, 0, -0.44);
  root.add(casebackGroup);

  {
    const cbGeo = new THREE.ExtrudeGeometry(ringShape(2.16, 1.16), {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 4,
      curveSegments: 96,
    });
    addMesh(casebackGroup, cbGeo, M.brushedSteel, 0, 0, 0);
    addMesh(casebackGroup, new THREE.CircleGeometry(1.17, 96), M.darkMetal, 0, 0, 0.02);
    addMesh(casebackGroup, new THREE.TorusGeometry(1.6, 0.008, 8, 96), M.polishedSteel, 0, 0, 0.112);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU + 0.4;
      addScrew(casebackGroup, Math.cos(a) * 1.86, Math.sin(a) * 1.86, 0.108, 0.058, a);
    }
    addMesh(casebackGroup, new THREE.CircleGeometry(1.15, 96), M.sapphireBack, 0, 0, 0.1);
    addMesh(casebackGroup, new THREE.TorusGeometry(1.16, 0.026, 12, 96), M.polishedSteel, 0, 0, 0.105);
    const glint = new THREE.Mesh(
      new THREE.TorusGeometry(0.82, 0.014, 8, 40, 0.9),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false })
    );
    glint.position.z = 0.108;
    glint.rotation.z = 2.0;
    casebackGroup.add(glint);
  }
  const rotorGroup = new THREE.Group();
  rotorGroup.position.z = 0.035;
  casebackGroup.add(rotorGroup);
  {
    const rotorGeo = extrude(sectorShape(1.04, -0.22 * Math.PI, 0.64 * Math.PI), 0.038, 0.01, 2, 64);
    addMesh(rotorGroup, rotorGeo, M.bridge, 0, 0, 0);
    addMesh(rotorGroup, new THREE.CylinderGeometry(0.23, 0.23, 0.062, 40).rotateX(Math.PI / 2), M.gold, 0, 0, 0.035);
    addMesh(rotorGroup, new THREE.TorusGeometry(0.165, 0.022, 10, 40), M.polishedSteel, 0, 0, 0.07);
    addDecal(rotorGroup, "MERIDIAN", { width: 0.46, x: 0.26, y: 0.53, z: 0.049, rot: -0.2, color: "rgba(34,39,42,.86)", font: '500 44px "DM Sans", Arial, sans-serif', spacing: 3.5 });
  }

  /* ------------------------------------------------------------------------
     Case middle, lugs and crown
     ------------------------------------------------------------------------ */
  const caseGroup = new THREE.Group();
  root.add(caseGroup);

  {
    const profile = [
      [1.86, -0.34], [1.97, -0.35], [2.09, -0.33], [2.18, -0.275], [2.225, -0.19],
      [2.24, -0.08], [2.24, 0.04], [2.225, 0.13], [2.185, 0.205], [2.12, 0.255],
      [2.02, 0.275], [1.88, 0.275], [1.86, 0.22], [1.86, -0.34],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    const caseGeo = new THREE.LatheGeometry(profile, 128);
    caseGeo.rotateX(Math.PI / 2);
    caseGeo.computeVertexNormals();
    addMesh(caseGroup, caseGeo, M.brushedSteel, 0, 0, 0);

    const lugShape = new THREE.Shape();
    lugShape.moveTo(0.38, 1.96);
    lugShape.bezierCurveTo(0.4, 2.16, 0.43, 2.38, 0.53, 2.53);
    lugShape.bezierCurveTo(0.6, 2.64, 0.84, 2.66, 0.91, 2.54);
    lugShape.bezierCurveTo(0.93, 2.34, 0.86, 2.08, 0.76, 1.82);
    lugShape.closePath();
    const lugBase = new THREE.ExtrudeGeometry(lugShape, {
      depth: 0.3,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.04,
      bevelSegments: 4,
      curveSegments: 28,
    });
    lugBase.translate(0, 0, -0.19);
    for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      addMesh(caseGroup, mirrorClone(lugBase, sx, sy), M.polishedSteel, 0, 0, 0);
    }

    // Crown: fluted polished steel with a rose-gold signature ring
    const crownGeo = makeGearGeometry({ radius: 0.25, teeth: 24, toothDepth: 0.042, thickness: 0.26, holeRadius: 0, spokes: 0, rim: 0.2, hub: 0.2 });
    crownGeo.rotateY(Math.PI / 2);
    addMesh(caseGroup, crownGeo, M.polishedSteel, 2.44, 0, -0.02);
    addMesh(caseGroup, new THREE.CylinderGeometry(0.125, 0.125, 0.18, 24).rotateZ(Math.PI / 2), M.polishedSteel, 2.28, 0, -0.02);
    addMesh(caseGroup, new THREE.CylinderGeometry(0.17, 0.17, 0.036, 32).rotateZ(Math.PI / 2), M.polishedSteel, 2.585, 0, -0.02);
    addMesh(caseGroup, new THREE.TorusGeometry(0.1, 0.012, 8, 32).rotateY(Math.PI / 2), M.roseGold, 2.605, 0, -0.02);
  }

  /* ------------------------------------------------------------------------
     Movement - Calibre MM·01
     ------------------------------------------------------------------------ */
  const movementGroup = new THREE.Group();
  movementGroup.position.set(0, 0, -0.16);
  root.add(movementGroup);

  const gearMeshes = [];
  const balanceRing = new THREE.Group();
  let hairspring = null;

  {
    addMesh(movementGroup, new THREE.CylinderGeometry(1.8, 1.8, 0.14, 128).rotateX(Math.PI / 2), M.plate, 0, 0, 0);
    addMesh(movementGroup, new THREE.TorusGeometry(1.71, 0.048, 14, 128), M.polishedSteel, 0, 0, 0.1);

    // Going train
    const gears = [
      { pos: [-0.58, 0.42], r: 0.62, teeth: 46, td: 0.055, spokes: 6, hub: 0.2, rim: 0.1, hole: 0.12, mat: M.gold, speed: 0.045, z: 0.108 },
      { pos: [0.22, -0.28], r: 0.44, teeth: 34, td: 0.05, spokes: 5, hub: 0.16, rim: 0.085, hole: 0.1, mat: M.gold, speed: -0.063, z: 0.114 },
      { pos: [0.68, -0.82], r: 0.28, teeth: 24, td: 0.045, spokes: 5, hub: 0.11, rim: 0.06, hole: 0.07, mat: M.gold, speed: 0.1, z: 0.114 },
      { pos: [-0.34, -0.8], r: 0.29, teeth: 24, td: 0.045, spokes: 4, hub: 0.13, rim: 0.06, hole: 0.07, mat: M.gold, speed: -0.096, z: 0.114 },
      { pos: [0.62, 0.13], r: 0.14, teeth: 16, td: 0.04, spokes: 0, hub: 0.09, rim: 0.035, hole: 0.045, mat: M.polishedSteel, speed: 0.16, z: 0.122 },
    ];
    gears.forEach((g, idx) => {
      const geo = makeGearGeometry({
        radius: g.r,
        teeth: g.teeth,
        toothDepth: g.td,
        thickness: 0.045,
        holeRadius: g.hole,
        spokes: g.spokes,
        rim: g.rim,
        hub: g.hub,
      });
      const mesh = addMesh(movementGroup, geo, g.mat, g.pos[0], g.pos[1], g.z);
      gearMeshes.push({ mesh, speed: g.speed, phase: idx * 0.31 });
      addMesh(movementGroup, new THREE.CylinderGeometry(0.052, 0.052, 0.085, 20).rotateX(Math.PI / 2), M.polishedSteel, g.pos[0], g.pos[1], g.z + 0.015);
    });

    // Bridges: tapered arms with circular bosses
    const bridgeGroup = new THREE.Group();
    movementGroup.add(bridgeGroup);
    const arms = [
      [-0.58, 0.42, -0.1, 1.62, 0.23, 0.15],
      [-0.58, 0.42, -1.54, 1.08, 0.22, 0.14],
      [0.22, -0.28, -0.34, -0.8, 0.17, 0.13],
      [0.22, -0.28, 0.68, -0.82, 0.16, 0.12],
      [-0.34, -0.8, -1.34, -1.2, 0.13, 0.095],
      [0.68, -0.82, 1.3, -1.18, 0.12, 0.085],
      [0.62, 0.13, 1.56, 0.32, 0.11, 0.075],
    ];
    arms.forEach(([x1, y1, x2, y2, w1, w2]) => {
      addMesh(bridgeGroup, extrude(armShape(x1, y1, x2, y2, w1, w2), 0.048, 0.015, 3, 40), M.bridge, 0, 0, 0.13);
    });
    const bosses = [
      [-0.58, 0.42, 0.33],
      [0.22, -0.28, 0.22],
      [0.68, -0.82, 0.135],
      [-0.34, -0.8, 0.15],
      [0.62, 0.13, 0.115],
    ];
    bosses.forEach(([x, y, r]) => {
      addMesh(bridgeGroup, extrude(circleShape(r), 0.05, 0.015, 3, 72), M.bridge, x, y, 0.14);
    });
    // Jewels on bridge pivots
    addJewel(bridgeGroup, -0.58, 0.42, 0.21, 0.1);
    addJewel(bridgeGroup, 0.22, -0.28, 0.21, 0.078);
    addJewel(bridgeGroup, 0.68, -0.82, 0.21, 0.058);
    addJewel(bridgeGroup, -0.34, -0.8, 0.21, 0.062);
    addJewel(bridgeGroup, 0.62, 0.13, 0.21, 0.052);
    // Screws at bridge feet
    addScrew(bridgeGroup, -0.07, 1.55, 0.2, 0.056, 0.5);
    addScrew(bridgeGroup, -1.49, 1.03, 0.2, 0.054, 1.1);
    addScrew(bridgeGroup, -1.29, -1.15, 0.2, 0.046, 0.2);
    addScrew(bridgeGroup, 1.25, -1.14, 0.2, 0.044, 0.9);
    addScrew(bridgeGroup, 1.51, 0.29, 0.2, 0.042, 0.3);
    // Engraved signatures
    addDecal(bridgeGroup, "MERIDIAN", { width: 0.42, x: -0.58, y: 0.4, z: 0.212, rot: -0.05, color: "#252a2d", font: '600 46px "DM Sans", Arial, sans-serif', spacing: 3.6 });
    addDecal(bridgeGroup, "CALIBRE MM·01", { width: 0.4, x: -0.36, y: 1.0, z: 0.196, rot: 1.19, color: "#252a2d", font: '500 42px "DM Sans", Arial, sans-serif', spacing: 2.8 });

    // Balance assembly (beats at 4 Hz → 28,800 vph)
    const balanceGroup = new THREE.Group();
    balanceGroup.position.set(0.95, 0.66, 0);
    movementGroup.add(balanceGroup);
    balanceRing.position.z = 0.19;
    balanceGroup.add(balanceRing);
    addMesh(balanceRing, new THREE.TorusGeometry(0.37, 0.04, 16, 72), M.gold, 0, 0, 0);
    for (let i = 0; i < 3; i++) {
      const spoke = addMesh(balanceRing, new THREE.BoxGeometry(0.038, 0.74, 0.03), M.gold, 0, 0, 0);
      spoke.rotation.z = (i * Math.PI) / 3;
    }
    addMesh(balanceRing, new THREE.CylinderGeometry(0.075, 0.075, 0.07, 24).rotateX(Math.PI / 2), M.gold, 0, 0, 0);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      addMesh(balanceRing, new THREE.SphereGeometry(0.027, 12, 10), M.roseGold, Math.cos(a) * 0.415, Math.sin(a) * 0.415, 0);
    }
    // Hairspring
    const spiral = [];
    for (let i = 0; i <= 300; i++) {
      const t = i / 300;
      const a = t * TAU * 5.5;
      const r = 0.072 + t * 0.255;
      spiral.push(V3(Math.cos(a) * r, Math.sin(a) * r, 0));
    }
    hairspring = addMesh(balanceGroup, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiral), 300, 0.0065, 5, false), M.hairspring, 0, 0, 0.158);
    addMesh(balanceGroup, new THREE.CylinderGeometry(0.036, 0.036, 0.075, 16).rotateX(Math.PI / 2), M.polishedSteel, 0, 0, 0.165);

    // Balance cock sits above the wheel
    const cockArm1 = extrude(armShape(0, 0, 1.4 - 0.95, 1.3 - 0.66, 0.16, 0.1), 0.04, 0.012, 3, 36);
    addMesh(balanceGroup, cockArm1, M.bridge, 0, 0, 0.225);
    const cockArm2 = extrude(armShape(0, 0, 1.62 - 0.95, 0.1 - 0.66, 0.14, 0.09), 0.04, 0.012, 3, 36);
    addMesh(balanceGroup, cockArm2, M.bridge, 0, 0, 0.225);
    addMesh(balanceGroup, extrude(circleShape(0.19), 0.045, 0.012, 3, 64), M.bridge, 0, 0, 0.235);
    addJewel(balanceGroup, 0, 0, 0.295, 0.075);
    addScrew(balanceGroup, 0.41, 0.6, 0.285, 0.048, 0.7);
    addScrew(balanceGroup, 0.63, -0.53, 0.285, 0.042, 0.15);
  }

  /* ------------------------------------------------------------------------
     Dial
     ------------------------------------------------------------------------ */
  const dialGroup = new THREE.Group();
  dialGroup.position.set(0, 0, 0.24);
  root.add(dialGroup);

  function markerShape(width, height) {
    const w = width / 2;
    const h = height / 2;
    const tip = 0.03;
    const s = new THREE.Shape();
    s.moveTo(-w, -h + tip);
    s.lineTo(0, -h);
    s.lineTo(w, -h + tip);
    s.lineTo(w, h - tip);
    s.lineTo(0, h);
    s.lineTo(-w, h - tip);
    s.closePath();
    return s;
  }

  {
    addMesh(dialGroup, new THREE.CylinderGeometry(1.8, 1.8, 0.06, 96).rotateX(Math.PI / 2), M.roseGold, 0, 0, -0.03);
    addMesh(dialGroup, new THREE.CircleGeometry(1.8, 128), M.dial, 0, 0, 0.008);
    // Rehaut ring and copper hairline
    const rehaut = new THREE.ExtrudeGeometry(ringShape(1.92, 1.775), {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.006,
      bevelSegments: 2,
      curveSegments: 96,
    });
    addMesh(dialGroup, rehaut, M.ink, 0, 0, 0.002);
    addMesh(dialGroup, new THREE.TorusGeometry(1.783, 0.012, 10, 128), M.copper, 0, 0, 0.046);

    const markerFull = extrude(markerShape(0.078, 0.3), 0.034, 0.011, 2, 16);
    const marker12 = extrude(markerShape(0.064, 0.34), 0.034, 0.011, 2, 16);
    const lumeFull = new THREE.BoxGeometry(0.03, 0.17, 0.01);
    const lume12 = new THREE.BoxGeometry(0.026, 0.19, 0.01);
    const R = 1.41;

    for (let hh = 0; hh < 12; hh++) {
      const a = (hh / 12) * TAU;
      if (hh === 0) {
        for (const sx of [-1, 1]) {
          const holder = new THREE.Group();
          holder.position.set(sx * 0.068, R, 0.006);
          addMesh(holder, marker12, M.roseGold);
          addMesh(holder, lume12, M.lume, 0, 0, 0.051);
          dialGroup.add(holder);
        }
      } else {
        const holder = new THREE.Group();
        holder.position.set(Math.sin(a) * R, Math.cos(a) * R, 0.006);
        holder.rotation.z = -a;
        addMesh(holder, markerFull, M.roseGold);
        addMesh(holder, lumeFull, M.lume, 0, 0, 0.051);
        dialGroup.add(holder);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Hands
     ------------------------------------------------------------------------ */
  const handsGroup = new THREE.Group();
  handsGroup.position.set(0, 0, 0.345);
  root.add(handsGroup);

  const hourPivot = new THREE.Group();
  const minutePivot = new THREE.Group();
  const secondPivot = new THREE.Group();
  handsGroup.add(hourPivot, minutePivot, secondPivot);
  minutePivot.position.z = 0.048;
  secondPivot.position.z = 0.092;

  {
    const hourShape = new THREE.Shape();
    hourShape.moveTo(-0.04, -0.16);
    hourShape.lineTo(-0.075, 0.0);
    hourShape.lineTo(-0.105, 0.36);
    hourShape.lineTo(0, 1.02);
    hourShape.lineTo(0.105, 0.36);
    hourShape.lineTo(0.075, 0.0);
    hourShape.lineTo(0.04, -0.16);
    hourShape.closePath();
    addMesh(hourPivot, extrude(hourShape, 0.014, 0.016, 2, 8), M.roseGold);

    const minuteShape = new THREE.Shape();
    minuteShape.moveTo(-0.03, -0.2);
    minuteShape.lineTo(-0.055, 0.0);
    minuteShape.lineTo(-0.078, 0.55);
    minuteShape.lineTo(0, 1.52);
    minuteShape.lineTo(0.078, 0.55);
    minuteShape.lineTo(0.055, 0.0);
    minuteShape.lineTo(0.03, -0.2);
    minuteShape.closePath();
    addMesh(minutePivot, extrude(minuteShape, 0.013, 0.014, 2, 8), M.roseGold);

    const needleShape = new THREE.Shape();
    needleShape.moveTo(-0.009, -0.36);
    needleShape.lineTo(-0.009, 0.02);
    needleShape.lineTo(-0.006, 1.45);
    needleShape.lineTo(0, 1.62);
    needleShape.lineTo(0.006, 1.45);
    needleShape.lineTo(0.009, 0.02);
    needleShape.lineTo(0.009, -0.36);
    needleShape.closePath();
    addMesh(secondPivot, extrude(needleShape, 0.008, 0.006, 1, 6), M.copper);
    addMesh(secondPivot, new THREE.CylinderGeometry(0.07, 0.07, 0.016, 28).rotateX(Math.PI / 2), M.copper, 0, -0.28, 0);

    const cap = addMesh(handsGroup, new THREE.CylinderGeometry(0.058, 0.072, 0.066, 32).rotateX(Math.PI / 2), M.roseGold, 0, 0, 0.102);
    cap.name = "hand-cap";
    addMesh(handsGroup, new THREE.SphereGeometry(0.03, 16, 12), M.copper, 0, 0, 0.14);
  }

  /* ------------------------------------------------------------------------
     Bezel
     ------------------------------------------------------------------------ */
  const bezelGroup = new THREE.Group();
  bezelGroup.position.set(0, 0, 0.255);
  root.add(bezelGroup);
  {
    const bezelGeo = new THREE.ExtrudeGeometry(ringShape(2.24, 1.86), {
      depth: 0.105,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.032,
      bevelSegments: 6,
      curveSegments: 128,
    });
    addMesh(bezelGroup, bezelGeo, M.polishedSteel, 0, 0, 0);
  }

  /* ------------------------------------------------------------------------
     Domed sapphire crystal
     ------------------------------------------------------------------------ */
  const crystalGroup = new THREE.Group();
  crystalGroup.position.set(0, 0, 0.425);
  root.add(crystalGroup);
  {
    const R = 1.82;
    const pts = [];
    for (let i = 0; i <= 28; i++) {
      const r = (R * i) / 28;
      const z = 0.2 * (1 - Math.pow(r / R, 2.05));
      pts.push(new THREE.Vector2(Math.max(r, 0.0001), z));
    }
    const domeGeo = new THREE.LatheGeometry(pts, 128);
    domeGeo.rotateX(Math.PI / 2);
    domeGeo.computeVertexNormals();
    addMesh(crystalGroup, domeGeo, M.glass, 0, 0, 0);
    addMesh(crystalGroup, new THREE.TorusGeometry(R, 0.026, 12, 128), M.glassEdge, 0, 0, 0.004);
    addMesh(crystalGroup, new THREE.TorusGeometry(1.78, 0.008, 8, 128), M.glassEdge, 0, 0, 0.028);

    const addGlint = (radius, tube, arc, rotZ, opacity) => {
      const z = 0.2 * (1 - Math.pow(radius / R, 2.05)) + 0.012;
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 8, 56, arc),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity, depthWrite: false, toneMapped: false })
      );
      mesh.rotation.z = rotZ;
      mesh.position.z = z;
      crystalGroup.add(mesh);
    };
    addGlint(1.32, 0.018, 0.95, 2.05, 0.56);
    addGlint(1.52, 0.01, 0.58, 1.92, 0.34);
    addGlint(1.02, 0.008, 0.4, 3.58, 0.22);
  }

  /* ------------------------------------------------------------------------
     Soft grounding shadow (separate from root so it always faces the camera)
     ------------------------------------------------------------------------ */
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(8.6, 9.0),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.5, toneMapped: false })
  );
  shadow.position.z = -3;
  scene.add(shadow);

  /* ------------------------------------------------------------------------
     Assembly choreography
     ------------------------------------------------------------------------ */
  const PARTS = {
    crystal: {
      group: crystalGroup, base: V3(0, 0, 0.425),
      offset: V3(-1.32, 2.5, 1.02), rot: V3(-0.06, -0.1, -0.07), scale: 0.92,
    },
    bezel: {
      group: bezelGroup, base: V3(0, 0, 0.255),
      offset: V3(-0.6, 1.86, 0.55), rot: V3(0.08, 0.1, 0.07), scale: 0.91,
    },
    hands: {
      group: handsGroup, base: V3(0, 0, 0.345),
      offset: V3(-0.82, 1.0, 0.82), rot: V3(0.06, 0.02, 0.1), scale: 0.96,
    },
    dial: {
      group: dialGroup, base: V3(0, 0, 0.24),
      offset: V3(-1.12, 0.82, 0.5), rot: V3(0.02, 0.08, 0.03), scale: 0.84,
    },
    movement: {
      group: movementGroup, base: V3(0, 0, -0.16),
      offset: V3(0.75, -0.72, 0.3), rot: V3(-0.04, -0.1, -0.03), scale: 0.98,
    },
    case: {
      group: caseGroup, base: V3(0, 0, 0),
      offset: V3(0.5, -2.3, 0), rot: V3(0.03, 0.08, 0.03), scale: 0.93,
    },
    caseback: {
      group: casebackGroup, base: V3(0, 0, -0.44),
      offset: V3(0.02, -3.78, 0.45), rot: V3(-0.05, -0.06, -0.05), scale: 0.68,
    },
    topStrap: {
      group: topStrapGroup, base: V3(0, 2.36, -0.19),
      offset: V3(-1.45, 0.12, -0.05), rot: V3(0, 0, 0.52), scale: 1,
    },
    bottomStrap: {
      group: bottomStrapGroup, base: V3(0, -2.36, -0.19),
      offset: V3(1.45, 0.1, -0.05), rot: V3(0, 0, 0.52), scale: 1,
    },
  };

  function applyExplode(partsE) {
    for (const key of Object.keys(PARTS)) {
      const part = PARTS[key];
      const e = partsE[key] || 0;
      part.group.position.set(
        part.base.x + part.offset.x * e,
        part.base.y + part.offset.y * e,
        part.base.z + part.offset.z * e
      );
      part.group.rotation.set(part.rot.x * e, part.rot.y * e, part.rot.z * e);
      const sc = 1 + (part.scale - 1) * e;
      part.group.scale.setScalar(sc);
    }
  }

  /* Anchor points used by the HTML labels (local coordinates of their parent groups) */
  const anchors = {
    crystal: { object: crystalGroup, local: V3(-1.24, 0.78, 0.24) },
    bezel: { object: bezelGroup, local: V3(1.55, 1.1, 0.12) },
    dial: { object: dialGroup, local: V3(-1.22, 0.9, 0.04) },
    hands: { object: minutePivot, local: V3(0, 1.16, 0.05) },
    calibre: { object: movementGroup, local: V3(-1.24, -0.8, 0.12) },
    balance: { object: movementGroup, local: V3(0.95, 0.66, 0.25) },
    barrel: { object: movementGroup, local: V3(-0.12, 0.06, 0.19) },
    strap: { object: topStrapGroup, local: V3(0.27, 0.98, -0.26) },
  };

  /* ------------------------------------------------------------------------
     Strap colours, motion and view
     ------------------------------------------------------------------------ */
  const STRAP_COLORS = {
    saddle: new THREE.Color(0x8d512c),
    ink: new THREE.Color(0x1b3f53),
    moss: new THREE.Color(0x485f40),
  };
  const targetStrap = STRAP_COLORS.saddle.clone();

  function setStrap(id, immediate = false) {
    const c = STRAP_COLORS[id];
    if (!c) return;
    targetStrap.copy(c);
    if (immediate) M.leather.color.copy(c);
  }

  let lastTime = 0;
  function updateMotion(time, dt, reduced) {
    const t = reduced ? 0 : time;
    // Watch runs from 10:09:36; seconds tick at 8 beats per second.
    const total = t;
    const seconds = (36 + Math.floor(total * 8) / 8) % 60;
    const minutes = 9 + (36 + total) / 60;
    const hours = 10 + minutes / 60;
    hourPivot.rotation.z = -(hours / 12) * TAU;
    minutePivot.rotation.z = -(minutes / 60) * TAU;
    secondPivot.rotation.z = -(seconds / 60) * TAU;

    const beat = t * TAU * 4;
    balanceRing.rotation.z = 0.4 + Math.sin(beat) * 0.62;
    if (hairspring) {
      const s = 1 + Math.sin(beat + 0.8) * 0.026;
      hairspring.scale.set(s, s, 1);
    }
    for (const g of gearMeshes) {
      g.mesh.rotation.z = g.phase + g.speed * t;
    }
    rotorGroup.rotation.z = -0.85 + Math.sin(t * 0.5) * 0.32 + Math.sin(t * 0.17 + 1.3) * 0.12;

    const k = dt > 0 ? 1 - Math.exp(-dt * 7.5) : 1;
    M.leather.color.lerp(targetStrap, k);
    lastTime = time;
  }

  function setView({ x = 0, y = 0, scale = 1, yaw = 0, pitch = 0, parallaxX = 0, parallaxY = 0, zoom = 0, time = 0, reduced = false }) {
    root.position.set(x, y, 0);
    root.scale.setScalar(scale);
    const idle = reduced ? 0 : Math.sin(time * 0.3) * 0.09;
    const ry = THREE.MathUtils.lerp(-0.16, -0.045, zoom) + idle * (1 - zoom * 0.65) + parallaxX * 0.05 + yaw;
    const rx = THREE.MathUtils.lerp(0.055, -0.015, zoom) + parallaxY * 0.035 + pitch;
    root.rotation.set(rx, ry, 0);
    shadow.position.set(x + 0.05 * scale, y - 0.12 * scale - 0.34 * zoom * scale, -3);
    shadow.scale.set(scale * (1 + 0.18 * zoom), scale * (1 + 0.1 * zoom), 1);
  }

  function setSize(w, h, dpr) {
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  }

  function render() {
    renderer.render(scene, camera);
  }

  // Initial placement
  applyExplode({});
  setView({ scale: 1, time: 0, reduced: true });

  return {
    root,
    camera,
    renderer,
    scene,
    visibleHeight,
    anchors,
    parts: PARTS,
    applyExplode,
    setStrap,
    updateMotion,
    setView,
    setSize,
    render,
    get time() {
      return lastTime;
    },
  };
}
