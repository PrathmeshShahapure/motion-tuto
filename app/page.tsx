import * as motion from "motion/react-client";

export default function Home() {

  const boxVariants = {
    hover: { scale: 2, rotate: 360, skew: 0, transitions: { duration: 0.3 } },
    click: { scale: [0.5, 0, 1], transitions: { duration: 1 } },
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen space-y-10">
      <motion.div
        className="box "
        initial={{ x: 0 }}
        variants={boxVariants}
        whileHover={"hover"}
        whileTap={"click"}
      />
    </div>
  );
}
