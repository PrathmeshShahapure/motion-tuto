"use client"
import { motion, useMotionValue }  from "motion/react";
import { ChangeEvent } from "react";

export default function Home() {
 
  const scale = useMotionValue(1);
  const handleSize = (e:ChangeEvent<HTMLInputElement>) => { 
  scale.set(parseFloat(e.target.value))
  }
  return (
    <div className="flex flex-col justify-center items-center min-h-screen space-y-10">
      <motion.div
        className="box " style={{ scale }} />
      
      <div className="mt-10">
        <input onChange={handleSize} type="range"
          defaultValue={1}
          min={0.5}
          max={5}
          step={0.01}
        />
      </div>
    </div>
  );
}
