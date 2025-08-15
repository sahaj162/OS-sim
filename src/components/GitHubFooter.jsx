import React from 'react';
import { Github, Linkedin } from 'lucide-react';

const GitHubFooter = () => {
  return (
    <footer className="w-full z-50 border-t border-white/30 mt-8">
      <div className="bg-black/90 text-white backdrop-blur-md border-t-2 border-white/30">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Tagline */}
          <p className="text-base italic opacity-80 text-center sm:text-left">
            "Efficient processes, seamless execution — just like a good OS."
          </p>

          {/* Links */}
          <div className="flex items-center gap-8">
            <a
              href="https://github.com/sahaj162"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-blue-400 transition-colors text-lg"
            >
              <Github size={24} /> GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/sahaj-vaid-47582b2/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-blue-400 transition-colors text-lg"
            >
              <Linkedin size={24} /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default GitHubFooter;
