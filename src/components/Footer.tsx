import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-blue-900 dark:bg-blue-950 text-white py-4 text-center">
      <div className="container mx-auto">
        <p className="text-sm">
          © {new Date().getFullYear()} سلة كلينك. جميع الحقوق محفوظة. 
          <span className="mx-2">|</span>
          <span className="text-blue-200">Saed</span>
          <span className="mx-1">®</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;