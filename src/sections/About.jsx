import { motion } from "framer-motion";
import { portfolioData } from "@/data/portFolioData.js";

function About() {
  const { about, education } = portfolioData;

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-br from-[#F8F5F0] via-white to-[#E6F9FF] py-24 px-6"
    >
      {/* Background Blob 1 */}
      <div className="absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-cyan-400 opacity-40 blur-[120px] animate-float"></div>
      {/* Background Blob 2 */}
      <div
        className="absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full bg-violet-400 opacity-40 blur-[120px] animate-float"
        style={{ animationDelay: "2s" }}
      ></div>
      {/* Background Blob 3 */}
      <div
        className="absolute top-1/2 left-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 opacity-30 blur-[100px] animate-float"
        style={{ animationDelay: "4s" }}
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto">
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
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-cyan-400 via-blue-300 to-violet-400 bg-clip-text text-5xl font-bold text-transparent"
        >
          About Me
        </motion.h2>

        <motion.p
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
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8 text-lg leading-8 text-slate-600 text-center max-w-3xl mx-auto"
        >
          {about.description}
        </motion.p>

        <div className="grid gap-8 mt-16 md:grid-cols-3">
          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-white/40 bg-[#F8F5F0] backdrop-blur-xl p-8 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            <h3 className="text-2xl font-bold">Experience</h3>

            <p className="mt-4 text-slate-600">
              6 Months of hands-on learning and building projects using the MERN
              Stack.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-white/40 bg-[#EDE9FE] backdrop-blur-xl p-8 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            <h3 className="text-2xl font-bold">Education</h3>

            <p className="mt-4 text-slate-600">{education.course}</p>

            <p className="text-slate-500">{education.institute}</p>

            <p className="text-slate-500">{education.year}</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-white/40 bg-cyan-50 backdrop-blur-xl p-8 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            <h3 className="text-2xl font-bold">Currently Learning</h3>

            <div className="flex flex-wrap gap-2 mt-5">
              {[
                "React",
                "Node.js",
                "Express",
                "MongoDB",
                "Tailwind",
                "Shadcn UI",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-white px-4 py-2 text-sm shadow"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
