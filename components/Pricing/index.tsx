"use client";
import Image from "next/image";
import SectionHeader from "../Common/SectionHeader";

const Pricing = () => {
  return (
    <>
      {/* <!-- ===== Pricing Table Start ===== --> */}
      <section className="overflow-hidden pt-15 pb-20 lg:pb-25 xl:pb-30">
        <div className="max-w-c-1315 mx-auto px-4 md:px-8 xl:px-0">
          {/* <!-- Section Title Start --> */}
          <div className="animate_top mx-auto text-center">
            <SectionHeader
              headerInfo={{
                title: `TRANSPARENT PRICING`,
                subtitle: `Choose Your Growth Plan`,
                description: `No hidden fees. Cancel anytime. Start with a free consultation.`,
              }}
            />
          </div>
          {/* <!-- Section Title End --> */}
        </div>

        <div className="relative mx-auto mt-15 max-w-[1207px] px-4 md:px-8 xl:mt-20 xl:px-0">
          <div className="absolute -bottom-15 -z-1 h-full w-full">
            <Image
              fill
              src="./images/shape/shape-dotted-light.svg"
              alt="Dotted"
              className="dark:hidden"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-7.5 lg:flex-nowrap xl:gap-12.5">
            {/* <!-- Pricing Item --> */}
            <div className="animate_top group border-stroke shadow-solid-10 dark:border-strokedark dark:bg-blacksection relative rounded-lg border bg-white p-7.5 md:w-[45%] lg:w-1/3 xl:p-12.5 dark:shadow-none">
              <h3 className="xl:text-sectiontitle3 mb-7.5 text-3xl font-bold text-black dark:text-white">
                Rs: 19,900{" "}
                <span className="text-regular text-waterloo dark:text-manatee">
                  
                </span>
              </h3>
              <h4 className="text-3xl mb-2.5 font-medium text-black dark:text-white ">
                Basic
              </h4>
              <p>
                Perfect for getting started with professional property
                management.
              </p>

              <div className="border-stroke dark:border-strokedark mt-9 border-t pt-9 pb-12.5">
                <ul>
                  <li className="dark:text-manatee mb-4 text-black last:mb-0">
                    Airbnb or Booking.com Setup
                  </li>
                  <li className="dark:text-manatee mb-4 text-black last:mb-0">
                    Monthly Performance Reports
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-80 last:mb-0">
                    Listing Optimization
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-80 last:mb-0">
                    Add business location to Google Maps
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-60 last:mb-0">
                    Setup WhatsApp Business account
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-60 last:mb-0">
                    Basic profile optimization (photos, description, contact
                    details)
                  </li>
                </ul>
              </div>

              <button
                aria-label="Get the Plan button"
                className="group/btn text-primary dark:hover:text-primary inline-flex items-center gap-2.5 font-medium transition-all duration-300 dark:text-white"
              >
                <span className="duration-300 group-hover/btn:pr-2">
                  Get the Plan
                </span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.4767 6.16701L6.00668 1.69701L7.18501 0.518677L13.6667 7.00034L7.18501 13.482L6.00668 12.3037L10.4767 7.83368H0.333344V6.16701H10.4767Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>

            {/* <!-- Pricing Item --> */}
            <div className="animate_top group border-stroke shadow-solid-10 dark:border-strokedark dark:bg-blacksection relative rounded-lg border bg-white p-7.5 md:w-[45%] lg:w-1/3 xl:p-12.5 dark:shadow-none">
              <div className="bg-primary text-metatitle absolute top-7.5 -right-3.5 -rotate-90 rounded-tl-full rounded-bl-full px-4.5 py-1.5 font-medium text-white uppercase">
                popular
              </div>

              <h3 className="xl:text-sectiontitle3 mb-7.5 text-3xl font-bold text-black dark:text-white">
                Rs: 34,990{" "}
                <span className="text-regular text-waterloo dark:text-manatee">
                  
                </span>
              </h3>
              <h4 className="text-3xl mb-2.5 font-medium text-black dark:text-white">
                Professional
              </h4>
              <p>The complete solution for serious property owners who want results.</p>

              <div className="border-stroke dark:border-strokedark mt-9 border-t pt-9 pb-12.5">
                <ul>
                  <li className="dark:text-manatee mb-4 text-black last:mb-0">
                    Create Airbnb Listing Setup
                  </li>
                  <li className="dark:text-manatee mb-4 text-black last:mb-0">
                    Create Booking.com Listing Setup
                  </li>
                  <li className="dark:text-manatee mb-4 text-black last:mb-0">
                    24/7 Guest Messaging
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-80 last:mb-0">
                    Google Maps SEO
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-80 last:mb-0">
                    Add business location to Google Maps
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-80 last:mb-0">
                    Setup WhatsApp Business account
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-70 last:mb-0">
                    Business Email setup
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-70 last:mb-0">
                    Full Social Media Suite
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-60 last:mb-0">
                    Monthly Performance Reports
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-60 last:mb-0">
                    Basic profile optimization (photos, description, contact
                    details)
                  </li>
                </ul>
              </div>

              <button
                aria-label="Get the Plan button"
                className="group/btn text-primary dark:hover:text-primary inline-flex items-center gap-2.5 font-medium transition-all duration-300 dark:text-white"
              >
                <span className="duration-300 group-hover/btn:pr-2">
                  Get the Plan
                </span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.4767 6.16701L6.00668 1.69701L7.18501 0.518677L13.6667 7.00034L7.18501 13.482L6.00668 12.3037L10.4767 7.83368H0.333344V6.16701H10.4767Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>

            {/* <!-- Pricing Item --> */}
            <div className="animate_top group border-stroke shadow-solid-10 dark:border-strokedark dark:bg-blacksection relative rounded-lg border bg-white p-7.5 md:w-[45%] lg:w-1/3 xl:p-12.5 dark:shadow-none">
              <h3 className="xl:text-sectiontitle3 mb-7.5 text-3xl font-bold text-black dark:text-white">
                Rs: 54,990{" "}
                <span className="text-regular text-waterloo dark:text-manatee">
                  
                </span>
              </h3>
              <h4 className="text-3xl mb-2.5 font-medium text-black dark:text-white">
                Elite
              </h4>
              <p>Brand Identity.</p>

              <div className="border-stroke dark:border-strokedark mt-9 border-t pt-9 pb-12.5">
                <ul>
                  <li className="dark:text-manatee mb-4 text-black last:mb-0">
                    Custom Logo design
                  </li>
                  <li className="dark:text-manatee mb-4 text-black last:mb-0">
                    Facebook & Instagram profile + cover
                  </li>
                  <li className="dark:text-manatee mb-4 text-black last:mb-0">
                    Name board design
                  </li>
                   <li className="dark:text-manatee mb-4 text-black opacity-80 last:mb-0">
                    Door tag design
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-80 last:mb-0">
                    Towel logo design
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-60 last:mb-0">
                    Plate / sticker branding
                  </li>
                  <li className="dark:text-manatee mb-4 text-black opacity-60 last:mb-0">
                    Brand color palette & font guide
                  </li>
                </ul>
              </div>

              <button
                aria-label="Get the Plan button"
                className="group/btn text-primary dark:hover:text-primary inline-flex items-center gap-2.5 font-medium transition-all duration-300 dark:text-white"
              >
                <span className="duration-300 group-hover/btn:pr-2">
                  Get the Plan
                </span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.4767 6.16701L6.00668 1.69701L7.18501 0.518677L13.6667 7.00034L7.18501 13.482L6.00668 12.3037L10.4767 7.83368H0.333344V6.16701H10.4767Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- ===== Pricing Table End ===== --> */}
    </>
  );
};

export default Pricing;
