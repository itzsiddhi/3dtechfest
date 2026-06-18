import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Props { color?: number; size?: number; speed?: number; }

export default function FloatingOrb({ color = 0x38bdf8, size = 180, speed = 1 }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 4.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const outer = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.5, 1),
      new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.4 })
    );
    scene.add(outer);

    const mid = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.0, 0),
      new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.25 })
    );
    scene.add(mid);

    const inner = new THREE.Mesh(
      new THREE.SphereGeometry(0.7, 16, 16),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.05 })
    );
    scene.add(inner);

    let frame = 0, animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      frame += 0.012 * speed;
      outer.rotation.y =  frame;
      outer.rotation.x =  frame * 0.5;
      mid.rotation.y   = -frame * 0.7;
      mid.rotation.z   =  frame * 0.3;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [color, size, speed]);

  return <div ref={mountRef} style={{ width: size, height: size }} />;
}
