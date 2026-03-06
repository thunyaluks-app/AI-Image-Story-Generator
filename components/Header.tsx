
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="mb-10 text-center lg:text-left">
      <div className="flex items-center justify-center lg:justify-start gap-3 mb-2">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
          <i className="fa-solid fa-wand-magic-sparkles text-white text-xl"></i>
        </div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          Lumina AI
        </h1>
      </div>
      <p className="text-slate-400 text-lg max-w-2xl">
        Transform your vision into stunning visuals. High-fidelity generation and professional editing powered by Gemini.
      </p>
    </header>
  );
};

export default Header;
