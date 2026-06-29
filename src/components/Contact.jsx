import React, { useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import { motion } from "framer-motion";

function ContactSection() {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);
    setResult("Submitting your request...");

    const formData = new FormData(event.target);

    formData.append(
      "access_key",
      "951966d0-4c89-44d5-9994-141b01990e40"
    );

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        setResult(
          "Thank you! Your request has been submitted successfully."
        );
        event.target.reset();
      } else {
        setResult("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.log(error);
      setResult("Unable to submit your request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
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
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="h-1 w-10 bg-warning"></div>

            <p className="mx-4 text-warning font-semibold">
              CONTACT US
            </p>

            <div className="h-1 w-10 bg-warning"></div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
            Request a Free Quote
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto leading-8">
            Whether you're planning a new home, commercial building,
            renovation or complete turnkey construction project,
            we're here to help. Contact our experienced team today
            for professional advice and a free quotation.
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
            className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
          >

            <h3 className="text-3xl font-bold text-warning mb-8">
              Request Your Quote
            </h3>

            <form
              onSubmit={onSubmit}
              className="space-y-6"
            >

              {/* Name & Email */}

              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className="block text-white mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white outline-none focus:border-warning"
                  />
                </div>

                <div>
                  <label className="block text-white mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="example@email.com"
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white outline-none focus:border-warning"
                  />
                </div>

              </div>

              {/* Phone */}

              <div>
                <label className="block text-white mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="07X XXX XXXX"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white outline-none focus:border-warning"
                />
              </div>

              {/* Message */}

              <div>
                <label className="block text-white mb-2">
                  Project Details
                </label>

                <textarea
                  rows={6}
                  name="message"
                  required
                  placeholder="Tell us about your construction project, renovation, architectural design or any turnkey contracting services you require..."
                  className="w-full resize-none bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white outline-none focus:border-warning"
                ></textarea>
              </div>

              {/* Button */}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-warning w-full btn-lg"
              >
                {isSubmitting
                  ? "Submitting..."
                  : "Request Quote"}
              </button>

              {result && (
                <div
                  className={`mt-4 rounded-lg p-4 text-center ${
                    result.includes("successfully")
                      ? "bg-green-900/40 text-green-300"
                      : "bg-yellow-900/40 text-yellow-300"
                  }`}
                >
                  {result}
                </div>
              )}
            </form>

          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-warning mb-4">
                Get In Touch
              </h3>

              <p className="text-gray-300 leading-8">
                We provide reliable turnkey contracting services for residential,
                commercial and industrial projects. Whether you need architectural
                designs, land procurement, bricklaying, carpentry, tiling,
                plastering or complete construction management, our experienced
                team is ready to assist you from concept to completion.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="grid gap-6">

              {/* Phone */}
              <div className="flex items-center bg-black/40 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:border-warning transition-all duration-300">
                <div className="bg-warning/20 p-4 rounded-full mr-5">
                  <FaPhone className="text-warning text-2xl" />
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-white">
                    Call / WhatsApp
                  </h4>

                  <p className="text-gray-400">
                    Available for quotations & consultations
                  </p>
                  <div className="flex flex-col">

                  
                  <a
                    href="tel:+263 71 884 9302"
                    className="text-warning font-semibold hover:underline"
                  >
                    +263 71 884 9302
                  </a>

                  <a
                    href="tel:0711303182"
                    className="text-warning font-semibold hover:underline"
                  >
                    +263 71 130 3182
                  </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center bg-black/40 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:border-warning transition-all duration-300">
                <div className="bg-warning/20 p-4 rounded-full mr-5">
                  <FaEnvelope className="text-warning text-2xl" />
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-white">
                    Email Address
                  </h4>

                  <p className="text-gray-400">
                    Send us your project requirements
                  </p>

                  <a
                    href="mailto:Innthecarpenters@gmail.com"
                    className="text-warning font-semibold hover:underline"
                  >
                    Innthecarpenters@gmail.com
                  </a>
                </div>
              </div>

              {/* Service Area */}
              <div className="flex items-center bg-black/40 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:border-warning transition-all duration-300">
                <div className="bg-warning/20 p-4 rounded-full mr-5">
                  <FaMapMarkerAlt className="text-warning text-2xl" />
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-white">
                    Service Area
                  </h4>

                  <p className="text-gray-400">
                    Residential & Commercial Projects
                  </p>

                  <p className="text-warning font-semibold">
                    Available Upon Request
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-center bg-black/40 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:border-warning transition-all duration-300">
                <div className="bg-warning/20 p-4 rounded-full mr-5">
                  <FaClock className="text-warning text-2xl" />
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-white">
                    Business Hours
                  </h4>

                  <p className="text-gray-400">
                    Monday - Saturday
                  </p>

                  <p className="text-warning font-semibold">
                    8:00 AM - 5:00 PM
                  </p>
                </div>
              </div>

            </div>

          
          </motion.div>

        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-24 left-12 w-20 h-20 border-2 border-warning/20 rounded-full animate-pulse hidden lg:block"></div>

      <div className="absolute bottom-20 right-12 w-14 h-14 border-2 border-warning/20 rounded-full animate-pulse hidden lg:block"></div>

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

export default ContactSection;