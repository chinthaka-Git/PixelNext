"use client";
import Image from "next/image";
import { useState } from "react";

const Hero = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <section id="home" className="overflow-hidden pt-35 pb-20 md:pt-40 xl:pt-46 xl:pb-25">
        <div className="max-w-c-1390 mx-auto px-4 md:px-8 2xl:px-0">
          <div className="flex lg:items-center lg:gap-8 xl:gap-32.5">
            <div className="md:w-1/2">
              <h4 className="mb-4.5 text-lg font-medium text-black dark:text-white">
                PROFESSIONAL HOSPITALITY MANAGEMENT
              </h4>
              <h1 className="mb-5 pr-16 text-6xl font-bold text-black dark:text-white">
                Maximize Your <br></br>
                {/* <span className="before:bg-titlebg dark:before:bg-titlebgdark relative inline-block before:absolute before:bottom-2.5 before:left-0 before:-z-1 before:h-3 before:w-full"> */}
                <span className="bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-7xl text-transparent">
                  Property's
                </span>
                <br></br>
                Potential
              </h1>
              <p>
                We manage your listings on{" "}
                <span className="bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text font-bold text-transparent">
                  Airbnb, Booking.com,
                </span>{" "}
                and{" "}
                <span className="bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text font-bold text-transparent">
                  TripAdvisor.
                </span>{" "}
                Driving more bookings, higher revenue, and 5-star guest
                experiences, so you can focus on what matters most.
              </p>

              <div className="mt-10">
                <form>
                  <div className="flex flex-wrap gap-5">
                    {/* <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="text"
                      placeholder="Enter your email address"
                      className="border-stroke shadow-solid-2 focus:border-primary dark:border-strokedark dark:focus:border-primary rounded-full border px-6 py-2.5 focus:outline-hidden dark:bg-black dark:shadow-none"
                    /> */}
                    {/* <button
                      aria-label="get started button"
                      className="hover:bg-blackho dark:bg-btndark dark:hover:bg-blackho flex rounded-full bg-black px-7.5 py-2.5 text-white duration-300 ease-in-out"
                    >
                      Get Started
                      
                    </button> */}
                    <button
                      type="button"
                      onClick={() =>
                        document
                          .getElementById("consultation")
                          ?.scrollIntoView({
                            behavior: "smooth",
                          })
                      }
                      className="group relative rounded-full bg-gradient-to-r from-teal-500 to-teal-400 px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:scale-105 hover:from-teal-400 hover:to-cyan-400 hover:shadow-2xl hover:shadow-teal-500/40 sm:py-5 sm:text-lg"
                    >
                      Get Started
                      <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1">
                        →
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="animate_right hidden md:w-1/2 lg:block">
              <div className="relative 2xl:-mr-7.5">
                <Image
                  src="/images/shape/shape-01.png"
                  alt="shape"
                  width={46}
                  height={246}
                  className="absolute top-0 -left-11.5"
                />
                <Image
                  src="/images/shape/shape-02.svg"
                  alt="shape"
                  width={36.9}
                  height={36.7}
                  className="absolute right-0 bottom-0 z-10"
                />
                <Image
                  src="/images/shape/shape-03.svg"
                  alt="shape"
                  width={21.64}
                  height={21.66}
                  className="absolute -right-6.5 bottom-0 z-1"
                />
                <div className="relative aspect-[700/444] w-full">
                  <Image
                    className="object-contain opacity-100 dark:opacity-100"
                    src="/images/hero/B1.svg"
                    alt="Hero"
                    fill
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
