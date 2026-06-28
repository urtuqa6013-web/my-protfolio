import { motion } from "framer-motion";
import { portfolioData } from "@/data/portFolioData.js";
import ProjectCard from "@/components/ProjectCard.jsx";


function FeaturedProject() {
  const project = portfolioData.projects[1]; // Purse Palace
<FeaturedProject />
const otherProjects = portfolioData.projects.filter(
  (project) => !project.featured
);
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative overflow-hidden rounded-[40px] border border-white/30 bg-white/70 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.08)]"
    >
      {/* Background Glow */}
      <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-cyan-300/30 blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-violet-300/30 blur-3xl"></div>

      <div className="relative z-10 grid items-center gap-10 p-10 lg:grid-cols-2">

        {/* LEFT */}
        <div>

          <span className="inline-flex rounded-full bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-700">
            ⭐ Featured Project
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            {project.title}
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            A responsive fashion landing page created during my frontend
            learning journey. It focuses on clean layouts, responsive design,
            and modern UI using HTML and CSS.
          </p>

          {/* Tech */}
          <div className="mt-8 flex flex-wrap gap-3">

            <span className="rounded-full bg-orange-100 px-4 py-2 text-orange-700">
              HTML
            </span>

            <span className="rounded-full bg-cyan-100 px-4 py-2 text-cyan-700">
              CSS
            </span>

            <span className="rounded-full bg-cyan-100 px-4 py-2 text-cyan-700">
              JavaScript
            </span>

            <span className="rounded-full bg-violet-100 px-4 py-2 text-violet-700">
              Responsive
            </span>

          </div>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3 font-semibold text-white transition hover:scale-105"
            >
              GitHub →
            </a>

            <button className="rounded-xl border border-slate-300 px-7 py-3 font-semibold text-slate-700 transition hover:border-cyan-500 hover:bg-cyan-50">
              Live Demo
            </button>

          </div>

        </div>

        {/* RIGHT */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.4 }}
        >

          {/* Browser */}
          <div className="overflow-hidden rounded-3xl bg-slate-100 shadow-2xl">

            {/* Browser Bar */}
            <div className="flex items-center gap-2 border-b bg-white px-5 py-4">

              <div className="h-3 w-3 rounded-full bg-red-400"></div>

              <div className="h-3 w-3 rounded-full bg-yellow-400"></div>

              <div className="h-3 w-3 rounded-full bg-green-400"></div>

            </div>

            {/* Screenshot */}
            <img
              src={project.image}
              alt={project.title}
              className="h-[320px] w-full object-cover transition duration-700 hover:scale-105"
            />

          </div>

        </motion.div>

      </div>
    </motion.div>
  );
}

export default FeaturedProject;