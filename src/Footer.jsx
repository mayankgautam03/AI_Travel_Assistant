import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-black to-blue-900 text-white text-center py-6 mt-10">
      <p>© {new Date().getFullYear()} AI Travel Assistant. All rights reserved.</p>
      <p>Created by <a href="https://www.linkedin.com/in/mayank-gautam-b27423322/" target="_blank" rel="noopener noreferrer"><span className="underline text-blue-400">Mayank Gautam</span></a>  </p>
    </footer>
  );
};

export default Footer;
