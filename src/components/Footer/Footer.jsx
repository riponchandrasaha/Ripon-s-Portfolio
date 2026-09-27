
import { FaFacebook, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";


const Footer = () => {
  // Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="container mx-auto text-center">
        {/* Name / Logo */}
        <h2 className="text-xl font-semibold text-purple-500">Ripon Chandra Saha</h2>

        {/* Navigation Links - Responsive */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            /* { name: "Experience", id: "experience" }, */
            { name: "Projects", id: "projects" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-purple-500 text-sm sm:text-base my-1 shine-effect relative inline-block px-3 py-1"
            >
              <span>{item.name}</span>
            </button>
          ))}
        </nav>


        {/* Social Media Icons - Responsive */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {[
            { icon: <FaFacebook />, link: "https://www.facebook.com/riponsahaCSE/" },
           /*  { icon: <FaX />, link: "https://twitter.com/CodingMaster6?s=09" }, */
            { icon: <FaLinkedin/>, link: "https://www.linkedin.com/in/riponchandrasaha/" },
            { icon: <FaEnvelope />, link: "mailto:riponsaha199@gmail.com" },
            { icon: <FaWhatsapp />, link: "+8801862785956" },
           /*  { icon: <FaYoutube />, link: "https://www.youtube.com/codingmasteryt" }, */
            /* { icon: <FaRegMoneyBillAlt/>, link: "https://www.youtube.com/codingmasteryt" }, */

          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-purple-500 transition-transform transform hover:scale-110 shine-effect relative inline-block p-3 rounded-full hover:bg-purple-500/20"
            >
              <span className="relative z-10">{item.icon}</span>
            </a>
          ))}
        </div>

        {/* Copyright Text */}
        <p className="text-sm text-gray-400 mt-6">
          © 2026 Ripon Chandra Saha. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
