"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, motion, useTransform } from "framer-motion";

const FRAME_COUNT = 66; // We have 66 frames from frame_00_delay-0.066s.png to frame_65_delay-0.066s.png

export default function Scrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Preload sequence frames
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      const numStr = i.toString().padStart(2, '0');
      img.src = `/sequence/frame_${numStr}_delay-0.066s.png`;
      img.decode().catch(() => {}); // Decode in background thread to map to GPU faster
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
          drawFrame(0, loadedImages);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  const drawFrame = (index: number, imgs: HTMLImageElement[] = images) => {
    if (!canvasRef.current || !imgs[index]) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: false }); // Performance boost
    if (!ctx) return;

    const img = imgs[index];
    const { width, height } = canvas;
    
    // Core object-fit: cover implementation on canvas
    const hRatio = width / img.width;
    const vRatio = height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (width - img.width * ratio) / 2;
    const centerShift_y = (height - img.height * ratio) / 2;

    // Direct draw (since it's cover and alpha=false we don't strictly need a fillRect for the hole, but just drawing is enough)
    ctx.drawImage(
      img,
      0, 0, img.width, img.height,
      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
    );
  };

  const imageProgress = useTransform(
    scrollYProgress,
    [0, 0.16, 0.28, 0.44, 0.56, 0.72, 0.84, 1],
    [0, 0,    0.333, 0.333, 0.666, 0.666, 1, 1],
    { clamp: true }
  );

  useEffect(() => {
    const unsubscribe = imageProgress.on("change", (latest) => {
      if (images.length === FRAME_COUNT) {
        frameIndexRef.current = Math.min(FRAME_COUNT - 1, Math.floor(latest * FRAME_COUNT));
      }
    });
    return () => unsubscribe();
  }, [images, imageProgress]);

  useEffect(() => {
    let animationFrameId: number;
    const renderLoop = () => {
      if (frameIndexRef.current !== lastDrawnFrameRef.current) {
        drawFrame(frameIndexRef.current);
        lastDrawnFrameRef.current = frameIndexRef.current;
      }
      animationFrameId = requestAnimationFrame(renderLoop);
    };
    renderLoop();
    return () => cancelAnimationFrame(animationFrameId);
  }, [images]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const resizeCanvas = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        if (canvasRef.current) {
          const scale = window.innerWidth > 1920 ? 1920 / window.innerWidth : 1;
          canvasRef.current.width = window.innerWidth * scale;
          canvasRef.current.height = window.innerHeight * scale;
          drawFrame(frameIndexRef.current);
        }
      }, 50);
    };
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      clearTimeout(timeoutId);
    };
  }, [images]);

  // Section 1: Hold [0 -> 0.16]. Fade Out [0.16 -> 0.28].
  const opacity1 = useTransform(scrollYProgress, [0, 0.16, 0.28, 1], [1, 1, 0, 0], { clamp: true });
  const y1 = useTransform(scrollYProgress,      [0, 0.16, 0.28, 1], [0, 0, -50, -50], { clamp: true });

  // Section 2: Fade In [0.16 -> 0.28]. Hold [0.28 -> 0.44]. Fade Out [0.44 -> 0.56].
  const opacity2 = useTransform(scrollYProgress, [0, 0.16, 0.28, 0.44, 0.56, 1], [0, 0, 1, 1, 0, 0], { clamp: true });
  const x2 = useTransform(scrollYProgress,      [0, 0.16, 0.28, 0.44, 0.56, 1], [50, 50, 0, 0, -50, -50], { clamp: true });

  // Section 3: Fade In [0.44 -> 0.56]. Hold [0.56 -> 0.72]. Fade Out [0.72 -> 0.84].
  const opacity3 = useTransform(scrollYProgress, [0, 0.44, 0.56, 0.72, 0.84, 1], [0, 0, 1, 1, 0, 0], { clamp: true });
  const x3 = useTransform(scrollYProgress,      [0, 0.44, 0.56, 0.72, 0.84, 1], [-50, -50, 0, 0, 50, 50], { clamp: true });

  // Section 4: Fade In [0.72 -> 0.84]. Hold [0.84 -> 1.0].
  const opacity4 = useTransform(scrollYProgress, [0, 0.72, 0.84, 1], [0, 0, 1, 1], { clamp: true });
  const y4 = useTransform(scrollYProgress,      [0, 0.72, 0.84, 1], [50, 50, 0, 0], { clamp: true });

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ willChange: "transform" }}>
        {/* Hardware-accelerated Canvas render */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-0" />

        <div className="absolute inset-0 bg-black/50 z-10" />

        {/* Text Overlays Layer */}
        <div className="absolute inset-0 z-20 font-sans pointer-events-none">
          
          {/* Section 1 */}
          <motion.div
            style={{ opacity: opacity1, y: y1 }}
            className="absolute inset-0 flex flex-col items-center justify-center w-full px-4"
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6 drop-shadow-2xl text-center">
              Hassan Ali
            </h1>
            <h2 className="text-2xl md:text-4xl font-light text-gray-300 mb-8 max-w-3xl drop-shadow-md text-center">
              Building the Future with Code & AI Solutions
            </h2>
          </motion.div>

          {/* Section 2 */}
          <motion.div
            style={{ opacity: opacity2, x: x2 }}
            className="absolute inset-0 flex flex-col items-start justify-center w-full max-w-7xl mx-auto px-8 md:px-16"
          >
            <h2 className="text-4xl md:text-7xl font-semibold tracking-tight text-white max-w-2xl leading-tight drop-shadow-2xl mb-6">
              I build immersive experiences.
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 font-light drop-shadow-md max-w-xl">
              Specializing in the MERN stack, secure mobile systems, and intelligent Unity gameplay mechanics.
            </p>
          </motion.div>

          {/* Section 3 */}
          <motion.div
            style={{ opacity: opacity3, x: x3 }}
            className="absolute inset-0 flex flex-col items-end justify-center w-full max-w-7xl mx-auto px-8 md:px-16 text-right"
          >
            <h2 className="text-4xl md:text-7xl font-semibold tracking-tight text-white max-w-2xl leading-tight drop-shadow-2xl mb-6">
              Bridging design and engineering.
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 font-light drop-shadow-md max-w-xl">
              Blending technical problem-solving with a passion for seamless user experiences.
            </p>
          </motion.div>

          {/* Section 4 - Current Work */}
          <motion.div
            style={{ opacity: opacity4, y: y4 }}
            className="absolute inset-0 flex flex-col items-center justify-center w-full max-w-7xl mx-auto px-4 text-center pointer-events-auto"
          >
            <div className="mb-4 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-md text-xs text-blue-300 font-semibold uppercase tracking-widest">
              Current Work
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 drop-shadow-2xl">
              Job Application Tracker
            </h2>
            <p className="text-lg md:text-xl text-gray-300 font-light drop-shadow-md max-w-2xl mb-8 leading-relaxed">
              A full-stack web application designed to help users efficiently manage and track their job applications in one place. Built using React, Node.js, Express, and MongoDB.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-left w-full max-w-3xl pointer-events-auto">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-md">
                <span className="text-xl mb-2 block">🔒</span>
                <strong className="text-white">Secure Auth</strong>
                <p className="text-gray-400 mt-1">JWT based secure login.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-md">
                <span className="text-xl mb-2 block">📊</span>
                <strong className="text-white">Interactive Dashboard</strong>
                <p className="text-gray-400 mt-1">Analytics, charts, and application management.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-md">
                <span className="text-xl mb-2 block">📅</span>
                <strong className="text-white">Timeline View</strong>
                <p className="text-gray-400 mt-1">Clear visual tracking of progress.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-md">
                <span className="text-xl mb-2 block">⚡</span>
                <strong className="text-white">Full-Stack Scale</strong>
                <p className="text-gray-400 mt-1">Advanced search, dark mode, planned auto imports.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
