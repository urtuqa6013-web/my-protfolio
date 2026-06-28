import { motion } from "framer-motion";
import { portfolioData } from "@/data/portFolioData.js";

function Skills() {
  const { skills } = portfolioData;
  const skillCategories = [
    {
      title: "Frontend",
      skills: skills.frontend,
      gradient: "bg-gradient-to-r from-cyan-300 to-violet-400",
    },
    {
      title: "Backend",
      skills: skills.backend,
      gradient: "bg-gradient-to-r from-purple-200 to-rose-300",
    },
    {
      title: "Database",
      skills: skills.database,
      gradient: "bg-gradient-to-r from-emerald-300 to-sky-200",
    },
    {
      title: "Tools",
      skills: skills.tools,
      gradient: "bg-gradient-to-r from-cyan-400 to-pink-300",
    },
  ];


  return (
    <section id="skills" className="bg-[#F8F5F0] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{
            opacity: 0,
            scale: 0.95,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-cyan-400 via-blue-300 to-violet-400 bg-clip-text text-5xl font-bold text-transparent"
        >
          My Skills
        </motion.h2>

        <p className="text-center mt-5 text-slate-600">
          Technologies I use to build modern web applications.
        </p>

        <div className="grid gap-8 mt-16 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{
                opacity: 0,
                scale: 0.95,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-white p-8 shadow-xl"
            >
              <div
                className={`inline-block rounded-full px-5 py-2 font-semibold text-white ${category.gradient}`}
              >
                {category.title}
              </div>

              <div className="flex flex-wrap gap-3 mt-8">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium transition hover:bg-rose-300 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
