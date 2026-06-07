'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * NeuralNetworkBackground
 * Full-screen animated 3D neural network using Three.js.
 * Nodes float in 3D, connected by glowing lines; particles travel
 * along edges; camera reacts to mouse movement for parallax depth.
 *
 * Usage in Hero section:
 *   import NeuralNetworkBackground from '@/src/three/NeuralNetworkBackground';
 *   <div style={{ position: 'relative' }}>
 *     <NeuralNetworkBackground />
 *     <YourHeroContent style={{ position: 'relative', zIndex: 1 }} />
 *   </div>
 */
export default function NeuralNetworkBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ─── Renderer ───────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ─── Scene + Camera ─────────────────────────────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 120;

    // ─── Nodes ──────────────────────────────────────────────────────
    const NODE_COUNT = 120;
    const SPREAD = 160;
    const CONNECTION_DIST = 40;

    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x00f5ff });
    const nodeData = []; // { mesh, vel }

    for (let i = 0; i < NODE_COUNT; i++) {
      const geo = new THREE.SphereGeometry(0.6, 8, 8);
      // Slight color variation between cyan and purple
      const hue = Math.random() > 0.5 ? 0x00f5ff : 0xb400ff;
      const mat = new THREE.MeshBasicMaterial({ color: hue });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * SPREAD,
        (Math.random() - 0.5) * SPREAD,
        (Math.random() - 0.5) * SPREAD
      );
      scene.add(mesh);
      nodeData.push({
        mesh,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.04,
          (Math.random() - 0.5) * 0.04,
          (Math.random() - 0.5) * 0.04
        ),
      });
    }

    // ─── Edges (LineSegments) ────────────────────────────────────────
    const edgeGeo = new THREE.BufferGeometry();
    const maxEdges = NODE_COUNT * NODE_COUNT;
    const positions = new Float32Array(maxEdges * 6);
    const colors = new Float32Array(maxEdges * 6);
    edgeGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    edgeGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
    });
    const lines = new THREE.LineSegments(edgeGeo, edgeMat);
    scene.add(lines);

    // ─── Particles on edges ──────────────────────────────────────────
    const PARTICLE_COUNT = 60;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(PARTICLE_COUNT * 3);
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x00ffcc,
      size: 1.2,
      transparent: true,
      opacity: 0.9,
    });
    const particleMesh = new THREE.Points(particleGeo, particleMat);
    scene.add(particleMesh);

    // Particle state: which edge, progress along edge
    const particleState = Array.from({ length: PARTICLE_COUNT }, () => ({
      a: Math.floor(Math.random() * NODE_COUNT),
      b: Math.floor(Math.random() * NODE_COUNT),
      t: Math.random(),
      speed: Math.random() * 0.008 + 0.003,
    }));

    // ─── Mouse parallax ─────────────────────────────────────────────
    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove);

    // ─── Resize ─────────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // ─── Animation loop ─────────────────────────────────────────────
    let animId;
    const HALF = SPREAD / 2;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Move nodes
      nodeData.forEach(({ mesh, vel }) => {
        mesh.position.add(vel);
        // Bounce off box walls
        ['x', 'y', 'z'].forEach((axis) => {
          if (mesh.position[axis] > HALF || mesh.position[axis] < -HALF) {
            vel[axis] *= -1;
          }
        });
      });

      // Rebuild edges
      let edgeIdx = 0;
      const posArr = edgeGeo.attributes.position.array;
      const colArr = edgeGeo.attributes.color.array;

      for (let i = 0; i < NODE_COUNT; i++) {
        for (let j = i + 1; j < NODE_COUNT; j++) {
          const a = nodeData[i].mesh.position;
          const b = nodeData[j].mesh.position;
          const dist = a.distanceTo(b);
          if (dist < CONNECTION_DIST) {
            const alpha = 1 - dist / CONNECTION_DIST;
            const base = edgeIdx * 6;
            posArr[base + 0] = a.x; posArr[base + 1] = a.y; posArr[base + 2] = a.z;
            posArr[base + 3] = b.x; posArr[base + 4] = b.y; posArr[base + 5] = b.z;
            // Cyan tint
            colArr[base + 0] = 0; colArr[base + 1] = alpha * 0.9; colArr[base + 2] = alpha;
            colArr[base + 3] = 0.4; colArr[base + 4] = 0; colArr[base + 5] = alpha;
            edgeIdx++;
          }
        }
      }
      edgeGeo.setDrawRange(0, edgeIdx * 2);
      edgeGeo.attributes.position.needsUpdate = true;
      edgeGeo.attributes.color.needsUpdate = true;

      // Animate particles along edges
      const pArr = particleGeo.attributes.position.array;
      particleState.forEach((p, i) => {
        p.t += p.speed;
        if (p.t >= 1) {
          p.t = 0;
          p.a = p.b;
          p.b = Math.floor(Math.random() * NODE_COUNT);
        }
        const pa = nodeData[p.a].mesh.position;
        const pb = nodeData[p.b].mesh.position;
        pArr[i * 3 + 0] = pa.x + (pb.x - pa.x) * p.t;
        pArr[i * 3 + 1] = pa.y + (pb.y - pa.y) * p.t;
        pArr[i * 3 + 2] = pa.z + (pb.z - pa.z) * p.t;
      });
      particleGeo.attributes.position.needsUpdate = true;

      // Mouse parallax camera drift
      camera.position.x += (mouse.x * 8 - camera.position.x) * 0.04;
      camera.position.y += (-mouse.y * 8 - camera.position.y) * 0.04;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.6,
      }}
    />
  );
}
