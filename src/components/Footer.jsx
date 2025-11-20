import React from 'react';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="bg-dci-darkblue text-white py-8">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <h3 className="text-xl font-bold mb-4">Dot Com Infoway</h3>
          <p>
            Leading technology solutions for businesses worldwide.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4">Useful Links</h3>
          <ul>
            <li>
              <Link to="hero" smooth={true} duration={500} className="hover:text-dci-lightblue">
                Home
              </Link>
            </li>
            <li>
              <Link to="about" smooth={true} duration={500} className="hover:text-dci-lightblue">
                About Us
              </Link>
            </li>
            <li>
              <Link to="services" smooth={true} duration={500} className="hover:text-dci-lightblue">
                Services
              </Link>
            </li>
            <li>
              <Link to="contact" smooth={true} duration={500} className="hover:text-dci-lightblue">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4">Contact Information</h3>
          <p>Email: info@dotcominfoway.com</p>
          <p>Phone: +1 123-456-7890</p>
          <p>Address: 123 Main Street, Anytown, USA</p>
        </div>
      </div>
      <div className="text-center mt-8">
        <p>&copy; {new Date().getFullYear()} Dot Com Infoway. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;