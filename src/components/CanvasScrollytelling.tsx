"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

export const CanvasScrollytelling = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  // We have 60 frames: 00 to 59
  const frameCount = 60;

  // Calculate the current frame from 0 to 59 based on scroll progress
  const currentFrameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      // Format: frame_00_delay-0.066s.png
      const frameNum = i.toString().padStart(2, "0");
      img.src = `/sequence/frame_${frameNum}_delay-0.066s.png`;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setImages(loadedImages);
          // Draw initial frame if canvas is ready
          const canvas = canvasRef.current;
          if (canvas) {
           const ctx = canvas.getContext("2d");
           if (ctx) {
             renderFrame(ctx, canvas, loadedImages[0]);
           }
          }
        }
      };
      loadedImages.push(img);
    }
  }, []);

  const renderFrame = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, img: HTMLImageElement) => {
    if (!ctx || !img || !canvas) return;

    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio); // Use max to cover the canvas (object-fit: cover)
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw the image filling the screen
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  };

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        // Pixel ratio for sharper rendering on retina
        const dpr = window.devicePixelRatio || 1;
        canvasRef.current.width = window.innerWidth * dpr;
        canvasRef.current.height = window.innerHeight * dpr;
        
        const ctx = canvasRef.current.getContext("2d");
        if (ctx) {
          ctx.scale(dpr, dpr);
        }

        // Redraw current frame
        if (images.length > 0) {
          const frame = Math.round(currentFrameIndex.get());
          if (ctx) {
            renderFrame(ctx, canvasRef.current, images[frame]);
          }
        }
      }
    };

    handleResize(); // Initialize size
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, currentFrameIndex]);

  useMotionValueEvent(currentFrameIndex, "change", (latest) => {
    const frame = Math.round(latest);
    if (images.length > 0 && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        // When scaling by dpr, we must clear rect considering the dpr manually
        // But renderFrame calculates shifts based on canvas.width/height which are already native resolutions
        // So we will just draw using standard coordinates in renderFrame because we use raw width/height for calculations
      }
      
      // Let's re-define renderFrame inside here or just call it without touching scale if we handle width/height strictly.
      // Wait, since we are doing object-fit cover based on canvas.width / height, we can ignore the ctx.scale if we just draw natively into the buffer.
      // We will adjust renderFrame to just take standard unscaled logic:
      if (ctx) {
        // Reset transform to identity before clear
        ctx.resetTransform();
        renderFrame(ctx, canvasRef.current, images[frame]);
      }
    }
  });

  return (
    <div className="fixed top-0 left-0 w-full h-screen z-0 overflow-hidden pointer-events-none">
      <canvas ref={canvasRef} className="block w-full h-full object-cover" />
      {/* Overlay to darken background sequence to make text readable */}
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black z-10" />
    </div>
  );
};
