import React from "react";
import portfolioData from "../data/portfolioData";
import useScrollReveal from "../hooks/useScrollReveal";
import Typewriter from "./ui/Typewriter";
import { Code, Server, Database, ArrowRight, Linkedin, Github, Mail } from "../icons/Icons";
import profile from "../image.png";

const Hero = () => {
  const [ref, isVisible] = useScrollReveal(0.1);

  return (
    <section
      id="about"
      ref={ref}
      className={`min-h-screen flex items-center pt-20 relative z-10 transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Hero Image */}
          <div className="order-1 flex justify-center md:justify-start relative">
            <div className="relative w-56 h-56 md:w-72 md:h-72 group">
              {/* Multiple Background Glows */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-400/40 via-purple-400/30 to-pink-400/30 blur-3xl opacity-60 animate-pulse"></div>
              <div className="absolute inset-2 rounded-full bg-gradient-to-br from-cyan-300/30 via-emerald-300/20 to-amber-300/20 blur-2xl opacity-50 animate-pulse delay-1000"></div>

              {/* Profile Image */}
              <img
                src={profile}
                alt="Profile"
                className="relative w-full h-full object-cover rounded-full shadow-[0_35px_60px_-15px_rgba(99,102,241,0.4)] border-[6px] border-white z-10 transition-all duration-700 group-hover:scale-105 group-hover:shadow-[0_50px_80px_-20px_rgba(236,72,153,0.5)]"
              />

              {/* Orbiting Icons */}
              <div className="absolute top-0 left-0 w-full h-full animate-spin-slow pointer-events-none z-20">
                {/* Top Center */}
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm p-3 rounded-full shadow-xl border border-slate-200 animate-counter-spin">
                  <Code size={24} className="text-blue-600" />
                </div>

                {/* Middle Right */}
                <div className="absolute top-1/2 -right-5 -translate-y-1/2 bg-white/95 backdrop-blur-sm p-3 rounded-full shadow-xl border border-slate-200 animate-counter-spin">
                  <Server size={24} className="text-purple-600" />
                </div>

                {/* Bottom Center */}
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm p-3 rounded-full shadow-xl border border-slate-200 animate-counter-spin">
                  <Database size={24} className="text-emerald-600" />
                </div>

                {/* Middle Left */}
                <div className="absolute top-1/2 -left-5 -translate-y-1/2 bg-white/95 backdrop-blur-sm p-3 rounded-full shadow-xl border border-slate-200 animate-counter-spin">
                  <Github size={24} className="text-slate-800" />
                </div>
              </div>

            </div>
          </div>

          {/* Text Content */}
          <div className="order-2 space-y-8 text-center md:text-left">
            <div>
              <p className="text-sm md:text-base font-semibold text-blue-600 tracking-wide mb-2">Hello, I'm</p>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 animate-text-flow">
                  {portfolioData.personalInfo.name}
                </span>
              </h1>
            </div>

            <div className="text-xl md:text-3xl font-semibold h-10 text-slate-600">
              I'm a <Typewriter words={portfolioData.personalInfo.titles} />
            </div>

            <p className="text-lg md:text-xl leading-relaxed text-slate-600 max-w-xl mx-auto md:mx-0">
              {portfolioData.personalInfo.tagline} Crafting beautiful, functional, and intelligent solutions for the web.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-2">
              <a
                href="#projects"
                className="px-10 py-4 rounded-2xl text-white font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-xl shadow-blue-500/30 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-2 hover:shadow-2xl"
              >
                View My Work <ArrowRight size={20} />
              </a>
              <a
                href="#contact"
                className="px-10 py-4 rounded-2xl bg-white border-2 border-slate-200 text-slate-800 font-bold hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-2 shadow-lg"
              >
                Let's Connect
              </a>
            </div>

            <div className="pt-8 flex justify-center md:justify-start gap-8 border-t border-slate-200 mt-6">
              <a
                href={portfolioData.personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-blue-600 transition-all duration-300 transform hover:scale-125 hover:-translate-y-1"
              >
                <Linkedin size={28} />
              </a>
              <a
                href={portfolioData.personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-slate-900 transition-all duration-300 transform hover:scale-125 hover:-translate-y-1"
              >
                <Github size={28} />
              </a>
              <a
                href={`mailto:${portfolioData.personalInfo.email}`}
                className="text-slate-500 hover:text-rose-500 transition-all duration-300 transform hover:scale-125 hover:-translate-y-1"
              >
                <Mail size={28} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .animate-spin-slow { animation: spin 20s linear infinite; }
        .animate-counter-spin { animation: spin 20s linear infinite reverse; }
        .animate-text-flow { background-size: 200% auto; animation: textFlow 4s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes textFlow { to { background-position: 200% center; } }
      `}</style>
    </section>
  );
};

export default Hero;
