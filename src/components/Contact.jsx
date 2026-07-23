import React from "react";
import FadeIn from "./ui/FadeIn";
import portfolioData from "../data/portfolioData";
import { Send, Linkedin } from "../icons/Icons";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-28 md:py-40 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white relative overflow-hidden"
    >
      {/* Animated Background Orbs */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-blue-600/20 via-indigo-500/15 to-purple-600/10 rounded-full blur-[150px] animate-float-slow"></div>
      <div className="absolute -bottom-40 -left-40 w-[550px] h-[550px] bg-gradient-to-tr from-pink-600/15 via-rose-500/10 to-red-500/5 rounded-full blur-[130px] animate-float-slow delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-cyan-500/10 via-emerald-500/8 to-teal-500/5 rounded-full blur-[120px] animate-pulse-slow"></div>

      <FadeIn className="container mx-auto px-6 relative z-10 max-w-5xl text-center">
        <div className="mb-10">
          <p className="text-blue-400 font-semibold tracking-wide mb-4 text-lg">Get In Touch</p>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Let's Create Something Amazing Together
          </h2>
          <p className="text-slate-300 text-xl mb-14 max-w-3xl mx-auto leading-relaxed">
            I'm currently open to new opportunities and collaborations. Whether you have a project idea,
            a question, or just want to say hi, I'd love to hear from you!
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
          <a
            href={`mailto:${portfolioData.personalInfo.email}`}
            className="flex items-center justify-center gap-4 px-12 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-2xl transition-all duration-300 hover:-translate-y-2 shadow-2xl shadow-blue-900/50 hover:shadow-blue-500/60 w-full lg:w-auto"
          >
            <Send size={24} />
            <span className="text-lg">Send an Email</span>
          </a>
          <a
            href={portfolioData.personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-4 px-12 py-5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/20 transition-all duration-300 hover:-translate-y-2 backdrop-blur-xl shadow-xl w-full lg:w-auto"
          >
            <Linkedin size={24} />
            <span className="text-lg">Connect on LinkedIn</span>
          </a>
        </div>

        <footer className="mt-32 pt-10 border-t border-slate-800 text-slate-400">
          <p className="text-base">
            © {new Date().getFullYear()} {portfolioData.personalInfo.name}
          </p>
        </footer>
      </FadeIn>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -20px) scale(1.05); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        .animate-float-slow { animation: float-slow 12s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

export default Contact;
