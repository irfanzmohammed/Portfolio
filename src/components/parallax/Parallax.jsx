// import { useRef } from "react";
// import "./parallax.scss";
// import { motion, useScroll, useTransform } from "framer-motion";

// const Parallax = ({ type }) => {
//   const ref = useRef();

//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start start", "end start"],
//   });

//   const yText = useTransform(scrollYProgress, [0, 1], ["0%", "500%"]);
//   const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

//   return (
//     <div
//       className="parallax"
//       ref={ref}
//       style={{
//         background:
//           type === "services"
//             ? "linear-gradient(180deg, #111132, #0c0c1d)"
//             : "linear-gradient(180deg, #111132, #505064)",
//       }}
//     >
//       <motion.h1 style={{ y: yText }}>
//         {type === "Tech Stack" ? "Tech Stack" : "Projects"}
//       </motion.h1>
//       <motion.div className="mountains"></motion.div>
//       <motion.div
//         className="planets"
//         style={{
//           y: yBg,
//           backgroundImage: `url(${
//             type === "services" ? "/planets.png" : "/sun.png"
//           })`,
//         }}
//       ></motion.div>
//       <motion.div style={{ x: yBg }} className="stars"></motion.div>
//     </div>
//   );
// };

// export default Parallax;

import { useRef } from "react";
import "./parallax.scss";
import { motion, useScroll, useTransform } from "framer-motion";

const content = {
  "Tech Stack": {
    title: "Tech Stack",
    bg: "linear-gradient(180deg, #111132, #505064)",
    img: "/sun.png",
  },
  Projects: {
    title: "Projects",
    bg: "linear-gradient(180deg, #111132, #505064)",
    img: "/sun.png",
  },
  Experience: {
    title: "Experience",
    bg: "linear-gradient(180deg, #111132, #0c0c1d)",
    img: "/planets.png",
  },
};

const Parallax = ({ type }) => {
  const ref = useRef();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "500%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const { title, bg, img } = content[type];

  return (
    <div className="parallax" ref={ref} style={{ background: bg }}>
      <motion.h1 style={{ y: yText }}>{title}</motion.h1>
      <motion.div className="mountains"></motion.div>
      <motion.div
        className="planets"
        style={{ y: yBg, backgroundImage: `url(${img})` }}
      ></motion.div>
      <motion.div style={{ x: yBg }} className="stars"></motion.div>
    </div>
  );
};

export default Parallax;
