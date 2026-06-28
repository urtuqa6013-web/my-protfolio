import { Button } from "@/components/ui/button";
import avatar from "@/assets/avatar/avatar.png";
import { portfolioData } from "@/data/portFolioData";
import { motion } from "framer-motion";

function Hero() {
  const { personal, about } = portfolioData;

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to from-[#F5F5DC] via-[#ffffff] to-[#d8f6ff]"
    >
        {/* Background */}
      <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl animate-pulse"></div>

      <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-purple-200/40 blur-3xl animate-pulse"></div>
         {/* Main Content */}
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-12 px-6 pt-32 pb-16 md:flex-row">
        <motion.div
          className="max-w-xl"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-2 text-cyan-600 font-semibold">👋 Hello, I'm</p>

          <h1 className="text-5xl font-bold text-slate-900">{personal.name}</h1>

          <h2 className="mt-3 text-2xl font-semibold text-slate-700">
            {personal.title}
          </h2>

          <p className="mt-6 text-lg text-slate-600">{personal.tagline}</p>

          <p className="mt-4 text-slate-500 leading-7">{about.description}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button className="bg-[#1E3A5F] hover:bg-[#29486f] text-white px-8 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105">
              Download Resume
            </Button>

            <Button
              variant="outline"
              className="border-cyan-500 text-cyan-600 hover:bg-cyan-500 hover:text-white px-8 py-6 rounded-full transition-all duration-300 hover:scale-105"
            >
              Contact Me
            </Button>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img
            src={avatar}
            alt="Developer Avatar"
            className="w-520px  max-w-full rounded-full transition duration-500 hover:scale-105"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
