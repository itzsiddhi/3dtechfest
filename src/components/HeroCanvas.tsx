import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth;
    const H = mount.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03050f, 0.018);

    const camera = new THREE.PerspectiveCamera(70, W / H, 0.1, 400);
    camera.position.set(0, 2, 18);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Colour palette ──────────────────────────────────────────
    const blue1  = new THREE.Color(0x2563eb); // electric blue
    const blue2  = new THREE.Color(0x38bdf8); // sky
    const indigo = new THREE.Color(0x818cf8); // indigo
    const white  = new THREE.Color(0xffffff);

    // ── Galaxy particles ────────────────────────────────────────
    const COUNT = 7000;
    const pos   = new Float32Array(COUNT * 3);
    const col   = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      const r     = Math.random() * 55 + 2;
      const spin  = r * 2.2;
      const arm   = ((i % 3) / 3) * Math.PI * 2;
      const rx    = (Math.random() - 0.5) * Math.pow(Math.random(), 3) * 8;
      const ry    = (Math.random() - 0.5) * Math.pow(Math.random(), 3) * 2;
      const rz    = (Math.random() - 0.5) * Math.pow(Math.random(), 3) * 8;

      pos[i * 3]     = Math.cos(arm + spin) * r + rx;
      pos[i * 3 + 1] = ry - 3;
      pos[i * 3 + 2] = Math.sin(arm + spin) * r + rz;

      const t = r / 55;
      const c = t < 0.33
        ? blue1.clone().lerp(blue2, t * 3)
        : t < 0.66
          ? blue2.clone().lerp(white, (t - 0.33) * 3)
          : white.clone().lerp(indigo, (t - 0.66) * 3);

      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }

    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    gGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));

    const galaxy = new THREE.Points(gGeo, new THREE.PointsMaterial({
      size: 0.065, vertexColors: true, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    scene.add(galaxy);

    // ── Foreground dust ─────────────────────────────────────────
    const FG = 500;
    const fp  = new Float32Array(FG * 3);
    const fc  = new Float32Array(FG * 3);
    for (let i = 0; i < FG; i++) {
      fp[i * 3]     = (Math.random() - 0.5) * 28;
      fp[i * 3 + 1] = (Math.random() - 0.5) * 18;
      fp[i * 3 + 2] = (Math.random() - 0.5) * 16 + 4;
      const c = Math.random() < 0.6 ? blue2 : indigo;
      fc[i * 3] = c.r; fc[i * 3 + 1] = c.g; fc[i * 3 + 2] = c.b;
    }
    const fgGeo = new THREE.BufferGeometry();
    fgGeo.setAttribute('position', new THREE.BufferAttribute(fp, 3));
    fgGeo.setAttribute('color', new THREE.BufferAttribute(fc, 3));
    const fg = new THREE.Points(fgGeo, new THREE.PointsMaterial({
      size: 0.05, vertexColors: true, transparent: true, opacity: 0.55,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    scene.add(fg);

    // ── Torus knot centrepiece ──────────────────────────────────
    const knotWire = new THREE.Mesh(
      new THREE.TorusKnotGeometry(2.2, 0.055, 200, 12, 3, 5),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.2 })
    );
    scene.add(knotWire);

    const knotInner = new THREE.Mesh(
      new THREE.TorusKnotGeometry(2.0, 0.025, 160, 8, 3, 5),
      new THREE.MeshBasicMaterial({ color: 0x2563eb, transparent: true, opacity: 0.06 })
    );
    scene.add(knotInner);

    // ── Wireframe shapes ────────────────────────────────────────
    const shapeConfigs = [
      { geo: new THREE.IcosahedronGeometry(1.2, 0), pos: [-8, 3, -8],   color: 0x38bdf8, opacity: 0.15 },
      { geo: new THREE.OctahedronGeometry(1.1, 0),  pos: [9, -2, -10],  color: 0x818cf8, opacity: 0.15 },
      { geo: new THREE.TetrahedronGeometry(1.3, 0), pos: [-11, -4, -5], color: 0x2563eb, opacity: 0.18 },
      { geo: new THREE.IcosahedronGeometry(1.6, 1), pos: [7, 5, -12],   color: 0x38bdf8, opacity: 0.1  },
      { geo: new THREE.OctahedronGeometry(0.9, 0),  pos: [-4, 7, -14],  color: 0x818cf8, opacity: 0.13 },
      { geo: new THREE.BoxGeometry(1.8, 1.8, 1.8),  pos: [12, 6, -16],  color: 0x2563eb, opacity: 0.12 },
    ];

    type ShapeObj = { mesh: THREE.Mesh; ry: number; rx: number; phase: number };
    const shapes: ShapeObj[] = shapeConfigs.map(({ geo, pos: p, color, opacity }) => {
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity }));
      mesh.position.set(p[0], p[1], p[2]);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      scene.add(mesh);
      return { mesh, ry: 0.003 + Math.random() * 0.004, rx: 0.002 + Math.random() * 0.003, phase: Math.random() * Math.PI * 2 };
    });

    // ── Rings ───────────────────────────────────────────────────
    const rings: THREE.Mesh[] = [0x2563eb, 0x38bdf8, 0x818cf8].map((color, i) => {
      const r = new THREE.Mesh(
        new THREE.TorusGeometry(4 + i * 2, 0.012, 2, 128),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.1 - i * 0.025 })
      );
      r.rotation.x = Math.PI / 2 + i * 0.25;
      scene.add(r);
      return r;
    });

    // ── Grid floor ──────────────────────────────────────────────
    const grid = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 100, 40, 40),
      new THREE.MeshBasicMaterial({ color: 0x2563eb, wireframe: true, transparent: true, opacity: 0.035 })
    );
    grid.rotation.x = -Math.PI / 2;
    grid.position.y = -10;
    scene.add(grid);

    // ── Mouse & scroll ──────────────────────────────────────────
    let mx = 0, my = 0, tx = 0, ty = 0;
    const onMouse = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    let scrollY = 0;
    const onScroll = () => { scrollY = window.scrollY; };
    window.addEventListener('mousemove', onMouse);
    window.addEventListener('scroll', onScroll);

    let frame = 0, animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      frame += 0.004;

      mx += (tx - mx) * 0.04;
      my += (ty - my) * 0.04;

      camera.position.x = mx * 2.5;
      camera.position.y = 2 - my * 1.2 - scrollY * 0.003;
      camera.position.z = 18 + scrollY * 0.008;
      camera.lookAt(0, 0, 0);

      galaxy.rotation.y  =  frame * 0.05;
      fg.rotation.y      = -frame * 0.04;
      fg.rotation.x      =  frame * 0.02;

      knotWire.rotation.x  =  frame * 0.38;
      knotWire.rotation.y  =  frame * 0.28;
      knotInner.rotation.x = -frame * 0.32;
      knotInner.rotation.y = -frame * 0.24;

      rings.forEach((r, i) => {
        r.rotation.y = frame * (0.18 + i * 0.08);
        r.rotation.z = frame * (0.09 - i * 0.04);
      });

      shapes.forEach(({ mesh, rx, ry, phase }) => {
        mesh.rotation.x += rx;
        mesh.rotation.y += ry;
        mesh.position.y += Math.sin(frame * 1.4 + phase) * 0.005;
      });

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" />;
}
