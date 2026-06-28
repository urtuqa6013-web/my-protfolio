import { motion } from "framer-motion";

function SectionHeading() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-10 text-center"
    >
      

      <h2 className="mt-6 text-5xl font-extrabold leading-tight md:text-7xl">
        My{" "}
        <span className="bg-gradient-to-r from-violet-400 via-cyan-500 to-sky-300 bg-clip-text text-transparent">
          Latest Work
        </span>
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
        A collection of projects I've built while learning modern web
        development. Each project helped me improve my React, JavaScript,
        Tailwind CSS, and MERN Stack skills.
      </p>
    </motion.div>
  );
}

export default SectionHeading;