import React from "react";

const BackgroundCanvas = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Floating Orbs with Gradients */}
      <div className="absolute top-[-15%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-blue-400/30 via-purple-400/20 to-pink-300/20 rounded-full blur-[140px] animate-float"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-gradient-to-tl from-indigo-400/25 via-cyan-400/20 to-teal-300/20 rounded-full blur-[130px] animate-float animation-delay-2000"></div>
      <div className="absolute top-[35%] left-[15%] w-[400px] h-[400px] bg-gradient-to-tr from-rose-300/20 via-orange-300/15 to-amber-300/15 rounded-full blur-[110px] animate-float animation-delay-4000"></div>

      {/* Subtle Radial Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.05),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(236,72,153,0.04),transparent_50%)]"></div>

      {/* Grid Pattern with Movement */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(100,116,139,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(100,116,139,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black_40%,transparent_100%)] animate-pan"></div>

      {/* Noise Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-15 mix-blend-soft-light"></div>

      <style>{`
        .animate-float { animation: float 18s infinite alternate ease-in-out; }
        .animate-pan { animation: pan 80s linear infinite; }
        .animation-delay-2000 { animation-delay: 2.5s; }
        .animation-delay-4000 { animation-delay: 5s; }
        @keyframes float {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(50px, -60px) scale(1.08); }
          66% { transform: translate(-40px, 40px) scale(0.94); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes pan {
          0% { transform: translate(0, 0); }
          100% { transform: translate(-50px, -50px); }
        }
      `}</style>
    </div>
  );
};

export default BackgroundCanvas;
