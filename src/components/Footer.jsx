import React from "react";


const Footer = () => {
  return (
    <footer className="mt-auto bg-blue-900 text-gray-300 py-4">
      <div className="container mx-auto text-center text-sm">
        <p>
          © {new Date().getFullYear()} Community Help Organization
        </p>
       
      </div>
    </footer>
  );
};

export default Footer;
