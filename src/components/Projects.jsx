import React, { useRef } from "react";
import Section from "./layout/Section";
import FadeIn from "./ui/FadeIn";
import portfolioData from "../data/portfolioData";
import { Layout, ExternalLink, ArrowRight } from "../icons/Icons";

const Projects = () => {
  const projects = portfolioData.projects || [];
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollAmount = container.clientWidth * 0.8;
    const left = direction === "left" ? -scrollAmount : scrollAmount;

    container.scrollBy({
      left,
      behavior: "smooth",
    });
  };

  return (
    <Section id="projects">
      {/* Header */}
      <FadeIn className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-18">
        <div>
          <p className="text-blue-600 font-semibold tracking-wide mb-2">My Work</p>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900">
            Featured Projects
          </h2>
          <p className="text-slate-600 text-lg max-w-xl">
            Real-world applications designed with care and built with modern technology.
          </p>
        </div>

        <a
          href={portfolioData.personalInfo.social.github}
          target="_blank"
          rel="noreferrer"
          className="hidden md:flex items-center gap-2 text-slate-700 hover:text-blue-600 font-bold transition-colors mt-6 md:mt-0"
        >
          View All on GitHub <ArrowRight size={18} />
        </a>
      </FadeIn>

      <div className="relative px-7">
        {/* Left Arrow */}
        <button
          type="button"
          onClick={() => handleScroll("left")}
          className="
            hidden sm:flex
            items-center justify-center
            absolute left-0 md:-left-6 top-1/2 -translate-y-1/2
            z-20 h-12 w-12 rounded-2xl
            bg-white/95 backdrop-blur-sm border border-slate-200
            shadow-xl hover:shadow-2xl
            hover:-translate-x-1
            transition-all duration-300
            text-slate-700 hover:text-blue-600 hover:border-blue-200
          "
        >
          <ArrowRight size={22} className="rotate-180" />
        </button>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={() => handleScroll("right")}
          className="
            hidden sm:flex
            items-center justify-center
            absolute right-0 md:-right-6 top-1/2 -translate-y-1/2
            z-20 h-12 w-12 rounded-2xl
            bg-white/95 backdrop-blur-sm border border-slate-200
            shadow-xl hover:shadow-2xl
            hover:translate-x-1
            transition-all duration-300
            text-slate-700 hover:text-blue-600 hover:border-blue-200
          "
        >
          <ArrowRight size={22} />
        </button>

        <FadeIn className="relative">
          <div
            ref={scrollRef}
            className="
              projects-scroll
              flex gap-7 md:gap-9
              overflow-x-auto
              pb-10
              snap-x snap-mandatory
              scroll-smooth
            "
          >
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="snap-start flex-shrink-0 w-[85%] sm:w-[70%] md:w-[45%] lg:w-[32%]"
              >
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="block h-full"
                >
                  <div className="bg-white rounded-3xl p-9 border border-slate-100 shadow-xl hover:shadow-2xl hover:-translate-y-3 hover:rotate-0 transition-all duration-500 group h-full relative overflow-hidden">
                    {/* Gradient Accent Line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Decorative Shapes */}
                    <div className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>

                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-7">
                        <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl text-blue-600 group-hover:scale-110 group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white transition-all duration-500 shadow-lg">
                          <Layout size={28} />
                        </div>

                        <ExternalLink
                          size={24}
                          className="text-slate-400 group-hover:text-blue-600 group-hover:scale-125 transition-all duration-300"
                        />
                      </div>

                      <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                        {project.title}
                      </h3>

                      <div className="flex flex-wrap gap-2 mb-5">
                        {project.tech.split(", ").map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full group-hover:bg-blue-100 group-hover:text-blue-700 transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <p className="text-slate-600 text-base leading-relaxed border-t border-slate-200 pt-5 group-hover:text-slate-700 transition-colors">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </FadeIn>

        <style>{`
  .projects-scroll {
    scrollbar-width: none;
  }
  .projects-scroll::-webkit-scrollbar {
    display: none;
  }
`}</style>
      </div>
    </Section>
  );
};

export default Projects;
