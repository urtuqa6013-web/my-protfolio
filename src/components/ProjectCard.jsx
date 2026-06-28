import { motion } from "framer-motion";

function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-3xl bg-white shadow-lg transition hover:shadow-2xl"
    >
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-50 w-full object-cover transition duration-700 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-5">

        <span className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-medium text-cyan-700">
          {project.tech}
        </span>

        <h3 className="mt-4 text-2xl font-bold text-slate-900">
          {project.title}
        </h3>

        <p className="mt-3 text-slate-600 line-clamp-2">
          {project.description}
        </p>

        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center font-semibold text-cyan-600 transition group-hover:translate-x-2"
        >
          View Project →
        </a>

      </div>
    </motion.div>
  );
}

export default ProjectCard;