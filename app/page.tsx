"use client"
import { motion, useMotionValue ,useTransform}  from "motion/react";

export default function Home() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const backgroundColor = useTransform(
    x,
    [-100, 0, 100],
    ["red", "yellow", "green"],
  );

  return (
    <div className="flex flex-col justify-center items-center min-h-screen space-y-10">
      <motion.div
        drag
        dragConstraints={{ left: -200, right: 300 }}
        style={{ x, y, backgroundColor }}
        className="box "
      />
    </div>
  );
}
