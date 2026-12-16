import { useRef } from "react";
import "./portfolio.scss";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import thinkspace from '../../assets/thinkspace.png'
import netflixGpt from '../../assets/netflix_gpt.png'
import jobPortal from '../../assets/jsp.png'
import creatify from '../../assets/creatify.png'

const items = [
   {
    id: 1,
    title: "Thinkspace - Agentic Workspace Platform",
    img: thinkspace,
    desc: "Thinkspace is an AI-powered agentic workspace where users describe an idea by text or voice, and an AI agent draws the diagram on an infinite canvas and writes the matching document. It supports real-time team collaboration, shareable links and PDF export, with subscription plans for individuals and organizations.",
   link: import.meta.env.VITE_THINKSPACE_LINK,
  },

  {
    id: 2,
    title: "Creatify - AI Content Platform",
    img: creatify,
    desc: "Creatify is an AI-powered content platform that enables creators to generate, edit, and publish media-rich content. It integrates AI-assisted content generation, authentication, and media uploads to provide a modern content management experience.",
    link:import.meta.env.VITE_CREATIFY_LINK,
  },

  {
    id: 3,
    title: "Job Seeking Portal",
    img: jobPortal,
   desc: "The Job Seeking Portal is a full-stack web application that connects job seekers and recruiters. Candidates discover jobs matched to their skills and preferences, while recruiters can post jobs and campus recruitment drives with direct apply links for students.",
    link:import.meta.env.VITE_JSP_LINK,
  }, 

     {
    id: 4,
    title: "Netflix-GPT",
    img: netflixGpt,
    desc: "Netflix-GPT is a movie discovery application inspired by Netflix that helps users explore and search for films using an AI-powered recommendation feature. It combines a responsive interface with GPT-based search to provide intelligent movie suggestions.",
    link:import.meta.env.VITE_NGPT_LINK,
  },

    


];

const Single = ({ item }) => {
  const ref = useRef();

  const { scrollYProgress } = useScroll({
    target: ref,
  });

  const y = useTransform(scrollYProgress, [0, 1], [-300, 300]);

  return (
    <section >
      <div className="container">
        <div className="wrapper">
          <div className="imageContainer" ref={ref}>
            <img src={item.img} alt="" />
          </div>
          <motion.div className="textContainer" style={{y}}>
            <h2>{item.title}</h2>
            <p>{item.desc}</p>
            <button onClick={()=>window.open(item.link, "_blank")}
            >See Demo</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const ref = useRef();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["end end", "start start"],
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <div className="portfolio" ref={ref}>
      <div className="progress">
        <h1>Featured Works</h1>
        <motion.div style={{ scaleX }} className="progressBar"></motion.div>
      </div>
      {items.map((item) => (
        <Single item={item} key={item.id} />
      ))}
    </div>
  );
};

export default Portfolio;
