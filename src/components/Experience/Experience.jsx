import { useRef } from "react";
import "./experience.scss";
import { motion, useScroll, useSpring } from "framer-motion";

const jobs = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "Lock & Open",
    type: "Freelance / Part-time · Remote",
    period: "April 2025 – March 2026",
    points: [
      "Built responsive React.js interfaces and reusable components for ScholarSuite, a platform where researchers form communities, get research paper support and use AI-assisted tools.",
      "Collaborated with other developers to turn product requirements into working frontend features.",
    ],
  },
  {
    id: 2,
    role: "Accountant",
    company: "AMV EXIM",
    type: "Full-time · On-site",
    period: "January 2026 – Present",
    points: [
      "Maintain weekly and monthly accounting records in Microsoft Excel using tables and formulas, ensuring accurate reconciliation and reporting.",
    ],
  },
];

const Experience = () => {
  const ref = useRef();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });

  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div className="experience">
      <h1>Experience</h1>
      <div className="timeline" ref={ref}>
        <div className="line">
          <motion.div className="lineFill" style={{ scaleY }} />
        </div>

        {jobs.map((job) => (
          <motion.div
            className="item"
            key={job.id}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="dot" />
            <div className="card">
              <span className="period">{job.period}</span>
              <h2>{job.role}</h2>
              <h3>
                {job.company} <small>· {job.type}</small>
              </h3>
              <ul>
                {job.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Experience;