import * as motion from "motion/react-client";
export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen space-y-10">
      <motion.div className="box " initial={{ x: 0 }}
        animate={{
          scale: [2, 0, 2],
          rotate: [0, 360, 0],
          borderRadius:["0%","50%","0%"]
        }}
        transition={{duration:2}}
        
      />
    </div>
  );
}
