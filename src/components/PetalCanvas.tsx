import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const _dummy = new THREE.Object3D();

interface AmbientPetal {
  x: number;
  y: number;
  z: number;
  vy: number;
  vx: number;
  swayPhase: number;
  swaySpeed: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  spinX: number;
  spinY: number;
  scale: number;
}

interface ThrownFlower {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  spinX: number;
  spinY: number;
  spinZ: number;
  baseScale: number;
  age: number;
  maxAge: number;
}

type FlowerBurstTheme = 'welcome' | 'families' | 'haldi' | 'wedding';

const BURST_PALETTES: Record<FlowerBurstTheme, string[]> = {
  welcome: ['#A62439', '#E69A28', '#FAF2E3', '#C9485B'],
  families: ['#B22C42', '#FAF2E3', '#D9A441', '#6E8E58'],
  haldi: ['#F5A623', '#E8821A', '#FBD24D', '#D94B4B'],
  wedding: ['#9E1E32', '#FAF2E3', '#E2B44F', '#C9384F'],
};

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function shouldDisableHeavyEffects(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return true;
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) {
    return true;
  }
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) {
    return true;
  }
  return false;
}

export default function PetalCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || shouldDisableHeavyEffects()) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 40);
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xfff4e0, 0x4a111b, 1.28);
    scene.add(hemi);
    const keyLight = new THREE.DirectionalLight(0xffe6b3, 1.4);
    keyLight.position.set(4, 7, 6);
    scene.add(keyLight);

    // 1) Gentle Ambient Falling Leaves & Petals
    const petalShape = new THREE.Shape();
    petalShape.moveTo(0, -0.15);
    petalShape.bezierCurveTo(0.14, -0.06, 0.16, 0.12, 0, 0.17);
    petalShape.bezierCurveTo(-0.16, 0.12, -0.14, -0.06, 0, -0.15);

    const petalGeometry = new THREE.ShapeGeometry(petalShape, 6);
    const petalPos = petalGeometry.attributes.position;
    for (let i = 0; i < petalPos.count; i++) {
      const px = petalPos.getX(i);
      const py = petalPos.getY(i);
      petalPos.setZ(i, (px * px + py * py) * 1.4);
    }
    petalGeometry.computeVertexNormals();

    const petalMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.72,
      metalness: 0.04,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.82,
    });

    const ambientCount = 26;
    const ambientMesh = new THREE.InstancedMesh(petalGeometry, petalMaterial, ambientCount);
    ambientMesh.frustumCulled = false;

    const ambientPalette = [
      new THREE.Color('#6F8E59'), // Gentle olive/mango leaf
      new THREE.Color('#9E2438'), // Rose crimson petal
      new THREE.Color('#FAF2E3'), // Mogra jasmine ivory
      new THREE.Color('#E2BA74'), // Marigold gold petal
      new THREE.Color('#7C9A63'), // Soft sage leaf
    ];

    const ambientPetals: AmbientPetal[] = [];
    for (let i = 0; i < ambientCount; i++) {
      ambientPetals.push({
        x: (Math.random() - 0.5) * 11,
        y: (Math.random() - 0.5) * 12,
        z: (Math.random() - 0.5) * 4.5,
        vy: 0.42 + Math.random() * 0.42,
        vx: (Math.random() - 0.5) * 0.16,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.8 + Math.random() * 0.85,
        rotX: Math.random() * Math.PI,
        rotY: Math.random() * Math.PI,
        rotZ: Math.random() * Math.PI,
        spinX: (Math.random() - 0.5) * 0.85,
        spinY: (Math.random() - 0.5) * 1.05,
        scale: 0.6 + Math.random() * 0.6,
      });
      ambientMesh.setColorAt(i, ambientPalette[i % ambientPalette.length]);
    }
    if (ambientMesh.instanceColor) {
      ambientMesh.instanceColor.needsUpdate = true;
    }
    scene.add(ambientMesh);

    // 2) Milestone Flower-Throw Pool (4-petal blossom shape launched in celebratory arcs)
    const blossomShape = new THREE.Shape();
    const lobes = 5;
    const outerR = 0.17;
    const innerR = 0.065;
    for (let step = 0; step <= lobes * 10; step++) {
      const t = (step / (lobes * 10)) * Math.PI * 2;
      const r = innerR + (outerR - innerR) * Math.pow(Math.abs(Math.sin(t * (lobes / 2))), 0.75);
      const bx = Math.cos(t) * r;
      const by = Math.sin(t) * r;
      if (step === 0) blossomShape.moveTo(bx, by);
      else blossomShape.lineTo(bx, by);
    }

    const blossomGeometry = new THREE.ShapeGeometry(blossomShape, 4);
    const bPos = blossomGeometry.attributes.position;
    for (let i = 0; i < bPos.count; i++) {
      const px = bPos.getX(i);
      const py = bPos.getY(i);
      bPos.setZ(i, (px * px + py * py) * 1.8);
    }
    blossomGeometry.computeVertexNormals();

    const blossomMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.65,
      metalness: 0.05,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
    });

    const burstPoolSize = 44;
    const burstMesh = new THREE.InstancedMesh(blossomGeometry, blossomMaterial, burstPoolSize);
    burstMesh.frustumCulled = false;

    const thrownFlowers: ThrownFlower[] = [];
    for (let i = 0; i < burstPoolSize; i++) {
      thrownFlowers.push({
        active: false,
        x: 0,
        y: -20,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        rotX: 0,
        rotY: 0,
        rotZ: 0,
        spinX: 0,
        spinY: 0,
        spinZ: 0,
        baseScale: 1,
        age: 0,
        maxAge: 2.6,
      });
      burstMesh.setColorAt(i, new THREE.Color('#E2B44F'));
      _dummy.position.set(0, -25, 0);
      _dummy.scale.setScalar(0);
      _dummy.updateMatrix();
      burstMesh.setMatrixAt(i, _dummy.matrix);
    }
    if (burstMesh.instanceColor) {
      burstMesh.instanceColor.needsUpdate = true;
    }
    scene.add(burstMesh);

    const triggerFlowerThrow = (theme: FlowerBurstTheme) => {
      const colors = BURST_PALETTES[theme].map((hex) => new THREE.Color(hex));
      const aspect = Math.max(0.55, window.innerWidth / Math.max(1, window.innerHeight));
      const halfSpreadX = Math.min(4.8, 4.4 * aspect);

      let spawned = 0;
      const targetSpawn = 34;

      for (let i = 0; i < burstPoolSize && spawned < targetSpawn; i++) {
        const f = thrownFlowers[i];
        // Launch equally from lower-left and lower-right sides upward toward center
        const fromLeft = spawned % 2 === 0;
        const sideSign = fromLeft ? -1 : 1;

        f.active = true;
        f.x = sideSign * (halfSpreadX * (0.68 + Math.random() * 0.35));
        f.y = -4.2 - Math.random() * 1.4;
        f.z = (Math.random() - 0.5) * 3.2;

        // Parabolic throw inward & upward
        f.vx = -sideSign * (1.8 + Math.random() * 2.8);
        f.vy = 7.4 + Math.random() * 4.2;
        f.vz = (Math.random() - 0.5) * 1.4;

        f.rotX = Math.random() * Math.PI * 2;
        f.rotY = Math.random() * Math.PI * 2;
        f.rotZ = Math.random() * Math.PI * 2;
        f.spinX = (Math.random() - 0.5) * 6.5;
        f.spinY = (Math.random() - 0.5) * 6.5;
        f.spinZ = (Math.random() - 0.5) * 4.5;
        f.baseScale = 0.72 + Math.random() * 0.65;
        f.age = 0;
        f.maxAge = 2.4 + Math.random() * 0.9;

        burstMesh.setColorAt(i, colors[spawned % colors.length]);
        spawned++;
      }

      if (burstMesh.instanceColor) {
        burstMesh.instanceColor.needsUpdate = true;
      }
    };

    // Trigger flower throws ONLY at specific ceremonial checkpoints on scroll (plus opening doors)
    const lastFiredAt: Record<string, number> = {};
    const milestoneSections: Array<{ id: string; theme: FlowerBurstTheme }> = [
      { id: 'families', theme: 'families' },
      { id: 'haldi', theme: 'haldi' },
      { id: 'wedding', theme: 'wedding' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const now = performance.now();
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const match = milestoneSections.find((m) => m.id === entry.target.id);
          if (!match) continue;
          const prev = lastFiredAt[match.id] ?? 0;
          if (now - prev > 4500) {
            lastFiredAt[match.id] = now;
            triggerFlowerThrow(match.theme);
          }
        }
      },
      { threshold: 0.38 },
    );

    milestoneSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleCustomThrow = (ev: Event) => {
      const detail = (ev as CustomEvent<{ theme?: FlowerBurstTheme }>).detail;
      triggerFlowerThrow(detail?.theme ?? 'welcome');
    };
    window.addEventListener('wedding:throw-flowers', handleCustomThrow);

    // Welcome flower throw timed cleanly as the walk-in video dissolves onto the Hero page
    const welcomeTimer = window.setTimeout(() => {
      triggerFlowerThrow('welcome');
    }, 2150);

    // Track scroll velocity so ambient leaves/petals flutter responsively as the guest scrolls
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const currentScroll = window.scrollY;
      const scrollDelta = currentScroll - lastScrollY;
      lastScrollY = currentScroll;
      scrollVelocity = THREE.MathUtils.lerp(
        scrollVelocity,
        THREE.MathUtils.clamp(scrollDelta * 0.035, -1.6, 1.6),
        0.18,
      );

      // Update gentle ambient falling leaves & petals
      for (let i = 0; i < ambientCount; i++) {
        const p = ambientPetals[i];
        p.y -= (p.vy + scrollVelocity * 0.75) * delta;
        p.x +=
          (p.vx +
            Math.sin(elapsed * p.swaySpeed + p.swayPhase) * (0.28 + Math.abs(scrollVelocity) * 0.22)) *
          delta;
        p.rotX += (p.spinX + scrollVelocity * 0.35) * delta;
        p.rotY += (p.spinY + scrollVelocity * 0.25) * delta;

        if (p.y < -6.5) {
          p.y = 6.5;
          p.x = (Math.random() - 0.5) * 11;
        } else if (p.y > 6.5) {
          p.y = -6.5;
          p.x = (Math.random() - 0.5) * 11;
        }

        _dummy.position.set(p.x, p.y, p.z);
        _dummy.rotation.set(p.rotX, p.rotY, p.rotZ);
        _dummy.scale.setScalar(p.scale);
        _dummy.updateMatrix();
        ambientMesh.setMatrixAt(i, _dummy.matrix);
      }
      ambientMesh.instanceMatrix.needsUpdate = true;

      // Update thrown flowers parabolic arcs
      let burstChanged = false;
      for (let i = 0; i < burstPoolSize; i++) {
        const f = thrownFlowers[i];
        if (!f.active) continue;
        burstChanged = true;

        f.age += delta;
        if (f.age >= f.maxAge || f.y < -6.8) {
          f.active = false;
          _dummy.position.set(0, -25, 0);
          _dummy.scale.setScalar(0);
          _dummy.updateMatrix();
          burstMesh.setMatrixAt(i, _dummy.matrix);
          continue;
        }

        // Parabolic gravity + gentle air drag as blossoms float down
        f.vy -= 7.6 * delta;
        f.vx *= Math.pow(0.72, delta);
        f.vz *= Math.pow(0.78, delta);
        if (f.vy < -2.4) {
          // Soft terminal flutter once falling
          f.vy = THREE.MathUtils.lerp(f.vy, -2.1, delta * 3.2);
          f.x += Math.sin(elapsed * 2.5 + i) * 0.35 * delta;
        }

        f.x += f.vx * delta;
        f.y += f.vy * delta;
        f.z += f.vz * delta;

        f.rotX += f.spinX * delta;
        f.rotY += f.spinY * delta;
        f.rotZ += f.spinZ * delta;

        const lifeProgress = f.age / f.maxAge;
        const fadeOut = lifeProgress > 0.72 ? Math.max(0, 1 - (lifeProgress - 0.72) / 0.28) : 1;

        _dummy.position.set(f.x, f.y, f.z);
        _dummy.rotation.set(f.rotX, f.rotY, f.rotZ);
        _dummy.scale.setScalar(f.baseScale * fadeOut);
        _dummy.updateMatrix();
        burstMesh.setMatrixAt(i, _dummy.matrix);
      }
      if (burstChanged) {
        burstMesh.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    const handleResize = () => {
      if (disposed) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      window.clearTimeout(welcomeTimer);
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('wedding:throw-flowers', handleCustomThrow);
      observer.disconnect();
      scene.remove(ambientMesh);
      scene.remove(burstMesh);
      petalGeometry.dispose();
      petalMaterial.dispose();
      blossomGeometry.dispose();
      blossomMaterial.dispose();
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
      className="pointer-events-none fixed inset-0 z-35 overflow-hidden"
    />
  );
}
