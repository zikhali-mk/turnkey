
import React from "react";
import {
  FaHammer,
  FaHardHat,
  FaDraftingCompass,
  FaPhoneAlt,
} from "react-icons/fa";
import { MdWindow, MdOutlineConstruction } from "react-icons/md";
import { GiBrickWall } from "react-icons/gi";

function Hero() {
  return (
    <div className="relative w-full min-h-screen overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/dark-bg2.jpg"
          alt="Construction Background"
          className="w-full h-full object-cover brightness-200"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 min-h-screen flex flex-col md:flex-row items-center justify-between">
        {/* Left Side */}
        <div className="w-full md:w-1/2 pt-24 md:pt-20 text-center md:text-left">
          {/* Heading */}
          <div className="mb-2 flex items-center justify-center md:justify-start">
            <div className="h-1 w-10 bg-warning mr-2"></div>
            <p className="text-warning font-semibold">
              PROFESSIONAL TURNKEY CONTRACTING SERVICES
            </p>
            <div className="h-1 w-10 bg-warning ml-2"></div>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
            Welcome to
          </h1>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-warning mb-6">
            TURNKEY CONTRACTING
          </h1>

          <p className="text-gray-300 mb-8 max-w-lg mx-auto md:mx-0">
            We provide complete construction solutions from concept to
            completion. Our skilled professionals deliver quality workmanship,
            innovative architectural designs, and reliable construction services
            for residential, commercial, and industrial projects. From securing
            land to the final finishing touches, we are committed to building
            excellence with integrity, precision, and professionalism.
          </p>

          {/* Services */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="flex items-center">
              <GiBrickWall className="text-warning mr-2" size={24} />
              <span className="text-white">Bricklaying</span>
            </div>

            <div className="flex items-center">
              <FaHammer className="text-warning mr-2" size={24} />
              <span className="text-white">Carpentry</span>
            </div>

            <div className="flex items-center">
              <MdOutlineConstruction
                className="text-warning mr-2"
                size={24}
              />
              <span className="text-white">Tiling</span>
            </div>

            <div className="flex items-center">
              <MdWindow className="text-warning mr-2" size={24} />
              <span className="text-white">Doors & Windows</span>
            </div>

            <div className="flex items-center">
              <FaHardHat className="text-warning mr-2" size={24} />
              <span className="text-white">Plastering</span>
            </div>

            <div className="flex items-center">
              <FaDraftingCompass className="text-warning mr-2" size={24} />
              <span className="text-white">Architectural Designs</span>
            </div>

            <div className="flex items-center">
              <FaHardHat className="text-warning mr-2" size={24} />
              <span className="text-white">Land Procurement</span>
            </div>

            <div className="flex items-center">
              <FaHammer className="text-warning mr-2" size={24} />
              <span className="text-white">Furnishing & Finishings</span>
            </div>
          </div>

          {/* Contact */}
          <div className="flex items-center justify-center md:justify-start mb-8">
            <FaPhoneAlt className="text-warning mr-3" size={18} />
            <span className="text-white text-lg font-semibold">
              Call Us: +263 71 884 9302
            </span>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="/#contact" className="btn btn-warning btn-lg">
              Request a Quote
            </a>

            <a href="/#services" className="btn btn-outline border-warning text-warning hover:bg-warning hover:text-black">
              View Our Services
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-1/2 mt-12 mb-8 md:mt-0 lg:mb-0 flex justify-center md:justify-end">
          <div className="relative w-full max-w-md lg:max-w-lg">
            {/* Decorative Borders */}
            <div className="absolute -top-4 -left-4 w-20 h-20 border-l-4 border-t-4 border-warning"></div>
            <div className="absolute -bottom-4 -right-4 w-20 h-20 border-r-4 border-b-4 border-warning"></div>

            {/* Image */}
            <img
              src="/site.png"
              alt="Professional Construction Team"
              className="w-full h-auto rounded-lg shadow-2xl object-cover z-20"
            />

            {/* Caption */}
            <div className="bg-warning text-black font-bold py-2 px-4 absolute -bottom-5 left-1/2 transform -translate-x-1/2 rounded-full shadow-lg whitespace-nowrap">
              Building Excellence From Foundation to Finish
            </div>
          </div>
        </div>
      </div>

      {/* Floating Decorations */}
      <div className="absolute top-28 left-10 w-20 h-20 border-2 border-warning/30 rounded-full animate-pulse hidden lg:block"></div>

      <div className="absolute bottom-20 right-10 w-12 h-12 border-2 border-warning/30 rounded-full animate-pulse hidden lg:block"></div>

      {/* Animation */}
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
    </div>
  );
}

export default Hero;

