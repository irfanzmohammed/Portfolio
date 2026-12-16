import "./hero.scss";
import { motion } from "framer-motion";

const textVariants = {
  initial: {
    x: -500,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 1,
      staggerChildren: 0.1,
    },
  },
  scrollButton: {
    opacity: 0,
    y: 10,
    transition: {
      duration: 2,
      repeat: Infinity,
    },
  },
};
const sliderVariants = {
  initial: {
    x: 0,
  },
  animate: {
    x: "-220%",
    transition: {
      repeat: Infinity,
      repeatType:"mirror",
      duration: 20,
    },
  },
};

const Hero = () => {
  return (
    <div className="hero">
      <div className="wrapper">
       <motion.div className="textContainer" variants={textVariants} initial="initial" animate="animate">
  <motion.h2 variants={textVariants}>MOHAMMED IRFAN</motion.h2>
  <motion.h1 variants={textVariants}>
    <span className="line">Frontend &amp;</span>
    <span className="line grad">Full-Stack Developer</span>
  </motion.h1>
  <motion.p variants={textVariants} className="tagline">
    I build responsive, AI-powered web apps with React, Next.js and the MERN stack.
  </motion.p>
  <motion.div variants={textVariants} className="buttons">
    <motion.a href="#Projects" className="primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
      See my work
    </motion.a>
    <motion.a href="#Contact" className="secondary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
      Contact me
    </motion.a>
  </motion.div>
  <motion.img variants={textVariants} animate="scrollButton" src="/scroll.png" alt="" />
</motion.div>
      </div>
      <motion.div
        className="slidingTextContainer"
        variants={sliderVariants}
        initial="initial"
        animate="animate"
      >
       Frontend MERN Stack Developer
      </motion.div>
     <div className="imageContainer">

  <motion.img
    src="/hero_2.png"
    alt=""
    animate={{ y: [0, -14, 0] }}
    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
  />
</div>
    </div>
  );
};

export default Hero;
