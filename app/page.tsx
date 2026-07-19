import * as motion from "motion/react-client";
export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen space-y-10">
      <motion.div className="box " initial={{ x: 0 }}
        animate={{ x: 200,rotate:360,skewX:10 }}
        // transition={{delay:3}}
        transition={{duration:2 ,ease:"easeIn",}}
      />
    </div>
  );
}
