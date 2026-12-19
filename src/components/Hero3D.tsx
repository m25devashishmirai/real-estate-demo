import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Hero3DProps {
  className?: string;
}

/**
 * Procedural 3D Architectural Villa rendered via Three.js.
 * Automatically falls back to a cinematic high-res photograph if WebGL is unavailable,
 * prefers-reduced-motion is enabled, or on very small low-power viewports.
 */
export const Hero3D: React.FC<Hero3DProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallDevice = window.innerWidth < 640;

    if (prefersReduced || isSmallDevice) {
      setFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b111b, 0.032);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(11.5, 4.6, 13.5);
    camera.lookAt(0, 1.2, 0);

    // Lighting — twilight architectural mood with champagne gold interior glow
    const ambient = new THREE.AmbientLight(0x8ea4c8, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf3d7a4, 2.2);
    keyLight.position.set(10, 14, 9);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 40;
    keyLight.shadow.camera.left = -10;
    keyLight.shadow.camera.right = 10;
    keyLight.shadow.camera.top = 10;
    keyLight.shadow.camera.bottom = -10;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x5278a8, 1.1);
    rimLight.position.set(-12, 6, -10);
    scene.add(rimLight);

    const villaGroup = new THREE.Group();
    scene.add(villaGroup);

    // Materials
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xe6e1d6, roughness: 0.78, metalness: 0.05 });
    const darkConcreteMat = new THREE.MeshStandardMaterial({ color: 0x1b2330, roughness: 0.65, metalness: 0.25 });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xc8a96a, roughness: 0.28, metalness: 0.85 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x9ec0df,
      transparent: true,
      opacity: 0.32,
      roughness: 0.08,
      metalness: 0.1,
      reflectivity: 0.9,
    });
    const warmGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffe4b3,
      emissive: 0xffc670,
      emissiveIntensity: 1.55,
      roughness: 0.3,
    });
    const poolMat = new THREE.MeshStandardMaterial({
      color: 0x123a4f,
      roughness: 0.12,
      metalness: 0.7,
      emissive: 0x0b2533,
      emissiveIntensity: 0.4,
    });

    // Plinth / Ground island
    const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.42, 8.6), darkConcreteMat);
    basePlinth.position.set(0, -0.21, 0);
    basePlinth.receiveShadow = true;
    villaGroup.add(basePlinth);

    const terraceDeck = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.18, 7.6), stoneMat);
    terraceDeck.position.set(0, 0.09, 0.2);
    terraceDeck.receiveShadow = true;
    villaGroup.add(terraceDeck);

    // Infinity Pool
    const pool = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.14, 2.3), poolMat);
    pool.position.set(-1.3, 0.14, 2.45);
    villaGroup.add(pool);

    const poolLight = new THREE.PointLight(0x47b5d8, 1.4, 8);
    poolLight.position.set(-1.3, 0.6, 2.4);
    villaGroup.add(poolLight);

    // Gold Pool Edge trim
    const poolTrim = new THREE.Mesh(new THREE.BoxGeometry(5.72, 0.05, 0.08), bronzeMat);
    poolTrim.position.set(-1.3, 0.21, 3.6);
    villaGroup.add(poolTrim);

    // Lower Pavilion — Solid Back Core & Glowing Glass Living Volume
    const lowerCore = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.1, 2.8), darkConcreteMat);
    lowerCore.position.set(2.3, 1.23, -1.2);
    lowerCore.castShadow = true;
    lowerCore.receiveShadow = true;
    villaGroup.add(lowerCore);

    const lowerInterior = new THREE.Mesh(new THREE.BoxGeometry(5.8, 1.9, 2.9), warmGlowMat);
    lowerInterior.position.set(-1.1, 1.15, -0.8);
    villaGroup.add(lowerInterior);

    const lowerGlassFront = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.08, 0.08), glassMat);
    lowerGlassFront.position.set(-1.1, 1.22, 0.92);
    villaGroup.add(lowerGlassFront);

    // Slender bronze columns
    for (const x of [-4.0, -2.0, 0.0, 1.8]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.12, 0.11), bronzeMat);
      col.position.set(x, 1.24, 0.94);
      villaGroup.add(col);
    }

    // Cantilevered Floor Slab (Middle)
    const midSlab = new THREE.Mesh(new THREE.BoxGeometry(10.1, 0.3, 5.2), stoneMat);
    midSlab.position.set(0.35, 2.42, -0.35);
    midSlab.castShadow = true;
    midSlab.receiveShadow = true;
    villaGroup.add(midSlab);

    // Upper Cantilevered Volume
    const upperInterior = new THREE.Mesh(new THREE.BoxGeometry(5.0, 1.65, 2.9), warmGlowMat);
    upperInterior.position.set(1.0, 3.38, -0.95);
    villaGroup.add(upperInterior);

    const upperShellBack = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.95, 0.42), stoneMat);
    upperShellBack.position.set(1.0, 3.55, -2.45);
    upperShellBack.castShadow = true;
    villaGroup.add(upperShellBack);

    const upperSideWall = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.95, 3.6), stoneMat);
    upperSideWall.position.set(4.1, 3.55, -0.85);
    upperSideWall.castShadow = true;
    villaGroup.add(upperSideWall);

    const upperLeftWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.95, 3.2), darkConcreteMat);
    upperLeftWall.position.set(-2.05, 3.55, -0.95);
    upperLeftWall.castShadow = true;
    villaGroup.add(upperLeftWall);

    const upperGlass = new THREE.Mesh(new THREE.BoxGeometry(5.8, 1.82, 0.08), glassMat);
    upperGlass.position.set(1.0, 3.48, 0.6);
    villaGroup.add(upperGlass);

    // Roof Overhang with Champagne Accent Fascia
    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.28, 4.7), stoneMat);
    roofSlab.position.set(1.1, 4.62, -0.6);
    roofSlab.castShadow = true;
    villaGroup.add(roofSlab);

    const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(8.26, 0.06, 4.76), bronzeMat);
    roofTrim.position.set(1.1, 4.49, -0.6);
    villaGroup.add(roofTrim);

    // Balcony glass balustrade
    const balustrade = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.65, 0.06), glassMat);
    balustrade.position.set(-2.9, 2.88, 2.18);
    villaGroup.add(balustrade);

    // Sculptural courtyard tree
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3b2f26, roughness: 0.9 });
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0x243b2c, roughness: 0.85 });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 1.6, 8), trunkMat);
    trunk.position.set(3.8, 0.95, 2.3);
    villaGroup.add(trunk);
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.75, 16, 12), canopyMat);
    canopy.scale.set(1.2, 0.68, 1.1);
    canopy.position.set(3.8, 1.88, 2.3);
    canopy.castShadow = true;
    villaGroup.add(canopy);

    // Warm Interior Point Lights
    const lowerGlow = new THREE.PointLight(0xffcb80, 3.2, 11);
    lowerGlow.position.set(-1.1, 1.4, -0.4);
    villaGroup.add(lowerGlow);

    const upperGlow = new THREE.PointLight(0xffcb80, 2.6, 10);
    upperGlow.position.set(1.0, 3.5, -0.6);
    villaGroup.add(upperGlow);

    // Floating subtle gold atmosphere particles
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = Math.random() * 10 - 0.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 22;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe2cca0,
      size: 0.06,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Reflective horizon floor plane
    const groundGeo = new THREE.PlaneGeometry(80, 80);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x0b111b, roughness: 0.6, metalness: 0.35 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.42;
    ground.receiveShadow = true;
    scene.add(ground);

    // Shift villa slightly right so left hero copy stays super legible
    villaGroup.position.set(2.2, -0.4, 0);

    // Interaction state
    let mouseX = 0;
    let mouseY = 0;
    let scrollY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle architectural rotation + mouse parallax
      const targetRotY = -0.32 + Math.sin(t * 0.22) * 0.16 + mouseX * 0.22;
      villaGroup.rotation.y += (targetRotY - villaGroup.rotation.y) * 0.035;

      const targetCamY = 4.6 - mouseY * 0.65 + Math.min(scrollY * 0.003, 2.2);
      const targetCamX = 11.5 + mouseX * 0.85;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;
      camera.position.x += (targetCamX - camera.position.x) * 0.04;
      camera.lookAt(0.8, 1.4, 0);

      particles.rotation.y = t * 0.015;
      particles.position.y = Math.sin(t * 0.35) * 0.15;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      particleGeo.dispose();
      particleMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className={`absolute inset-0 overflow-hidden ${className}`}>
        <img
          src="/assets/hero.jpg"
          alt="Luxury architectural residence at twilight"
          className="h-full w-full object-cover object-center scale-105 opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B111B] via-[#0B111B]/75 to-[#0B111B]/30" />
      </div>
    );
  }

  return (
    <div ref={mountRef} className={`absolute inset-0 h-full w-full pointer-events-none ${className}`} aria-hidden="true" />
  );
};
