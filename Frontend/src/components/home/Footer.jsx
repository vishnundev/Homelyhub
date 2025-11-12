// src/components/home/Footer.jsx

import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-light text-center text-lg-start mt-auto py-3">
      <div className="text-center">
        © {currentYear} Copyright:
        <a className="text-dark" href="/">
          {" "}
          HomelyHub.com
        </a>
      </div>
    </footer>
  );
};

export default Footer;