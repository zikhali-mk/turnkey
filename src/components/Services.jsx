
import React from "react";
import { motion } from "framer-motion";
import {
  FaHammer,
  FaHardHat,
  FaDraftingCompass,
  FaHome,
  FaBuilding,
  FaTools,
} from "react-icons/fa";

function ServicesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section
      id="services"
      className="relative py-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/dark-bg2.jpg"
          alt=""
          className="w-full h-full object-cover brightness-200"
        />
        <div className="absolute inset-0 bg-black/75"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">

        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center mb-4">
            <div className="h-1 w-10 bg-warning"></div>
            <p className="mx-4 text-warning font-semibold">
              TURNKEY CONTRACTING SERVICES
            </p>
            <div className="h-1 w-10 bg-warning"></div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
            Our Construction Services
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto leading-8">
            We offer complete turnkey contracting services for residential,
            commercial and industrial developments. From land acquisition to the
            final handover, our experienced team manages every stage of your
            project with professionalism, quality workmanship and attention to
            detail.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >

          {/* Card 1 */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl overflow-hidden bg-black/40 backdrop-blur-sm border border-white/10 group"
          >
            <div className="relative h-72 overflow-hidden">
              <img
                src="/brick.jpg"
                alt=""
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>

              <div className="absolute bottom-6 left-6">
                <div className="bg-warning/20 p-3 rounded-full w-14 h-14 flex items-center justify-center">
                  <FaBuilding className="text-warning" size={24} />
                </div>
              </div>
            </div>

            <div className="p-6">

              <h3 className="text-2xl font-bold text-warning mb-3">
                Structural Construction
              </h3>

              <p className="text-gray-300 leading-7">
                Strong and durable construction services including bricklaying,
                foundation works and structural wall construction for
                residential, commercial and industrial projects.
              </p>

            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl overflow-hidden bg-black/40 backdrop-blur-sm border border-white/10 group"
          >
            <div className="relative h-72 overflow-hidden">
              <img
                src="/fitted.jpg"
                alt=""
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>

              <div className="absolute bottom-6 left-6">
                <div className="bg-warning/20 p-3 rounded-full w-14 h-14 flex items-center justify-center">
                  <FaHammer className="text-warning" size={24} />
                </div>
              </div>
            </div>

            <div className="p-6">

              <h3 className="text-2xl font-bold text-warning mb-3">
                Carpentry & Joinery
              </h3>

              <p className="text-gray-300 leading-7">
                Expert carpentry solutions including roofing timber,
                ceiling installation, cabinetry, wooden finishes and custom
                joinery crafted to the highest standards.
              </p>

            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl overflow-hidden bg-black/40 backdrop-blur-sm border border-white/10 group"
          >
            <div className="relative h-72 overflow-hidden">
              <img
                src="/inside.jpg"
                alt=""
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>

              <div className="absolute bottom-6 left-6">
                <div className="bg-warning/20 p-3 rounded-full w-14 h-14 flex items-center justify-center">
                  <FaTools className="text-warning" size={24} />
                </div>
              </div>
            </div>

            <div className="p-6">

              <h3 className="text-2xl font-bold text-warning mb-3">
                Interior & Exterior Finishing
              </h3>

              <p className="text-gray-300 leading-7">
                Professional tiling, plastering and premium finishing services
                that enhance durability, beauty and long-lasting value for your
                property.
              </p>

            </div>
          </motion.div>
          {/* Card 4 */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl overflow-hidden bg-black/40 backdrop-blur-sm border border-white/10 group"
          >
            <div className="relative h-72 overflow-hidden">
              <img
                src="/windows.jpeg"
                alt=""
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>

              <div className="absolute bottom-6 left-6">
                <div className="bg-warning/20 p-3 rounded-full w-14 h-14 flex items-center justify-center">
                  <FaHome className="text-warning" size={24} />
                </div>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold text-warning mb-3">
                Doors, Windows & Finishings
              </h3>

              <p className="text-gray-300 leading-7">
                Supply and installation of quality doors, windows, wardrobes,
                ceilings, furnishing and complete finishing solutions that
                combine style, comfort and security.
              </p>
            </div>
          </motion.div>

          {/* Card 5 */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl overflow-hidden bg-black/40 backdrop-blur-sm border border-white/10 group"
          >
            <div className="relative h-72 overflow-hidden">
              <img
                src="/design.jpeg"
                alt=""
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>

              <div className="absolute bottom-6 left-6">
                <div className="bg-warning/20 p-3 rounded-full w-14 h-14 flex items-center justify-center">
                  <FaDraftingCompass className="text-warning" size={24} />
                </div>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold text-warning mb-3">
                Architectural Design
              </h3>

              <p className="text-gray-300 leading-7">
                Modern architectural designs, project planning, 3D concepts,
                construction drawings and professional consultation to bring
                your vision to life.
              </p>
            </div>
          </motion.div>

          {/* Card 6 */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl overflow-hidden bg-black/40 backdrop-blur-sm border border-white/10 group"
          >
            <div className="relative h-72 overflow-hidden">
              <img
                src="/project.jpeg"
                alt=""
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>

              <div className="absolute bottom-6 left-6">
                <div className="bg-warning/20 p-3 rounded-full w-14 h-14 flex items-center justify-center">
                  <FaHardHat className="text-warning" size={24} />
                </div>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold text-warning mb-3">
                Turnkey Contracting
              </h3>

              <p className="text-gray-300 leading-7">
                We manage your project from land procurement to final handover.
                One contractor, one team, one responsibility, ensuring quality,
                efficiency and peace of mind throughout construction.
              </p>
            </div>
          </motion.div>

        </motion.div>

        {/* Featured Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl overflow-hidden relative"
        >
          <img
            src="/featured.jpg"
            alt=""
            className="w-full h-[420px] object-cover"
          />

          <div className="absolute inset-0 bg-black/75"></div>

          <div className="absolute inset-0 flex flex-col justify-center max-w-3xl p-8 md:p-14">

            <span className="text-warning font-semibold uppercase tracking-widest mb-3">
              Complete Building Solutions
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Your Trusted Turnkey Construction Partner
            </h2>

            <p className="text-gray-300 leading-8 text-lg mb-8">
              We provide complete construction services including land
              procurement, architectural designs, bricklaying, carpentry,
              tiling, plastering, doors & windows installation, furnishing and
              final finishing. Our team coordinates every phase of the project
              so you receive a completed building ready for occupation.
            </p>

            <div>
              <a href="/#contact" className="btn btn-warning btn-lg">
                Request a Free Quote
              </a>
            </div>

          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .3 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready To Build Your Dream Project?
          </h3>

          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Whether you're constructing a new home, renovating an existing
            property or developing commercial infrastructure, our experienced
            team is ready to deliver quality workmanship from start to finish.
          </p>

          <button className="btn btn-warning btn-lg px-10">
            Contact Us Today
          </button>
        </motion.div>

      </div>

      {/* Decorative Circles */}
      <div className="absolute top-24 left-10 w-24 h-24 border-2 border-warning/20 rounded-full hidden lg:block animate-pulse"></div>

      <div className="absolute bottom-20 right-12 w-16 h-16 border-2 border-warning/20 rounded-full hidden lg:block animate-pulse"></div>

      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.08);
          }
        }

        .animate-pulse {
          animation: pulse 4s infinite;
        }
      `}</style>
    </section>
  );
}

export default ServicesSection;

