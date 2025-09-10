"use client";

import React, { useEffect, useRef } from "react";
import { useState } from "react";
import { Fan } from "lucide-react";
import { cn } from "../lib/utils";
import Image from "next/image";

import {motion} from "motion/react";

const TypingText = () => {
  const fullText =
   `I'm a passionate [Your Profession - e.g., Frontend Developer / UI
          Designer / Content Creator] with a knack for crafting clean,
          functional, and user-friendly digital experiences. I specialize in
          solving problems through design and code, blending creativity with
          technical expertise. Explore my work and let's build something
          remarkable together.`;

  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const typingSpeed = isDeleting ? 30 : 60; // typing vs backspacing speed

    const handleTyping = () => {
      if (!isDeleting && index < fullText.length) {
        setDisplayText(fullText.slice(0, index + 1));
        setIndex(index + 1);
      } else if (!isDeleting && index === fullText.length) {
        setTimeout(() => setIsDeleting(true), 1500); // pause before backspace
      } else if (isDeleting && index > 0) {
        setDisplayText(fullText.slice(0, index - 1));
        setIndex(index - 1);
      } else if (isDeleting && index === 0) {
        setIsDeleting(false); // restart typing
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [index, isDeleting]);

  return (
    <motion.p
      className="text-xl text-muted-foreground max-w-2xl overflow-hidden h-20 border border-b-blue-500 "
      style={{ minHeight: "4.5rem" }} // fixed height (~3 lines of text)
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {displayText}
      <span
      className="inline-block w-1 ml-0.5"
      style={{
        borderRight: "2px solid black",
        animation: "blink-caret 1s step-end infinite"
      }}
      />
      <style>
      {`
        @keyframes blink-caret {
        from, to { border-color: transparent; }
        50% { border-color: black; }
        }
      `}
      </style>
    </motion.p>
  );
};

const HeroSection = ({ className }: { className?: string }) => {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);
  const [spinSpeed, setSpinSpeed] = useState(1);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastPosRef = useRef<{ x: number; y: number; time: number }>({
    x: 0,
    y: 0,
    time: Date.now(),
  });

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const now = Date.now();
    const { x: lastX, y: lastY, time: lastTime } = lastPosRef.current;

    const deltaX = e.clientX - lastX;
    const deltaY = e.clientY - lastY;
    const deltaTime = now - lastTime;

    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    const speed = deltaTime > 0 ? distance / deltaTime : 0;

    const newSpinSpeed = Math.min(Math.max(speed * 50, 0.5), 3);

    setSpinSpeed(newSpinSpeed);
    setPointer({ x: e.clientX, y: e.clientY });
    setIsMoving(true);

    lastPosRef.current = { x: e.clientX, y: e.clientY, time: now };

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setIsMoving(false);
    }, 300);
  };

  return (
    <div
      className={cn(
        "cursor-none  flex justify-between items-center",
        className
      )}
      onPointerMove={handlePointerMove}
    >
      {/* Left Div */}
      <div className="w-1/2">
        <h1>Hi, I'm [Your Name]</h1>
        <div className=" border border-green-600 h-24">
          <TypingText/>
        </div>
      </div>

      {/* Right Div */}
      <div className="w-1/3">
        <Image width={800} height={800} src="/assets/boy.jpeg" alt={"my photo"} ></Image>
      </div>

      {/* absolute div */}
      <div
        style={{
          left: pointer.x,
          top: pointer.y,
        }}
        className={cn(
          `absolute pointer-events-none z-[9999]  transform -translate-x-1/2 -translate-y-1/2`
        )}
      >
        <Fan
          className={cn(isMoving ? "animate-spin" : "")}
          size={17}
          style={{
            animationDuration: isMoving ? `${spinSpeed}` : undefined,
          }}
          color="blue"
        />
      </div>
    </div>
  );
};

export default HeroSection;
