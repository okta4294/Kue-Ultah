"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";

export default function BirthdayCake() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  // Audio Control
  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.volume = 0.5;
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Audio Loop Logic (1:04 to 1:39)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Attempt autoplay
    audio.volume = 0.5;
    audio.play().then(() => {
      setIsPlaying(true);
    }).catch((err) => {
      console.warn("Autoplay blocked by browser:", err);
      setIsPlaying(false);
    });

    const handleTimeUpdate = () => {
      // 1:39 is 99 seconds
      if (audio.currentTime >= 99) {
        audio.currentTime = 64; // 1:04 is 64 seconds
      }
    };

    const handlePlay = () => {
      if (audio.currentTime < 64 || audio.currentTime >= 99) {
        audio.currentTime = 64;
      }
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("play", handlePlay);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("play", handlePlay);
    };
  }, []);

  // Three.js Cake Animation
  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous canvas if any
    containerRef.current.innerHTML = "";

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 7);
    scene.add(directionalLight);

    // Colors from Festive Joy
    const pink = 0xff4d94;
    const lightPink = 0xff85b3;
    const cream = 0xfff5f8;

    const cakeGroup = new THREE.Group();
    scene.add(cakeGroup);

    function createLayer(radius: number, layerHeight: number, finalY: number, color: number) {
      const geometry = new THREE.CylinderGeometry(radius, radius, layerHeight, 64);
      const material = new THREE.MeshPhongMaterial({
        color: color,
        shininess: 100,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.y = 20; // Start high for falling animation
      return { mesh, finalY };
    }

    const layers = [
      createLayer(2.5, 1.5, 0, pink),       // Bottom
      createLayer(2, 1.2, 1.35, lightPink), // Middle
      createLayer(1.5, 1, 2.45, cream),      // Top
    ];

    layers.forEach((l) => cakeGroup.add(l.mesh));

    // Candles
    function createCandle(x: number, z: number, finalY: number) {
      const candleGroup = new THREE.Group();
      const candleGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.6, 16);
      const candleMat = new THREE.MeshPhongMaterial({ color: 0xffffff });
      const candle = new THREE.Mesh(candleGeo, candleMat);

      const flameGeo = new THREE.SphereGeometry(0.12, 16, 16);
      flameGeo.scale(0.6, 1.5, 0.6);
      const flameMat = new THREE.MeshBasicMaterial({ color: 0xffaa00 });
      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.position.y = 0.45;

      candleGroup.add(candle, flame);
      candleGroup.position.set(x, 20, z); // Start high

      return { group: candleGroup, flame, finalY };
    }

    const candles = [
      createCandle(0.6, 0.6, 3.2),
      createCandle(-0.6, -0.6, 3.2),
      createCandle(0.6, -0.6, 3.2),
      createCandle(-0.6, 0.6, 3.2),
      createCandle(0, 0, 3.3),
    ];

    candles.forEach((c) => cakeGroup.add(c.group));

    camera.position.set(0, 5, 10);
    camera.lookAt(0, 1, 0);

    let startTime = Date.now();
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    let animationFrameId: number;

    function animate() {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = (Date.now() - startTime) / 1000;

      layers.forEach((l, i) => {
        const delay = i * 0.4;
        const t = Math.max(0, elapsed - delay);
        if (t > 0) {
          const fallDuration = 1.0;
          const progress = Math.min(1, t / fallDuration);
          
          if (progress < 1) {
            l.mesh.position.y = 20 - (20 - l.finalY) * progress;
          } else {
            const bounceT = t - fallDuration;
            const bounce = Math.exp(-bounceT * 3) * Math.sin(bounceT * 10) * 0.1;
            l.mesh.position.y = l.finalY + bounce;
          }
        }
      });

      candles.forEach((c, i) => {
        const delay = 1.5 + i * 0.15;
        const t = Math.max(0, elapsed - delay);
        if (t > 0) {
          const fallDuration = 0.8;
          const progress = Math.min(1, t / fallDuration);
          if (progress < 1) {
            c.group.position.y = 20 - (20 - c.finalY) * progress;
          } else {
            c.group.position.y = c.finalY + Math.sin(Date.now() * 0.005 + i) * 0.02;
          }
          const s = 1 + Math.sin(Date.now() * 0.01 + i) * 0.2;
          c.flame.scale.set(s * 0.6, s * 1.5, s * 0.6);
        }
      });

      if (elapsed > 3.5) {
        cakeGroup.position.y = Math.sin(Date.now() * 0.002) * 0.15;
        cakeGroup.rotation.y += (mouseX * 0.5 - cakeGroup.rotation.y) * 0.1;
        cakeGroup.rotation.x += (mouseY * 0.2 - cakeGroup.rotation.x) * 0.1;
      }

      renderer.render(scene, camera);
    }

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [animationKey]);

  // Confetti Animation
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles: any[] = [];
    const colors = ["#b90760", "#ff4d94", "#fcd400", "#179bdd", "#ffffff"];

    const createParticles = () => {
      for (let i = 0; i < 150; i++) {
        particles.push({
          x: canvas.width / 2,
          y: canvas.height / 2 + 100,
          r: Math.random() * 8 + 2,
          dx: Math.random() * 10 - 5,
          dy: Math.random() * -15 - 5,
          color: colors[Math.floor(Math.random() * colors.length)],
          tilt: Math.floor(Math.random() * 10) - 10,
          tiltAngleInc: Math.random() * 0.07 + 0.05,
          tiltAngle: 0,
        });
      }
    };

    let animationFrameId: number;

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        ctx.beginPath();
        ctx.lineWidth = p.r;
        ctx.strokeStyle = p.color;
        ctx.moveTo(p.x + p.tilt + p.r, p.y);
        ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r);
        ctx.stroke();
      }
      updateParticles();
    };

    const updateParticles = () => {
      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        p.tiltAngle += p.tiltAngleInc;
        p.y += (Math.cos(p.tiltAngle) + 1 + p.r / 2) / 2;
        p.x += Math.sin(p.tiltAngle) * 2;
        p.dy += 0.05; // gravity
        p.y += p.dy;
        p.x += p.dx;
      }

      particles = particles.filter(
        (p) => p.y < canvas.height && p.x > 0 && p.x < canvas.width
      );

      if (particles.length > 0) {
        animationFrameId = requestAnimationFrame(drawParticles);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    // Trigger on initial load and replay
    createParticles();
    drawParticles();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [animationKey]);

  return (
    <div className="bg-surface text-on-surface font-body-md min-h-screen flex flex-col overflow-x-hidden relative">
      <style dangerouslySetInnerHTML={{ __html: `
        .floating-element { animation: float 6s ease-in-out infinite; }
        .floating-element-delayed { animation: float 8s ease-in-out infinite 2s; }
        .floating-element-fast { animation: float 4s ease-in-out infinite 1s; }
        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
            100% { transform: translateY(0px) rotate(0deg); }
        }
        .pulse-soft {
            animation: pulse-soft 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse-soft {
            0%, 100% { transform: scale(1); box-shadow: 0 10px 30px rgba(255, 77, 148, 0.15); }
            50% { transform: scale(1.02); box-shadow: 0 15px 40px rgba(255, 77, 148, 0.25); }
        }
        .btn-celebrate {
            background: linear-gradient(135deg, var(--color-primary-container), #ff85b3);
            box-shadow: 0 10px 25px rgba(255, 77, 148, 0.3), inset 0 2px 5px rgba(255, 255, 255, 0.5);
            transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        .btn-celebrate:hover {
            transform: translateY(-2px) scale(1.02);
            box-shadow: 0 15px 35px rgba(255, 77, 148, 0.4), inset 0 2px 5px rgba(255, 255, 255, 0.6);
        }
        .btn-celebrate:active {
            transform: translateY(2px) scale(0.98);
            box-shadow: 0 5px 15px rgba(255, 77, 148, 0.2), inset 0 2px 5px rgba(255, 255, 255, 0.3);
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.5);
        }
      `}} />

      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999]" />

      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[10%] left-[5%] w-32 h-32 rounded-full bg-secondary-container/20 blur-2xl floating-element"></div>
        <div className="absolute top-[40%] right-[10%] w-48 h-48 rounded-full bg-tertiary-container/20 blur-3xl floating-element-delayed"></div>
        <div className="absolute bottom-[20%] left-[15%] w-40 h-40 rounded-full bg-primary-container/20 blur-2xl floating-element-fast"></div>
        
        <svg className="absolute top-[15%] right-[20%] w-12 h-12 text-secondary-container floating-element opacity-70" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"></path>
        </svg>
        <svg className="absolute top-[60%] left-[10%] w-8 h-8 text-tertiary-container floating-element-delayed opacity-60" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"></path>
        </svg>
        <svg className="absolute bottom-[30%] right-[15%] w-16 h-16 text-primary-container floating-element-fast opacity-50" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C8.69 2 6 4.69 6 8C6 11.31 12 22 12 22C12 22 18 11.31 18 8C18 4.69 15.31 2 12 2ZM12 9.5C11.17 9.5 10.5 8.83 10.5 8C10.5 7.17 11.17 6.5 12 6.5C12.83 6.5 13.5 7.17 13.5 8C13.5 8.83 12.83 9.5 12 9.5Z"></path>
        </svg>
      </div>

      <button
        onClick={toggleMusic}
        className={`fixed bottom-8 right-8 w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-primary z-50 transition-colors group ${
          isPlaying ? "bg-primary-container" : "bg-surface-container"
        }`}
      >
        <span className="material-symbols-outlined transition-transform group-hover:scale-110">
          {isPlaying ? "volume_up" : "volume_off"}
        </span>
      </button>

      <audio ref={audioRef}>
        <source src="/namida-surprise.mp3" type="audio/mpeg" />
      </audio>

      <main className="flex-grow flex flex-col items-center justify-center px-4 md:px-8 py-8 pb-24 z-10 relative min-h-screen">
        <div className="max-w-4xl w-full flex flex-col items-center gap-8 text-center">
          
          <div className="space-y-2 animate-[float_6s_ease-in-out_infinite]">
            <span className="inline-block bg-secondary-container text-on-secondary-container font-label-sm text-xs px-2 py-1 rounded-full mb-2">Momen Spesial</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl text-primary tracking-tight font-black drop-shadow-sm font-bold">
              Selamat Ulang Tahun!
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-xl mx-auto font-medium mt-4">
              Ciee tambah tua hiya hiya hiya
            </p>
          </div>

          <div className="glass-card w-full max-w-2xl rounded-[3rem] p-4 md:p-6 shadow-[0_20px_50px_rgba(255,77,148,0.15)] relative overflow-hidden pulse-soft">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed/30 to-secondary-fixed/20 z-0"></div>
            <div className="relative z-10 w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden bg-surface-container-lowest shadow-inner flex items-center justify-center">
              <div ref={containerRef} className="w-full h-full border-0 absolute inset-0 pointer-events-auto"></div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-4 w-full">
            <button 
              className="btn-celebrate text-xl text-on-primary px-8 py-4 rounded-full flex items-center gap-2 group font-bold"
              onClick={() => setAnimationKey(k => k + 1)}
            >
              <span>Ulangi Animasi</span>
              <span className="material-symbols-outlined group-hover:-rotate-180 transition-transform duration-500">replay</span>
            </button>
            <Link href="/">
              <button className="bg-surface-container-high text-on-surface hover:bg-surface-container-highest text-xl px-8 py-4 rounded-full flex items-center gap-2 group transition-all font-bold shadow-sm">
                <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform duration-300">arrow_back</span>
                <span>Kembali</span>
              </button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}