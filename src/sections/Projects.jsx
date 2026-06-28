import SectionHeading from "@/components/SectionHeading.jsx";
import FeaturedProject from "@/components/FeaturedProject.jsx";
import ProjectCard from "@/components/ProjectCard.jsx";
import { portfolioData } from "@/data/portFolioData.js";

function Projects() {
  // 👇 Add this here
  const otherProjects = portfolioData.projects.filter(
    (project) => !project.featured
  );

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#F8F5F0] py-20 px-6"
    >
      {/* Background */}
      <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl"></div>

      <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-violet-200/40 blur-3xl"></div>

      <div className="relative mx-auto max-w-6xl">

        <SectionHeading />

        <FeaturedProject />

        {/* 👇 Add this entire block BELOW FeaturedProject */}
        <div className="mt-24">

          <h3 className="mb-10 text-center text-4xl font-bold">
            <span className="bg-gradient-to-r from-cyan-500 to-violet-500 bg-clip-text text-transparent">
              More Projects
            </span>
          </h3>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {otherProjects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
              />
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Projects;