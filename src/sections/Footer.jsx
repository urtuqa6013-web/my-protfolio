import { portfolioData } from "@/data/portFolioData";

function Footer() {
  const { personal } = portfolioData;

  return (
    <footer className="relative overflow-hidden bg-[#35415c] text-white py-16">

      {/* Background Blobs */}
      <div className="absolute -top-32 -left-32 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-4xl font-bold">
            {personal.name}
          </h2>

          <p className="mt-3 text-slate-300">
            {personal.tagline}
          </p>
        </div>

        {/* Information Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">

          {/* Email */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl">

            <h3 className="text-xl font-semibold">
              📧 Email
            </h3>

            <a
              href={`mailto:${personal.email}`}
              className="mt-4 block break-all text-cyan-400 hover:text-cyan-300"
            >
              {personal.email}
            </a>

          </div>

          {/* GitHub */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl">

            <h3 className="text-xl font-semibold">
              💻 GitHub
            </h3>

            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="mt-4 block text-cyan-400 hover:text-cyan-300"
            >
              github.com/urtuqa6013-web
            </a>

          </div>

          {/* Availability */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl">

            <h3 className="text-xl font-semibold">
              🚀 Availability
            </h3>

            <p className="mt-4 text-slate-300">
              Open to internships, freelance projects and junior MERN Stack opportunities.
            </p>

          </div>

        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-slate-700"></div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">

          <p className="text-slate-400">
            © 2026 {personal.name}. All Rights Reserved.
          </p>

          <p className="text-slate-400">
            Built with ❤️ using React • Vite • Tailwind CSS
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;