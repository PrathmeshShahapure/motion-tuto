import * as motion from "motion/react-client"
export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen space-y-10">
      <motion.div className="box " animate={{ x: 50 }} />
      <motion.div className="box " animate={{ y: 10 }} />
      <motion.div className="box " animate={{ y: 10 ,x:200}} />

      <motion.div className="box " animate={{ rotate: 50 }} />
      <motion.div className="box " animate={{ rotateX: 50 }} />
      <motion.div className="box " animate={{ rotateY: 50 }} />

      <motion.div className="box " animate={{ scale: 1.5 }} />
      <motion.div className="box " animate={{ scaleX: 2 }} />
      <motion.div className="box " animate={{ scaleY: 1.5 }} />

      <motion.div className="box " animate={{ skewX: 50 }} />
      <motion.div className="box " animate={{ skewY: 50 }} />
    </div>
  );
}
