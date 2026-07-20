"use client"
import { easeIn, easeInOut,useScroll, motion, scale, useMotionValue ,useTransform}  from "motion/react";

export default function Home() {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 300], [1, 1.5]);
  const opacity = useTransform(scrollY, [0, 100], [1, 0]);

  return (
    <div className="flex flex-col justify-center items-center  space-y-10 min-h-screen">
      <motion.div style={{scale,opacity}}
        className="box  rounded p-5 text-center text-white font-bold mt-5  "
      >
 
        Amazing Box
      </motion.div>
      <div className="mt-[100vh]"> as</div>
    </div>
  );
}
