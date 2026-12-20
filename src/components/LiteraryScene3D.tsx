"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const GLYPHS = ["अ", "क", "श्र", "सा", "हि", "त्य", "का", "व्य", "ॐ", "ज्ञ", "न", "म", "स्त्री", "शब्द"];

function createGlyphTexture(glyph: string, color: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `600 ${glyph.length > 2 ? 78 : 118}px "Noto Serif Devanagari", "Kohinoor Devanagari", "Nirmala UI", serif`;
    ctx.fillStyle = color;
    ctx.fillText(glyph, size / 2, size / 2 + 8);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCurvedPageGeometry(
  width: number,
  height: number,
  segmentsX: number,
  curveAmount: number
): THREE.BufferGeometry {
  const geom = new THREE.PlaneGeometry(width, height, segmentsX, 6);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + width / 2; // shift origin to spine at x=0
    const t = x / width;
    const z = Math.sin(t * Math.PI) * curveAmount;
    pos.setX(i, x);
    pos.setZ(i, z);
  }
  geom.computeVertexNormals();
  return geom;
}

export default function LiteraryScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return; // gracefully fall back to subtle CSS background if WebGL unavailable
    }

    const width = container.clientWidth;
    const height = container.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.35, isMobile ? 8.2 : 6.8);

    // Warm museum lighting
    const ambient = new THREE.AmbientLight(0xfff5e6, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffdfb0, 1.65);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8e243a, 0.9);
    rimLight.position.set(-6, 3, -3);
    scene.add(rimLight);

    const warmPoint = new THREE.PointLight(0xd8ae58, 1.4, 18);
    warmPoint.position.set(2.5, 1.2, 3.5);
    scene.add(warmPoint);

    // Master literary sculpture group (balanced clearly between typography & portrait on desktop)
    const sculpture = new THREE.Group();
    sculpture.position.set(isMobile ? 0 : 0.45, isMobile ? -0.35 : -0.05, -0.9);
    sculpture.scale.setScalar(isMobile ? 0.78 : 0.86);
    sculpture.rotation.set(0.32, -0.35, 0.08);
    scene.add(sculpture);

    // 1. Open Manuscript Book (deep maroon leather cover + ivory curved leaves + gold spine)
    const bookGroup = new THREE.Group();
    sculpture.add(bookGroup);

    const coverMat = new THREE.MeshStandardMaterial({
      color: 0x6b1d2f,
      roughness: 0.45,
      metalness: 0.12,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc4963e,
      roughness: 0.28,
      metalness: 0.82,
    });
    const pageMat = new THREE.MeshStandardMaterial({
      color: 0xfbf4e8,
      roughness: 0.82,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });

    // Spine
    const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 2.32, 24), goldMat);
    spine.rotation.z = 0;
    spine.position.set(0, 0, -0.05);
    bookGroup.add(spine);

    // Left & Right Leather Covers
    const coverGeo = new THREE.BoxGeometry(1.62, 2.28, 0.06);
    const leftCover = new THREE.Mesh(coverGeo, coverMat);
    leftCover.position.set(-0.84, 0, -0.1);
    leftCover.rotation.y = 0.28;
    bookGroup.add(leftCover);

    const rightCover = new THREE.Mesh(coverGeo, coverMat);
    rightCover.position.set(0.84, 0, -0.1);
    rightCover.rotation.y = -0.28;
    bookGroup.add(rightCover);

    // Subtle brass corner trim bands on covers
    const trimGeo = new THREE.BoxGeometry(1.64, 0.05, 0.075);
    [-1.08, 1.08].forEach((yPos) => {
      const lTrim = new THREE.Mesh(trimGeo, goldMat);
      lTrim.position.set(-0.84, yPos, -0.1);
      lTrim.rotation.y = 0.28;
      bookGroup.add(lTrim);

      const rTrim = new THREE.Mesh(trimGeo, goldMat);
      rTrim.position.set(0.84, yPos, -0.1);
      rTrim.rotation.y = -0.28;
      bookGroup.add(rTrim);
    });

    // Stacked static ivory pages on both sides
    const leftStackGeo = createCurvedPageGeometry(1.48, 2.1, 14, 0.18);
    const rightStackGeo = createCurvedPageGeometry(1.48, 2.1, 14, 0.18);
    for (let i = 0; i < 4; i++) {
      const lp = new THREE.Mesh(leftStackGeo, pageMat);
      lp.rotation.y = Math.PI - (0.28 + i * 0.05);
      lp.position.set(0, 0, i * 0.015);
      bookGroup.add(lp);

      const rp = new THREE.Mesh(rightStackGeo, pageMat);
      rp.rotation.y = -0.28 - i * 0.05;
      rp.position.set(0, 0, i * 0.015);
      bookGroup.add(rp);
    }

    // Animated turning pages
    const turningPages: { mesh: THREE.Mesh; offset: number; speed: number }[] = [];
    const turnGeo = createCurvedPageGeometry(1.46, 2.08, 18, 0.24);
    const turnMat = new THREE.MeshStandardMaterial({
      color: 0xfffaf0,
      roughness: 0.72,
      metalness: 0.02,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide,
    });
    for (let i = 0; i < 3; i++) {
      const page = new THREE.Mesh(turnGeo, turnMat);
      page.position.set(0, 0, 0.08 + i * 0.01);
      bookGroup.add(page);
      turningPages.push({ mesh: page, offset: i * 0.9, speed: 0.42 });
    }

    // 2. Concentric Antique Brass Orbital Rings (literary astrolabe)
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.016, 16, 120),
      new THREE.MeshStandardMaterial({
        color: 0xc4963e,
        roughness: 0.25,
        metalness: 0.88,
        transparent: true,
        opacity: 0.52,
      })
    );
    outerRing.rotation.set(1.18, 0.22, 0);
    sculpture.add(outerRing);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.98, 0.012, 16, 100),
      new THREE.MeshStandardMaterial({
        color: 0x6b1d2f,
        roughness: 0.35,
        metalness: 0.45,
        transparent: true,
        opacity: 0.32,
      })
    );
    innerRing.rotation.set(0.65, -0.55, 0.3);
    sculpture.add(innerRing);

    // 3. Floating Devanagari Calligraphy Sprites
    const spriteGroup = new THREE.Group();
    scene.add(spriteGroup);

    const glyphCount = isMobile ? 10 : 16;
    const glyphTextures: THREE.CanvasTexture[] = [];
    const sprites: {
      sprite: THREE.Sprite;
      baseX: number;
      baseY: number;
      baseZ: number;
      speed: number;
      phase: number;
    }[] = [];

    for (let i = 0; i < glyphCount; i++) {
      const glyph = GLYPHS[i % GLYPHS.length];
      const isMaroon = i % 3 !== 0;
      const tex = createGlyphTexture(glyph, isMaroon ? "#6B1D2F" : "#B5852E");
      glyphTextures.push(tex);
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: isMaroon ? 0.14 : 0.22,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      const angle = (i / glyphCount) * Math.PI * 2;
      const radiusX = isMobile ? 2.6 + (i % 3) * 0.7 : 4.2 + (i % 4) * 1.1;
      const baseX = Math.cos(angle) * radiusX;
      const baseY = Math.sin(angle) * (isMobile ? 2.8 : 2.5);
      const baseZ = -2.2 + ((i * 7) % 10) * 0.34;
      const scale = (isMobile ? 0.55 : 0.72) + ((i * 3) % 4) * 0.16;
      sprite.position.set(baseX, baseY, baseZ);
      sprite.scale.set(scale, scale, 1);
      spriteGroup.add(sprite);
      sprites.push({
        sprite,
        baseX,
        baseY,
        baseZ,
        speed: 0.28 + (i % 5) * 0.08,
        phase: i * 0.85,
      });
    }

    // 4. Warm golden dust motes
    const dustCount = isMobile ? 65 : 130;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 13;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xc4963e,
      size: isMobile ? 0.045 : 0.055,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // Interaction state
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollY = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = Math.min(window.scrollY / 900, 1.2);
    };
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    // Render loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = prefersReducedMotion ? 0 : clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Subtle living motion of manuscript
      sculpture.rotation.y = -0.35 + pointer.x * 0.24 + Math.sin(t * 0.28) * 0.08 + scrollY * 0.35;
      sculpture.rotation.x = 0.32 + pointer.y * 0.14 - scrollY * 0.18;
      sculpture.position.y = (isMobile ? -0.35 : -0.05) + Math.sin(t * 0.65) * 0.12 - scrollY * 0.55;

      // Smoothly flip manuscript leaves back and forth like a gentle breeze
      turningPages.forEach(({ mesh, offset, speed }) => {
        const wave = (Math.sin(t * speed + offset) + 1) * 0.5;
        mesh.rotation.y = -(0.35 + wave * (Math.PI - 0.7));
      });

      outerRing.rotation.z = t * 0.09;
      innerRing.rotation.z = -t * 0.12;
      innerRing.rotation.y = -0.55 + Math.sin(t * 0.25) * 0.16;

      // Drift Devanagari glyphs softly in depth
      sprites.forEach((s) => {
        s.sprite.position.y = s.baseY + Math.sin(t * s.speed + s.phase) * 0.28;
        s.sprite.position.x = s.baseX + Math.cos(t * s.speed * 0.7 + s.phase) * 0.12;
      });
      spriteGroup.rotation.y = pointer.x * 0.08;
      spriteGroup.rotation.x = pointer.y * 0.05;

      dust.rotation.y = t * 0.02 + pointer.x * 0.06;
      dust.position.y = Math.sin(t * 0.2) * 0.18;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      glyphTextures.forEach((tx) => tx.dispose());
      dustGeo.dispose();
      dustMat.dispose();
      coverGeo.dispose();
      trimGeo.dispose();
      leftStackGeo.dispose();
      rightStackGeo.dispose();
      turnGeo.dispose();
      coverMat.dispose();
      goldMat.dispose();
      pageMat.dispose();
      turnMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-90"
    />
  );
}
