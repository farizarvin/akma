/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

/**
 * ParticleCanvas — Procedural animated point-cloud mesh
 * 
 * Architecture:
 *  - High-density grid (140×55 = 7,700 particles on desktop, 70×30 on mobile)
 *  - Center-void radial attenuation for focal text space
 *  - Corner-concentration bias (bottom-left + upper-right)
 *  - Multi-harmonic sine wave topology with saddle curvature
 *  - Volumetric bloom glow pass on wave crests
 *  - Theme-aware rendering (dark: screen blend / light: multiply blend)
 *  - Elastic mouse repulsion with spring-lerp dynamics
 */
export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({
    x: -1000,
    y: -1000,
    targetX: -1000,
    targetY: -1000,
    active: false,
    radius: 220,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    // Responsive density: full density on desktop, reduced on mobile
    const isMobile = width < 768;
    const cols = isMobile ? 70 : 140;
    const rows = isMobile ? 28 : 55;

    // High-DPI support
    const handleResize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Smooth mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Pre-calculate static grid values
    interface ParticleData {
      nx: number;
      nz: number;
      d1: number;
      d2: number;
      edgeFade: number;
      centerVoid: number;
      cornerBias: number;
      isGlowPoint: boolean;
    }

    const particlesList: ParticleData[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const nx = (c / (cols - 1)) - 0.5;  // -0.5 to 0.5
        const nz = (r / (rows - 1)) - 0.5;

        // Diagonal wave drivers
        const d1 = nx * 2.6 - nz * 1.9;
        const d2 = nx * 1.8 + nz * 2.4;

        // Edge fade — particles near edges fade out smoothly
        const fadeX = Math.sin((nx + 0.5) * Math.PI);
        const fadeY = Math.sin((nz + 0.5) * Math.PI);
        const edgeFade = fadeX * fadeY;

        // CENTER VOID: Suppress particles near screen center to create text focus area
        // Using an elliptical gaussian with a tighter vertical radius
        const cx = nx * 2.0;
        const cz = nz * 2.8;
        const centerDist = Math.sqrt(cx * cx + cz * cz);
        const voidRadius = 0.55;
        const voidSoftness = 0.55;
        const centerVoid = smoothstep(voidRadius - voidSoftness, voidRadius + voidSoftness, centerDist);

        // CORNER CONCENTRATION BIAS: boost opacity/size in bottom-left and upper-right
        // Bottom-left: nx < 0 && nz > 0 (remember nz goes from -0.5 top to 0.5 bottom)
        // Upper-right: nx > 0 && nz < 0
        const blCorner = Math.max(0, -nx) * Math.max(0, nz);   // bottom-left quadrant strength
        const trCorner = Math.max(0, nx) * Math.max(0, -nz);   // top-right quadrant strength
        const cornerBias = 1.0 + (blCorner + trCorner) * 3.0;  // boost factor in corners

        // Glow points: sparse subset for volumetric bloom
        const isGlowPoint = c % 8 === 0 && r % 5 === 0;

        particlesList.push({
          nx, nz, d1, d2, edgeFade, centerVoid, cornerBias, isGlowPoint
        });
      }
    }

    let time = 0;

    // Smoothstep utility
    function smoothstep(edge0: number, edge1: number, x: number): number {
      const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    }

    const render = () => {
      if (!ctx || !canvas) return;

      // Glacially slow atmospheric drift
      time += 0.0014;

      // Inertial mouse lerp
      const mouse = mouseRef.current;
      if (mouse.active) {
        if (mouse.x === -1000) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
        } else {
          mouse.x += (mouse.targetX - mouse.x) * 0.045;
          mouse.y += (mouse.targetY - mouse.y) * 0.045;
        }
      }

      // Theme detection
      const isDark = document.documentElement.classList.contains('dark');

      // Clear with very low alpha for long motion trails
      ctx.fillStyle = isDark ? 'rgba(6, 10, 16, 0.14)' : 'rgba(244, 247, 252, 0.18)';
      ctx.fillRect(0, 0, width, height);

      // Camera angles (fixed cinematic tilt)
      const cosRX = Math.cos(0.55);
      const sinRX = Math.sin(0.55);
      const cosRY = Math.cos(-0.48);
      const sinRY = Math.sin(-0.48);
      const cosRZ = Math.cos(0.04);
      const sinRZ = Math.sin(0.04);

      const scaleX = width * 2.2;
      const scaleZ = 1500;

      // Blend mode
      ctx.globalCompositeOperation = isDark ? 'screen' : 'source-over';

      // === BLOOM PASS: Collect high-density glow positions ===
      const glowPoints: { x: number; y: number; r: number; g: number; b: number; alpha: number; size: number }[] = [];

      const particleCount = particlesList.length;
      for (let i = 0; i < particleCount; i++) {
        const p = particlesList[i];
        const { nx, nz, d1, d2, edgeFade, centerVoid, cornerBias, isGlowPoint } = p;

        // Local coordinates
        const x0 = nx * scaleX;
        const z0 = nz * scaleZ;

        // Multi-harmonic wave topology — dramatic amplitude
        let y0 = Math.sin(d1 * 2.8 + time * 1.0) * 170;
        y0 += Math.cos(d2 * 5.5 - time * 0.7) * 55;
        y0 += Math.sin(nx * 5.2 + time * 0.4) * Math.cos(nz * 4.0 - time * 0.5) * 35;
        // Tertiary high-frequency ripple
        y0 += Math.sin(d1 * 8.0 + time * 1.5) * 12;

        // Saddle curvature — valley center, peaks at corners
        const sDist = Math.sqrt(nx * nx * 3.8 + nz * nz * 2.0);
        const sTaper = Math.min(1.0, sDist);
        y0 *= (0.15 + 0.85 * sTaper);

        // Diagonal sweep elevation
        y0 += (nx * -nz) * 340;

        // 3D Rotation pipeline
        const x1 = x0 * cosRY - z0 * sinRY;
        const z1 = x0 * sinRY + z0 * cosRY;
        const y2 = y0 * cosRX - z1 * sinRX;
        const z2 = y0 * sinRX + z1 * cosRX;
        const x3 = x1 * cosRZ - y2 * sinRZ;
        const y3 = x1 * sinRZ + y2 * cosRZ;

        // Perspective projection
        const cameraZ = 1300;
        const fov = 1100;
        const depthScale = fov / (fov + z2 + cameraZ);

        const projX = width / 2 + x3 * depthScale * 0.94;
        const projY = height * 0.50 + y3 * depthScale * 0.80;

        let finalX = projX;
        let finalY = projY;

        // Mouse repulsion
        if (mouse.active) {
          const dx = mouse.x - projX;
          const dy = mouse.y - projY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            const smoothForce = Math.sin(force * (Math.PI / 2));
            const displacement = smoothForce * 20;
            finalX -= (dx / (dist || 1)) * displacement;
            finalY -= (dy / (dist || 1)) * displacement;
          }
        }

        // Offscreen clipping
        if (finalX < -30 || finalX > width + 30 || finalY < -30 || finalY > height + 30) {
          continue;
        }

        // Color interpolation — Cyan → Emerald → Green
        const pctX = finalX / width;
        let rColor: number, gColor: number, bColor: number;

        if (isDark) {
          if (pctX < 0.5) {
            const f = pctX * 2;
            rColor = Math.floor((1 - f) * 0 + f * 16);
            gColor = Math.floor((1 - f) * 229 + f * 200);
            bColor = Math.floor((1 - f) * 255 + f * 140);
          } else {
            const f = (pctX - 0.5) * 2;
            rColor = Math.floor((1 - f) * 16 + f * 45);
            gColor = Math.floor((1 - f) * 200 + f * 190);
            bColor = Math.floor((1 - f) * 140 + f * 95);
          }
        } else {
          // Light: deeper, more saturated tones for visibility on white
          rColor = Math.floor((1 - pctX) * 15 + pctX * 40);
          gColor = Math.floor((1 - pctX) * 140 + pctX * 175);
          bColor = Math.floor((1 - pctX) * 180 + pctX * 110);
        }

        // Alpha composition: edge fade × center void × corner boost × depth
        const baseAlpha = isDark ? 0.06 : 0.18;
        const alphaRange = isDark ? 0.72 : 0.65;
        let alpha = (baseAlpha + alphaRange * edgeFade) * depthScale;
        alpha *= centerVoid;        // suppress in center
        alpha *= cornerBias;        // boost in corners
        alpha = Math.min(alpha, isDark ? 0.85 : 0.75);

        // Particle size with depth and edge awareness
        const baseSize = isMobile ? 0.4 : 0.5;
        let pointSize = (baseSize + depthScale * 1.6) * (0.2 + 0.8 * edgeFade);
        pointSize *= (0.6 + 0.4 * centerVoid);  // smaller near center
        pointSize *= (0.8 + 0.2 * Math.min(cornerBias, 2));  // larger in corners

        // Draw main particle dot
        ctx.beginPath();
        ctx.arc(finalX, finalY, pointSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rColor}, ${gColor}, ${bColor}, ${alpha})`;
        ctx.fill();

        // Collect glow points for bloom pass
        if (isGlowPoint && alpha > 0.1) {
          glowPoints.push({
            x: finalX, y: finalY,
            r: rColor, g: gColor, b: bColor,
            alpha: alpha * 0.35,
            size: pointSize * (isDark ? 6 : 7)
          });
        }
      }

      // === VOLUMETRIC BLOOM PASS ===
      // Draw large, soft glow halos at sparse points for luminous cluster effect
      for (let i = 0; i < glowPoints.length; i++) {
        const gp = glowPoints[i];
        ctx.beginPath();
        ctx.arc(gp.x, gp.y, gp.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${gp.r}, ${gp.g}, ${gp.b}, ${gp.alpha})`;
        ctx.fill();

        // Second, larger, fainter halo for volumetric depth
        if (gp.alpha > 0.06) {
          ctx.beginPath();
          ctx.arc(gp.x, gp.y, gp.size * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${gp.r}, ${gp.g}, ${gp.b}, ${gp.alpha * 0.3})`;
          ctx.fill();
        }
      }

      ctx.globalCompositeOperation = 'source-over';
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      id="kinetic-particle-canvas"
      ref={canvasRef}
      className="fixed inset-0 w-full h-full block pointer-events-none z-0"
    />
  );
}
