import React from "react";
import Section from "./layout/Section";
import FadeIn from "./ui/FadeIn";
import portfolioData from "../data/portfolioData";

const SkillLane = ({ title, skills, direction }) => (
  <FadeIn className="mb-14">
    <div className="container mx-auto px-6 max-w-7xl mb-5">
      <h4 className="text-sm md:text-base font-bold uppercase tracking-[0.25em] text-slate-500 border-l-4 border-blue-500 pl-4">
        {title}
      </h4>
    </div>
    <div className="w-full overflow-hidden bg-gradient-to-r from-white/70 via-white/80 to-white/70 border-y border-slate-200/70 py-7 backdrop-blur-xl group">
      <div
        className={`flex w-max ${
          direction === "left" ? "animate-marquee" : "animate-marquee-reverse"
        } group-hover:pause gap-10 px-5`}
      >
        {[...skills, ...skills, ...skills, ...skills].map((skill, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 px-8 py-4 bg-white rounded-2xl border border-slate-200 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:border-blue-200 transition-all duration-400 group-hover:cursor-pointer"
          >
            <div className="p-2 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl text-blue-600 shadow-sm">
              <skill.icon size={24} />
            </div>
            <span className="font-bold text-lg text-slate-700 whitespace-nowrap">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  </FadeIn>
);

const Skills = () => {
  return (
    <Section id="skills">
      <FadeIn className="text-center mb-20">
        <p className="text-blue-600 font-semibold tracking-wide mb-3">What I Use</p>
        <h2 className="text-4xl md:text-5xl font-extrabold mb-5 text-slate-900">
          My Skills & Technologies
        </h2>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto">
          A curated collection of languages, frameworks, and tools I use to build amazing products.
        </p>
      </FadeIn>
      <div className="-mx-6">
        <SkillLane
          title="Languages & Core"
          skills={portfolioData.skills.languages}
          direction="left"
        />
        <SkillLane
          title="Web Development"
          skills={portfolioData.skills.webDev}
          direction="right"
        />
        <SkillLane
          title="Data Science & Machine Learning"
          skills={portfolioData.skills.dataScience}
          direction="left"
        />
        <SkillLane
          title="Tools & Concepts"
          skills={portfolioData.skills.tools}
          direction="right"
        />
      </div>
      <style>{`
        .animate-marquee { animation: marquee 50s linear infinite; }
        .animate-marquee-reverse { animation: marqueeReverse 50s linear infinite; }
        .group-hover\\:pause:hover { animation-play-state: paused; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes marqueeReverse { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
      `}</style>
    </Section>
  );
};

export default Skills;
