"use client"
import { easeIn, easeInOut, motion, scale, useMotionValue ,useTransform}  from "motion/react";

export default function Home() {
 
  return (
    <div className="flex flex-col justify-center items-center min-h-screen space-y-10">
      <motion.div className="box  rounded p-5 text-center font-bold mt-[200vh] mb-[100vh]"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1.5, opacity: 1 ,y:-200}}
       transition={{duration:0.2, }}
      >

        Amazing Box
      </motion.div>
    </div>
  );
}
