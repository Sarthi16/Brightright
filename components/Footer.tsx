
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900/60 border-t border-sky-500/20 mt-12">
      <div className="container mx-auto px-4 py-6">
        <p className="text-center text-sm text-gray-500">
          Powered by Gemini AI. This tool provides analysis based on user-provided data and should be used for informational purposes only.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
