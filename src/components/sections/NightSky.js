"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";

const STAR_DENSITY = 1 / 9000;
const MAX_STARS = 160;
const SHOOTING_STAR_EVERY = [5000, 11000];

function random(min, max) {
  return min + Math.random() * (max - min);
}

function readStarColor() {
  const value = getComputedStyle(document.documentElement).getPropertyValue("--fg").trim();
  return value || "#ececee";
}

export default function NightSky() {
  const canvasRef = useRef(null);
  const colorRef = useRef("#ececee");
  const { themeName } = useTheme();

  useEffect(() => {
    colorRef.current = readStarColor();
  }, [themeName]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let stars = [];
    let shooting = null;
    let nextShootingAt = performance.now() + random(...SHOOTING_STAR_EVERY);
    let frameId = 0;
    let visible = true;

    const seed = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(MAX_STARS, Math.round(width * height * STAR_DENSITY));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() < 0.9 ? random(0.3, 0.9) : random(1, 1.4),
        base: random(0.15, 0.6),
        speed: random(0.4, 1.4),
        phase: Math.random() * Math.PI * 2,
        drift: random(0.004, 0.012),
      }));
    };

    const spawnShootingStar = () => {
      const angle = random(Math.PI * 0.15, Math.PI * 0.25);
      shooting = {
        x: random(width * 0.3, width),
        y: random(0, height * 0.35),
        vx: -Math.cos(angle) * 0.55,
        vy: Math.sin(angle) * 0.55,
        life: 0,
        ttl: 1100,
      };
    };

    const draw = (time, dt) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = colorRef.current;

      for (const star of stars) {
        if (!reducedMotion) {
          star.x -= star.drift * dt * 0.06;
          if (star.x < -2) star.x = width + 2;
        }
        const twinkle = reducedMotion ? 1 : 0.55 + 0.45 * Math.sin(time * 0.001 * star.speed + star.phase);
        ctx.globalAlpha = star.base * twinkle;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (shooting) {
        shooting.life += dt;
        shooting.x += shooting.vx * dt;
        shooting.y += shooting.vy * dt;
        const progress = shooting.life / shooting.ttl;
        const fade = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;
        const tailX = shooting.x - shooting.vx * 140;
        const tailY = shooting.y - shooting.vy * 140;
        const gradient = ctx.createLinearGradient(shooting.x, shooting.y, tailX, tailY);
        gradient.addColorStop(0, colorRef.current);
        gradient.addColorStop(1, "transparent");
        ctx.globalAlpha = Math.max(fade, 0) * 0.8;
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(shooting.x, shooting.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        if (progress >= 1) shooting = null;
      }

      ctx.globalAlpha = 1;
    };

    seed();

    if (reducedMotion) {
      draw(0, 0);
      return undefined;
    }

    let last = performance.now();
    const loop = (time) => {
      frameId = requestAnimationFrame(loop);
      const dt = Math.min(time - last, 50);
      last = time;
      if (!visible || document.hidden) return;
      if (!shooting && time >= nextShootingAt) {
        spawnShootingStar();
        nextShootingAt = time + random(...SHOOTING_STAR_EVERY);
      }
      draw(time, Math.max(dt, 0));
    };
    frameId = requestAnimationFrame(loop);

    const resizeObserver = new ResizeObserver(seed);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    visibilityObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="night-sky" aria-hidden="true" />;
}
