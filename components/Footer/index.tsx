"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const Footer = () => {
  return (
    <>
      <footer className="border-stroke dark:border-strokedark dark:bg-blacksection border-t bg-white">
        <div className="max-w-c-1390 mx-auto px-4 md:px-8 2xl:px-0">
          {/* <!-- Footer Top --> */}
          <div className="py-20 lg:py-25">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
              <motion.div
                variants={{
                  hidden: {
                    opacity: 0,
                    y: -20,
                  },

                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 1, delay: 0.5 }}
                viewport={{ once: true }}
                className="animate_top w-full"
              >
                <a href="/" className="relative">
                  <Image
                    width={110}
                    height={80}
                    src="/images/logo/l-light.png"
                    alt="Logo"
                    className="dark:hidden"
                  />
                  <Image
                    width={110}
                    height={80}
                    src="/images/logo/i-dark.png"
                    alt="Logo"
                    className="hidden dark:block"
                  />
                </a>

                <p className="mt-5 mb-10">
                  Professional hospitality management for Airbnb, Booking.com,
                  and TripAdvisor property owners. We maximize your revenue so
                  you can enjoy life.
                </p>

                <p className="text-sectiontitle mb-1.5 tracking-[5px] uppercase">
                  contact
                </p>
                <a
                  
                  className="text-itemtitle font-medium text-black dark:text-white"
                >
                  +94 78 17 83 752 (WhatsApp/ Call)
                </a>
              </motion.div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <motion.div
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: -20,
                    },

                    visible: {
                      opacity: 1,
                      y: 0,
                    },
                  }}
                  initial="hidden"
                  whileInView="visible"
                  transition={{ duration: 1, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="animate_top"
                >
                  <h4 className="text-itemtitle2 mb-9 font-medium text-black dark:text-white">
                    Quick Links
                  </h4>

                  <ul>
                    <li>
                      <a
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById("home")?.scrollIntoView({
                          behavior: "smooth",
                        });
                      }}
                       
                        className="hover:text-primary mb-3 inline-block"
                      >
                        Home
                      </a>
                    </li>
                    <li>
                      <a
                       onClick={(e) => {
                        e.preventDefault();
                        document.getElementById("features")?.scrollIntoView({
                          behavior: "smooth",
                        });
                      }}
                        className="hover:text-primary mb-3 inline-block"
                      >
                        Services
                      </a>
                    </li>
                    <li>
                      <a
                        onClick={(e) => {
                        e.preventDefault();
                        document.getElementById("testimonial")?.scrollIntoView({
                          behavior: "smooth",
                        });
                      }}
                        className="hover:text-primary mb-3 inline-block"
                      >
                        Testimonials
                      </a>
                    </li>
                    <li>
                      <a
                        onClick={(e) => {
                        e.preventDefault();
                        document.getElementById("consultation")?.scrollIntoView({
                          behavior: "smooth",
                        });
                      }}
                        className="hover:text-primary mb-3 inline-block"
                      >
                        Free Consultation
                      </a>
                    </li>
                  </ul>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: -20,
                    },

                    visible: {
                      opacity: 1,
                      y: 0,
                    },
                  }}
                  initial="hidden"
                  whileInView="visible"
                  transition={{ duration: 1, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="animate_top"
                >
                  <h4 className="text-itemtitle2 mb-9 font-medium text-black dark:text-white">
                    Services
                  </h4>

                  <ul>
                    <li>
                      <a
                        
                        className="hover:text-primary mb-3 inline-block"
                      >
                        Platform Management
                      </a>
                    </li>
                    <li>
                      <a
                        
                        className="hover:text-primary mb-3 inline-block"
                      >
                       Google Maps SEO
                      </a>
                    </li>
                    <li>
                      <a
                        
                        className="hover:text-primary mb-3 inline-block"
                      >
                       Guest Messaging
                      </a>
                    </li>
                    <li>
                      <a
                        
                        className="hover:text-primary mb-3 inline-block"
                      >
                        Social Media
                      </a>
                    </li>
                    <li>
                      <a
                        
                        className="hover:text-primary mb-3 inline-block"
                      >
                        Web Design
                      </a>
                    </li>
                  </ul>
                </motion.div>

                
              </div>
            </div>
          </div>
          {/* <!-- Footer Top --> */}

          {/* <!-- Footer Bottom --> */}
          <div className="border-stroke dark:border-strokedark flex flex-col flex-wrap items-center justify-center gap-5 border-t py-7 lg:flex-row lg:justify-between lg:gap-0">
           

            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  y: -20,
                },

                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_top"
            >
              <p>
                &copy; {new Date().getFullYear()} PixelNest. All rights reserved
              </p>
            </motion.div>

           
          </div>
          {/* <!-- Footer Bottom --> */}
        </div>
      </footer>
    </>
  );
};

export default Footer;
