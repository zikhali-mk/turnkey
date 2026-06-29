import React from "react";
import {
  FaArrowUp,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { motion } from "framer-motion";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black overflow-hidden">

      {/* Back To Top */}
      <button
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-warning text-black flex items-center justify-center shadow-xl hover:scale-110 transition-all duration-300 z-50"
      >
        <FaArrowUp />
      </button>

      {/* Decorative Elements */}
      <div className="absolute top-24 left-10 w-20 h-20 border border-warning/20 rounded-full animate-pulse hidden lg:block"></div>

      <div className="absolute bottom-20 right-10 w-12 h-12 border border-warning/20 rounded-full animate-pulse hidden lg:block"></div>

      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-warning mb-5">
              Turnkey Contracting Services
            </h2>

            <p className="text-gray-400 leading-7">
              We provide professional turnkey contracting services from
              planning and architectural design to complete construction,
              finishing and project handover. Building quality, trust and
              excellence every step of the way.
            </p>

            {/* Socials */}
            <div className="flex gap-4 mt-6">

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-warning text-black flex items-center justify-center hover:scale-110 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-warning text-black flex items-center justify-center hover:scale-110 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-warning text-black flex items-center justify-center hover:scale-110 transition"
              >
                <FaLinkedinIn />
              </a>

            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <a
                  href="#home"
                  className="text-gray-400 hover:text-warning transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="text-gray-400 hover:text-warning transition"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#services"
                  className="text-gray-400 hover:text-warning transition"
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="text-gray-400 hover:text-warning transition"
                >
                  Contact
                </a>
              </li>

            </ul>
          </motion.div>

          {/* Services - Hidden on Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="hidden md:block"
          >
            <h3 className="text-2xl font-semibold text-white mb-5">
              Our Services
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li className="hover:text-warning transition">
                Bricklaying
              </li>

              <li className="hover:text-warning transition">
                Carpentry
              </li>

              <li className="hover:text-warning transition">
                Architectural Designs
              </li>

              <li className="hover:text-warning transition">
                Tiling & Plastering
              </li>

              <li className="hover:text-warning transition">
                Doors & Windows
              </li>

              <li className="hover:text-warning transition">
                Turnkey Contracting
              </li>

            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .9 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-white mb-5">
              Contact Info
            </h3>

            <div className="space-y-5">

              <div className="flex items-start">
                <FaPhone className="text-warning mt-1 mr-4" />

                <div>
                  <h4 className="text-white font-semibold">
                    Phone
                  </h4>

                  <a
                    href="tel:0711303182"
                    className="text-gray-400 hover:text-warning transition"
                  >
                    071 130 3182
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <FaEnvelope className="text-warning mt-1 mr-4" />

                <div>
                  <h4 className="text-white font-semibold">
                    Email
                  </h4>

                  <a
                    href="mailto:Innthecarpenters@gmail.com"
                    className="text-gray-400 hover:text-warning transition"
                  >
                    Innthecarpenters@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <FaMapMarkerAlt className="text-warning mt-1 mr-4" />

                <div>
                  <h4 className="text-white font-semibold">
                    Service Area
                  </h4>

                  <p className="text-gray-400">
                    Zim / SA
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <FaClock className="text-warning mt-1 mr-4" />

                <div>
                  <h4 className="text-white font-semibold">
                    Working Hours
                  </h4>

                  <p className="text-gray-400">
                    Monday - Saturday
                  </p>

                  <p className="text-gray-400">
                    24 Hours
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-8">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-gray-500 text-center md:text-left text-sm">
              © {currentYear} Your Company Name. All Rights Reserved.
            </p>

            {/* Desktop */}
            <div className="hidden md:flex items-center gap-6 text-sm">

              <a
                href="#home"
                className="text-gray-500 hover:text-warning transition"
              >
                Home
              </a>

              <a
                href="#about"
                className="text-gray-500 hover:text-warning transition"
              >
                About
              </a>

              <a
                href="#services"
                className="text-gray-500 hover:text-warning transition"
              >
                Services
              </a>

              <a
                href="#contact"
                className="text-gray-500 hover:text-warning transition"
              >
                Contact
              </a>

            </div>

          </div>

        </div>

      </div>

      {/* Floating Animation */}
      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.08);
          }
        }

        .animate-pulse {
          animation: pulse 4s ease-in-out infinite;
        }
      `}</style>

    </footer>
  );
}

export default Footer;
