import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Section from "./Section";
import { useNavigate } from "react-router-dom";

// *****************************
// Assets
//******************************
import GeoInsight from "../assets/highGroundExample.png";
import ExplanationOptimisation from "../assets/ExplanationOptimisation.png";
import NlpDecisionTrees from "../assets/NLPDecisionTrees.png";
import SensorSuite from "../assets/SensorSuite.jpeg";
import VectorArithmetic from "../assets/VectorArithmeticTool.png";
import CompressionFile from "../assets/CompressionFile.jpg";
import ModelOutput from "../assets/ModelOutputImage.png";
// ***************************
// Data Structures of projects
//**************************** 
const sw_projects = [
  {
    title: "GEOInsight3D",
    skills: "Dart, Flutter, Full-stack",
    desc: "Developed a 3D Lidar Data Visualiser using Dart and Flutter.",
    extra:
      "Created a 3D Lidar Data Viewer which has a database for uploaded files and basic object recognition capabilities.",
    bg: "bg-gradient-to-b from-primary to-accent dark:from-gray-800 dark:to-gray-900",
    link: "https://github.com/GeraldFreis/GeoInsight3D",
    img: GeoInsight,
  },
  {
    title: "Colour Generator From Songs",
    skills: "API, Data Analysis, ML Pipeline design, ML Architecture design, Sklearn, Analysis",
    desc: "A variational autoencoder to generate lighting sequences for DJs from Spotify Songs.",
    extra:
      "Designed and trained a novel diffusion based Neural Network to turn Spotify songs into lighting sequences for DJs.",
    bg: "bg-gradient-to-b from-accent to-primary dark:from-gray-800 dark:to-gray-900",
    link: "https://github.com/GeraldFreis/ColourGeneratorFromSongs",
    img: ModelOutput,
  },
  {
    title: "Block Compression Engine",
    skills: "CMake, Automated Testing, Agile, Iterative Design, Test-Driven Design, RLE, Research, Optimisation",
    desc: "A Lossless 3D block compression tool.",
    extra:
      "Designed a Lossless 3D block compression tool with automated testing and data generation.",
    bg: "bg-gradient-to-b from-secondary to-accent dark:from-gray-800 dark:to-gray-900",
    link: "https://github.com/GeraldFreis/SEP_BLOCKCOMPRESSION_S2_2024",
    img: CompressionFile,
  },
  {
    title: "Explanation Optimisation",
    skills: "Pytorch, Tensorflow, XAI, XAI Metrics, ML Pipeline design, Sklearn, Matplotlib, Analysis, Research, Synthesis",
    desc:
      "Tackled ML model untrustworthiness via novel training methods which integrate Explainability (XAI) metrics.",
    extra:
      "Improved a Graph ML models explanation (XAI) quality via the construction of a novel ML model training pipeline",
    bg: "bg-gradient-to-b from-primary to-secondary dark:from-gray-800 dark:to-gray-900",
    link: "https://github.com/GeraldFreis/ExplanationOptimisation",
    img: ExplanationOptimisation,
  },
  {
    title: "Decision Tree Interpretability for NLP",
    skills: "Sklearn, Research, Synthesis, Iterative Development, Machine Learning, NLP, Data processing",
    desc: "An analysis of the viability of Decision Trees to explain predictions made by NLPs.",
    extra:
      "Analysed the efficacy of decision boundaries to embeddings of text classifiers for transparent model reasoning.",
    bg: "bg-gradient-to-b from-secondary to-accent dark:from-gray-800 dark:to-gray-900",
    link: "https://github.com/GeraldFreis/DTsAsInterpretabilityModelForNLPNeuralNetworks",
    img: NlpDecisionTrees,
  },
  {
    title: "Vector-based Arithmetic Solution Tool",
    skills: "Matlab, OOP, Modularization, Image Processing, Vector-based Traversal",
    desc: "A tool using vectorized pixel traversal to verify shape consistency in handwritten arithmetic problems.",
    extra:
      "Utilized modular OOP and vector algebra to detect symbol topology and solve arithmetic equations captured by camera.",
    bg: "bg-gradient-to-b from-secondary to-accent dark:from-gray-800 dark:to-gray-900",
    link: "https://github.com/GeraldFreis/Matlab-arithmetic-operations-solver-from-images",
    img: VectorArithmetic,
  },
  
];
const eng_projects = [
  {
    title: "Sensor Suite",
    skills: "Embedded Programming, C++, Bare-metal, Multi-threading, OTA Communication",
    desc:
      "A mesh-networked sensor suite using a variety of sensors and different communication protocols.",
    extra:
      "Using a RP-Pico, and C++, I developed a low-level sensor utilisation project. ",
    bg: "bg-gradient-to-b from-primary to-secondary dark:from-gray-800 dark:to-gray-900",
    link: "https://github.com/GeraldFreis/SensorSuite",
    img: SensorSuite, 
  },
];

const titleVariants = {
    hidden: { y: -60, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
  };
  
  const projectVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  function ProjectCard({project, variants}) {
    return (
      <motion.article
        variants={variants}
        whileHover={{
          scale: 1.02,
          transition: { type: "spring", stiffness: 260, damping: 22 },
        }}
        whileTap={{ scale: 0.98 }}
        onClick={() => window.open(project.link, "_blank", "noopener,noreferrer")}
        className={`${project.bg} group relative shrink-0 snap-start w-[82vw] sm:w-[340px] lg:w-[360px] min-h-64 p-6 rounded-xl shadow-lg backdrop-blur-md cursor-pointer overflow-hidden flex flex-col select-none`}
      >
        {/* Default content */}
        <div className="flex-1 transition-opacity duration-300 group-hover:opacity-0">
          <div>
            <h3 className="text-2xl font-semibold text-white mb-2">{project.title}</h3>
            <p className="text-white/90 text-sm sm:text-base">{project.desc}</p>
          </div>
          <div className="flex justify-center items-center py-4">
            <img 
              src={project.img}
              alt="dockerIcon"
              className="w-28 h-28 object-contain shadow-lg items-center"
              />
            </div>
        </div>

        {/* Hover / Focus content */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4 bg-black/30 backdrop-blur-md opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <p className="text-white font-semibold mb-2">{project.extra}</p>
          <p className="text-white/85 text-sm sm:text-base">{project.skills}</p>
        </div>
      </motion.article>
    );
  } 

  
export default function Projects() {
    const navigate = useNavigate();
    const trackRefSw = useRef(null);
    const trackRefEng = useRef(null);

    const sectionRef = useRef();
    const [sectionHeight, setSectionHeight] = useState("auto");

    const scrollByStep = (direction) => {
      const el = trackRefSw.current;
        if (!el) return;
        const step = Math.max(el.clientWidth * 0.8, 300);
        el.scrollBy({ left: direction * step, behavior: "smooth" });
    };

    // Dynamically adjust height to fit all project cards
    useEffect(() => {
      const updateHeight = () => {
        if (sectionRef.current) {
          // const rect = sectionRef.current.getBoundingClientRect();
          const contentHeight = sectionRef.current.scrollHeight;
          setSectionHeight(contentHeight + 32); // add some extra space
        }
      };
  
      updateHeight();
      window.addEventListener("resize", updateHeight);
      return () => window.removeEventListener("resize", updateHeight);
    }, []);
  
    return (
      <Section
        ref={sectionRef}
        bg="bg-gradient-to-b from-accent to-primary dark:from-gray-800 dark:to-gray-900"
        style={{ minHeight: sectionHeight }}
        className="pt-20"
      >
        {/* Title */}
        <motion.div
          className="w-full mt-10 mb-12"
          variants={titleVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="flex items-baseline gap-4 justify-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white text-center">
              Software Projects
            </h1>
            <h1 className="text-2xl sm:text-5xl font-bold text-white text-center pt-6 cursor-pointer underline decoration-transparent hover:decoration-yellow-400 hover:text-yellow-400 transition-all duration-300 ease-in-out"
              onClick={() => navigate("/MLmodel")}
              >
              | Latest Project
            </h1>
          </div>
          
        </motion.div>
  
        {/* Responsive Grid For SW projects - using inline scroll buttons*/}
        <motion.div
          className="max-w-6xl mx-auto px-4 sm:px-6"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
         <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          {/* Optional desktop/mouse navigation buttons */}
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            aria-label="Scroll projects left"
            className="hidden md:flex items-center justify-center absolute left-1 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-sm transition"
          >
            ‹
          </button>

          <motion.div
            ref={trackRefSw}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {sw_projects.map((p) => (
              <ProjectCard key={p.title} project={p} projectVariants={projectVariants} />
            ))}
          </motion.div>

          <button
            type="button"
            onClick={() => scrollByStep(1)}
            aria-label="Scroll projects right"
            className="hidden md:flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-sm transition"
          >
            ›
          </button>
        </div>
                            
        </motion.div>
        

         {/* Title */}
        <motion.div
          className="w-full mt-10 mb-12"
          variants={titleVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="flex items-baseline gap-4 justify-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white text-center">
              Embedded / Engineering Projects
            </h1>
          </div>
          
        </motion.div>
  
        {/* Responsive Grid */}
         {/* Responsive Grid For Eng projects - using inline scroll buttons*/}
        <motion.div
          className="max-w-6xl mx-auto px-4 sm:px-6"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
         <div className="relative max-w-6xl mx-auto px-4 sm:px-6">  
          <motion.div
            ref={trackRefEng}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {eng_projects.map((p) => (
              <ProjectCard key={p.title} project={p} projectVariants={projectVariants} />
            ))}
          </motion.div>
        </div>
                            
        </motion.div>
        
        
      </Section>
    );
  }