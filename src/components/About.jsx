import React from "react";
import {
  FaHardHat,
  FaMapMarkerAlt,
  FaClock,
  FaBuilding,
  FaAward,
} from "react-icons/fa";
import { motion } from "framer-motion";

function AboutUs() {
  return (
    <section
      id="about"
      className="relative w-full py-20 md:py-28 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/dark-bg2.jpg"
          alt="Construction Site"
          className="w-full h-full object-cover brightness-200"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <div className="flex items-center justify-center mb-4">
              <div className="h-1 w-10 bg-warning"></div>
              <p className="mx-4 text-warning font-semibold">ABOUT OUR COMPANY</p>
              <div className="h-1 w-10 bg-warning"></div>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Building Dreams Into Reality
            </h2>

            <p className="text-gray-300 max-w-2xl mx-auto">
              Turnkey Construction is a professional turnkey
              contracting company dedicated to delivering high-quality
              construction services from concept to completion. We combine
              craftsmanship, innovation, and integrity to create structures that
              stand the test of time.
            </p>
          </motion.div>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative mx-auto max-w-md">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-l-4 border-t-4 border-warning"></div>

              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-4 border-b-4 border-warning"></div>

              <img
                src="teamc.jpeg"
                alt="Construction Team"
                className="w-full h-auto rounded-lg shadow-2xl object-cover"
              />

              <div className="absolute -bottom-6 -right-6 bg-warning text-black p-4 rounded-full shadow-lg">
                <FaAward size={32} />
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-warning">
              Complete Turnkey Contracting Solutions
            </h3>

            <p className="text-gray-300">
              Turnkey Construction, we specialize in delivering
              complete construction solutions tailored to the needs of
              homeowners, businesses, and property developers. From land
              procurement and architectural planning to bricklaying, carpentry,
              roofing, plastering, tiling, doors, windows, and interior
              finishing, we handle every stage of your project with exceptional
              attention to detail.
            </p>

            <p className="text-gray-300">
              Our experienced team is committed to quality workmanship, timely
              project delivery, and customer satisfaction. Whether you're
              building your dream home, renovating an existing property, or
              developing commercial infrastructure, we provide reliable,
              cost-effective, and professional construction services you can
              trust.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex items-start">
                <div className="bg-warning/20 p-3 rounded-lg mr-4">
                  <FaBuilding className="text-warning" size={24} />
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    Turnkey Contracting
                  </h4>
                  <p className="text-gray-400 text-sm">
                    Complete building solutions from start to finish.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-warning/20 p-3 rounded-lg mr-4">
                  <FaMapMarkerAlt className="text-warning" size={24} />
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    Residential & Commercial
                  </h4>
                  <p className="text-gray-400 text-sm">
                    Serving homeowners and businesses alike.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-warning/20 p-3 rounded-lg mr-4">
                  <FaHardHat className="text-warning" size={24} />
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    Skilled Professionals
                  </h4>
                  <p className="text-gray-400 text-sm">
                    Experienced builders committed to quality workmanship.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-warning/20 p-3 rounded-lg mr-4">
                  <FaClock className="text-warning" size={24} />
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    Timely Project Delivery
                  </h4>
                  <p className="text-gray-400 text-sm">
                    Projects completed efficiently without compromising quality.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6">
              <a href="/#contact" className="btn btn-warning">
                Request a Consultation
              </a>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 text-center"
        >
          <div className="bg-black/50 backdrop-blur-md p-6 rounded-lg border border-warning/20">
            <h3 className="text-4xl font-bold text-warning mb-2">100+</h3>
            <p className="text-gray-300">Projects Completed</p>
          </div>

          <div className="bg-black/50 backdrop-blur-md p-6 rounded-lg border border-warning/20">
            <h3 className="text-4xl font-bold text-warning mb-2">15+</h3>
            <p className="text-gray-300">Construction Experts</p>
          </div>

          <div className="bg-black/50 backdrop-blur-md p-6 rounded-lg border border-warning/20">
            <h3 className="text-4xl font-bold text-warning mb-2">10+</h3>
            <p className="text-gray-300">Years Combined Experience</p>
          </div>

          <div className="bg-black/50 backdrop-blur-md p-6 rounded-lg border border-warning/20">
            <h3 className="text-4xl font-bold text-warning mb-2">100%</h3>
            <p className="text-gray-300">Client Satisfaction</p>
          </div>
        </motion.div>
      </div>

      {/* Decorations */}
      <div className="absolute bottom-10 left-10 w-20 h-20 border-2 border-warning/30 rounded-full animate-pulse hidden lg:block"></div>

      <div className="absolute top-20 right-20 w-12 h-12 border-2 border-warning/30 rounded-full animate-pulse hidden lg:block"></div>

      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.5;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }

        .animate-pulse {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </section>
  );
}

export default AboutUs;

