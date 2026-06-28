import { motion } from "framer-motion";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F8F5F0] py-24 px-6"
    >
      {/* Background */}
      <div className="absolute -top-40 left-0 h-80 w-80 rounded-full bg-cyan-300/30 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-violet-300/30 blur-3xl"></div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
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
          Let's Work Together
        </motion.h2>

        <p className="mt-6 text-slate-600">
          I'm currently learning MERN Stack and always excited to build new
          projects and collaborate with others.
        </p>

        <div className="mt-14 rounded-3xl bg-white p-10 shadow-xl">
          <h3 className="text-2xl font-semibold">📧 Email</h3>

          <p className="mt-3 text-lg">urtuqa6013@gmail.com</p>

          <div className="mt-8 flex justify-center gap-5">
            <a
              href="https://github.com/urtuqa6013-web"
              target="_blank"
              className="rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#06B6D4] px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              GitHub
            </a>

            <a
              href="#"
              className="rounded-xl border px-6 py-3 hover:bg-slate-100"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
