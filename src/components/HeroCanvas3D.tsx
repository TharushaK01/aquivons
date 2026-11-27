import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroCanvas3DProps {
  isDark: boolean;
}

// Pre-allocated helpers to ensure zero GC inside the render loop
const _targetColorBg = new THREE.Color();
const _targetColorFog = new THREE.Color();
const _targetColorWire = new THREE.Color();
const _targetColorWave = new THREE.Color();
const _dummyObj = new THREE.Object3D();

const LIGHT_BG = 0xf4f3ee;
const DARK_BG = 0x141413;
const TERRACOTTA = 0xc15f3c;
const WARM_STONE = 0xb1ada1;
const CHARCOAL_WAVE = 0x292724;
const ALABASTER_WAVE = 0xe7e4db;

function createLedgerGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'rgba(177, 173, 161, 0.35)';
    ctx.lineWidth = 1;
    for (let y = 24; y < canvas.height; y += 24) {
      ctx.beginPath();
      ctx.moveTo(16, y);
      ctx.lineTo(canvas.width - 16, y);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(193, 95, 60, 0.72)';
    ctx.fillRect(16, 14, 54, 4);
    ctx.fillStyle = 'rgba(177, 173, 161, 0.45)';
    ctx.fillRect(16, 34, 128, 3);
    ctx.fillRect(16, 58, 96, 3);
    ctx.fillRect(16, 82, 144, 3);
    ctx.fillRect(16, 106, 110, 3);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function HeroCanvas3D({ isDark }: HeroCanvas3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 720;

    const scene = new THREE.Scene();
    const initialBg = isDarkRef.current ? DARK_BG : LIGHT_BG;
    scene.background = new THREE.Color(initialBg);
    scene.fog = new THREE.FogExp2(initialBg, 0.042);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 13.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Lighting rig: warm key + cool hemisphere + terracotta rim
    const hemiLight = new THREE.HemisphereLight(0xfff9f2, 0x8f8a7e, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff3e6, 1.35);
    keyLight.position.set(7, 11, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(TERRACOTTA, 0.9);
    rimLight.position.set(-8, 4, -6);
    scene.add(rimLight);

    // 1. Flowing Architectural Mesh Wave (Terrain Surface + Wireframe Lattice)
    const segX = 56;
    const segZ = 34;
    const waveGeo = new THREE.PlaneGeometry(26, 14, segX, segZ);
    waveGeo.rotateX(-Math.PI / 2.25);
    const wavePosAttr = waveGeo.attributes.position as THREE.BufferAttribute;
    const baseWaveCoords = new Float32Array(wavePosAttr.count * 3);
    for (let i = 0; i < wavePosAttr.count; i++) {
      baseWaveCoords[i * 3] = wavePosAttr.getX(i);
      baseWaveCoords[i * 3 + 1] = wavePosAttr.getY(i);
      baseWaveCoords[i * 3 + 2] = wavePosAttr.getZ(i);
    }

    const waveSurfaceMat = new THREE.MeshStandardMaterial({
      color: isDarkRef.current ? CHARCOAL_WAVE : ALABASTER_WAVE,
      roughness: 0.72,
      metalness: 0.12,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
    });
    const waveSurface = new THREE.Mesh(waveGeo, waveSurfaceMat);
    waveSurface.position.set(0, -2.5, -2.5);
    scene.add(waveSurface);

    const waveWireMat = new THREE.MeshBasicMaterial({
      color: isDarkRef.current ? 0x6b655c : WARM_STONE,
      wireframe: true,
      transparent: true,
      opacity: isDarkRef.current ? 0.24 : 0.34,
    });
    const waveWire = new THREE.Mesh(waveGeo, waveWireMat);
    waveWire.position.set(0, -2.47, -2.5);
    scene.add(waveWire);

    // 2. Composite Floating Translucent Geometric Ledger Planes
    const ledgerTexture = createLedgerGridTexture();
    ledgerTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

    const ledgerGroup = new THREE.Group();
    scene.add(ledgerGroup);

    const frameMaterial = new THREE.MeshStandardMaterial({
      color: WARM_STONE,
      roughness: 0.28,
      metalness: 0.75,
    });

    const accentBarMaterial = new THREE.MeshStandardMaterial({
      color: TERRACOTTA,
      roughness: 0.35,
      metalness: 0.25,
    });

    const glassPlaneMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: ledgerTexture,
      roughness: 0.18,
      metalness: 0.05,
      transparent: true,
      opacity: isDarkRef.current ? 0.22 : 0.48,
      clearcoat: 0.9,
      clearcoatRoughness: 0.15,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const frameGeo = new THREE.BoxGeometry(2.65, 1.85, 0.035);
    const frameEdgesGeo = new THREE.EdgesGeometry(frameGeo);
    const frameEdgeMat = new THREE.LineBasicMaterial({
      color: TERRACOTTA,
      transparent: true,
      opacity: 0.52,
    });
    const innerPlateGeo = new THREE.PlaneGeometry(2.5, 1.72);
    const accentTrimGeo = new THREE.BoxGeometry(0.65, 0.045, 0.055);

    interface LedgerPlaneMeta {
      group: THREE.Group;
      basePos: THREE.Vector3;
      baseRot: THREE.Euler;
      phase: number;
      amp: number;
    }

    const ledgerPlanes: LedgerPlaneMeta[] = [];
    const planeConfigs = [
      { pos: [-5.8, 1.9, -1.6], rot: [0.16, 0.34, -0.06], phase: 0.2, amp: 0.22 },
      { pos: [5.9, 1.6, -2.1], rot: [-0.12, -0.38, 0.07], phase: 1.7, amp: 0.26 },
      { pos: [-3.9, -0.4, -4.4], rot: [0.08, 0.22, 0.04], phase: 3.1, amp: 0.18 },
      { pos: [4.3, -0.5, -4.6], rot: [-0.08, -0.24, -0.05], phase: 4.5, amp: 0.2 },
    ];

    planeConfigs.forEach((cfg) => {
      const planeUnit = new THREE.Group();
      const glassMesh = new THREE.Mesh(innerPlateGeo, glassPlaneMaterial);
      const borderLines = new THREE.LineSegments(frameEdgesGeo, frameEdgeMat);
      const topTrim = new THREE.Mesh(accentTrimGeo, accentBarMaterial);
      topTrim.position.set(-0.78, 0.78, 0.025);
      const spineMesh = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.85, 0.06), frameMaterial);
      spineMesh.position.set(-1.32, 0, 0);

      planeUnit.add(glassMesh, borderLines, topTrim, spineMesh);
      planeUnit.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      planeUnit.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
      ledgerGroup.add(planeUnit);

      ledgerPlanes.push({
        group: planeUnit,
        basePos: new THREE.Vector3(cfg.pos[0], cfg.pos[1], cfg.pos[2]),
        baseRot: new THREE.Euler(cfg.rot[0], cfg.rot[1], cfg.rot[2]),
        phase: cfg.phase,
        amp: cfg.amp,
      });
    });

    // 3. Instanced Architectural Particle Nodes in #C15F3C and #B1ADA1
    const nodeCount = 54;
    const nodeGeo = new THREE.OctahedronGeometry(0.055, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.4,
    });
    const nodeInstanced = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    nodeInstanced.frustumCulled = false;

    const nodeMeta: { x: number; y: number; z: number; speed: number; phase: number; scale: number }[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const x = ((i % 9) - 4) * 2.3 + (Math.sin(i * 1.7) * 0.6);
      const y = ((Math.floor(i / 9) % 3) - 1) * 1.8 + Math.cos(i * 2.1) * 0.7;
      const z = -1.5 - (i % 6) * 1.3;
      const scale = 0.7 + (i % 5) * 0.22;
      nodeMeta.push({ x, y, z, speed: 0.5 + (i % 4) * 0.2, phase: i * 0.63, scale });

      _dummyObj.position.set(x, y, z);
      _dummyObj.scale.setScalar(scale);
      _dummyObj.updateMatrix();
      nodeInstanced.setMatrixAt(i, _dummyObj.matrix);
      nodeInstanced.setColorAt(
        i,
        new THREE.Color(i % 3 === 0 ? TERRACOTTA : WARM_STONE)
      );
    }
    nodeInstanced.instanceMatrix.needsUpdate = true;
    if (nodeInstanced.instanceColor) nodeInstanced.instanceColor.needsUpdate = true;
    nodeInstanced.computeBoundingSphere();
    scene.add(nodeInstanced);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Mouse parallax & scroll depth targets
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let targetScrollY = 0;
    let smoothScrollY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      targetScrollY = Math.min(window.scrollY / 900, 1.2);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const updateWaveGeometry = (t: number) => {
      for (let i = 0; i < wavePosAttr.count; i++) {
        const bx = baseWaveCoords[i * 3];
        const by = baseWaveCoords[i * 3 + 1];
        const bz = baseWaveCoords[i * 3 + 2];
        const dy =
          Math.sin(bx * 0.34 + t * 0.65) * 0.48 +
          Math.cos(bz * 0.42 - t * 0.45) * 0.34 +
          Math.sin((bx + bz) * 0.22 + t * 0.35) * 0.22;
        wavePosAttr.setY(i, by + dy);
      }
      wavePosAttr.needsUpdate = true;
      waveGeo.computeVertexNormals();
    };

    const syncThemeColors = (dt: number, immediate = false) => {
      const dark = isDarkRef.current;
      _targetColorBg.setHex(dark ? DARK_BG : LIGHT_BG);
      _targetColorFog.setHex(dark ? DARK_BG : LIGHT_BG);
      _targetColorWave.setHex(dark ? CHARCOAL_WAVE : ALABASTER_WAVE);
      _targetColorWire.setHex(dark ? 0x5c574f : WARM_STONE);

      const factor = immediate ? 1 : Math.min(1, dt * 6);
      (scene.background as THREE.Color).lerp(_targetColorBg, factor);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(_targetColorFog, factor);
      }
      waveSurfaceMat.color.lerp(_targetColorWave, factor);
      waveWireMat.color.lerp(_targetColorWire, factor);
      waveWireMat.opacity = THREE.MathUtils.lerp(
        waveWireMat.opacity,
        dark ? 0.24 : 0.34,
        factor
      );
      glassPlaneMaterial.opacity = THREE.MathUtils.lerp(
        glassPlaneMaterial.opacity,
        dark ? 0.22 : 0.48,
        factor
      );
      hemiLight.intensity = THREE.MathUtils.lerp(
        hemiLight.intensity,
        dark ? 0.65 : 0.98,
        factor
      );
    };

    // Initial wave frame
    updateWaveGeometry(0.4);
    syncThemeColors(1, true);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 720;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      if (prefersReducedMotion) {
        syncThemeColors(1, true);
        renderer.render(scene, camera);
      }
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      smoothMouseX = THREE.MathUtils.damp(smoothMouseX, targetMouseX, 4.5, dt);
      smoothMouseY = THREE.MathUtils.damp(smoothMouseY, targetMouseY, 4.5, dt);
      smoothScrollY = THREE.MathUtils.damp(smoothScrollY, targetScrollY, 5.0, dt);

      camera.position.x = smoothMouseX * 0.75;
      camera.position.y = 2.2 - smoothMouseY * 0.35 - smoothScrollY * 1.2;
      camera.position.z = 13.5 + smoothScrollY * 1.4;
      camera.lookAt(0, -0.35 - smoothScrollY * 0.4, -2.5);

      updateWaveGeometry(elapsed);
      syncThemeColors(dt);

      for (let i = 0; i < ledgerPlanes.length; i++) {
        const item = ledgerPlanes[i];
        item.group.position.y =
          item.basePos.y + Math.sin(elapsed * 0.65 + item.phase) * item.amp;
        item.group.rotation.x =
          item.baseRot.x + Math.cos(elapsed * 0.45 + item.phase) * 0.04;
        item.group.rotation.y =
          item.baseRot.y + Math.sin(elapsed * 0.35 + item.phase) * 0.05;
      }

      for (let i = 0; i < nodeCount; i++) {
        const n = nodeMeta[i];
        _dummyObj.position.set(
          n.x,
          n.y + Math.sin(elapsed * n.speed + n.phase) * 0.25,
          n.z
        );
        _dummyObj.rotation.set(elapsed * 0.4 + n.phase, elapsed * 0.3, 0);
        _dummyObj.scale.setScalar(n.scale);
        _dummyObj.updateMatrix();
        nodeInstanced.setMatrixAt(i, _dummyObj.matrix);
      }
      nodeInstanced.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    // Theme observer for reduced-motion mode
    const themePoll = prefersReducedMotion
      ? window.setInterval(() => {
          syncThemeColors(1, true);
          renderer.render(scene, camera);
        }, 250)
      : 0;

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      if (themePoll) window.clearInterval(themePoll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      waveGeo.dispose();
      waveSurfaceMat.dispose();
      waveWireMat.dispose();
      frameGeo.dispose();
      frameEdgesGeo.dispose();
      frameEdgeMat.dispose();
      innerPlateGeo.dispose();
      accentTrimGeo.dispose();
      frameMaterial.dispose();
      accentBarMaterial.dispose();
      glassPlaneMaterial.dispose();
      ledgerTexture.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
