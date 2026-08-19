"use client";

import { cn } from "@/lib/utils";
import { useMotionValue, animate, motion, AnimationPlaybackControls } from "motion/react";
import { useEffect, useRef } from "react";
import useMeasure from "react-use-measure";

export type InfiniteSliderProps = {
  children: React.ReactNode;
  gap?: number;
  speed?: number;
  speedOnHover?: number;
  direction?: "horizontal" | "vertical";
  reverse?: boolean;
  className?: string;
};

export function InfiniteSlider({
  children,
  gap = 16,
  speed = 50,
  speedOnHover,
  direction = "horizontal",
  reverse = false,
  className,
}: InfiniteSliderProps) {
  const [ref, { width, height }] = useMeasure();
  const translation = useMotionValue(0);
  const controlsRef = useRef<AnimationPlaybackControls | null>(null);

  useEffect(() => {
    const size = direction === "horizontal" ? width : height;
    if (!size || size === 0) return;

    const contentSize = size + gap;
    const from = reverse ? -contentSize / 2 : 0;
    const to = reverse ? 0 : -contentSize / 2;

    const distanceToTravel = Math.abs(to - from);
    const duration = distanceToTravel / (speed || 50);

    const controls = animate(translation, [from, to], {
      ease: "linear",
      duration: duration,
      repeat: Infinity,
      repeatType: "loop",
      repeatDelay: 0,
      onRepeat: () => {
        translation.set(from);
      },
    });

    controlsRef.current = controls;

    return () => {
      controls.stop();
      controlsRef.current = null;
    };
  }, [translation, speed, width, height, gap, direction, reverse]);

  const handleMouseEnter = () => {
    if (speedOnHover === 0 && controlsRef.current) {
      controlsRef.current.pause();
    }
  };

  const handleMouseLeave = () => {
    if (speedOnHover === 0 && controlsRef.current) {
      controlsRef.current.play();
    }
  };

  return (
    <div
      className={cn("overflow-hidden", className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="flex w-max"
        style={{
          ...(direction === "horizontal"
            ? { x: translation }
            : { y: translation }),
          gap: `${gap}px`,
          flexDirection: direction === "horizontal" ? "row" : "column",
        }}
        ref={ref}
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}
