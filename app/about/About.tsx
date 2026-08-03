"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Settings {
  restaurantName: string;
  aboutTitle: string;
  aboutDescription: string;
  establishedYear: string;
  phone: string;
}

// interface AboutProps {
//   className?: string;
// }

export default function About(
  // { className = "" }: AboutProps
) {
  //  throw new Error("Testing Error Page");
  const [settings, setSettings] = useState<Settings>({
    restaurantName: "",
    aboutTitle: "",
    aboutDescription: "",
    establishedYear: "",
    phone: "",
  });

  useEffect(() => {
    fetch("/data/settings.json")
      .then((res) => res.json())
      .then((data) => setSettings(data));
  }, []);

  return (
    
    <section
      id="about"
      className=" py-14 sm:py-16 lg:py-20 bg-[#171717] overflow-hidden" 
    >
       {/* ${className || "bg-[#161718]"}`} */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}

        <div className="text-center">
          <div className="flex justify-center items-center max-w-sm mx-auto ">
            <div className=" w-8 sm:w-10 lg:w-12 h-px bg-yellow-500"></div>

            <p className="uppercase tracking-[2px] sm:tracking-[3px] lg:tracking-[4px]
            text-xs sm:text-sm text-yellow-500 mx-3 sm:mx-4">
              Our Story
            </p>

            <div className=" w-12 h-[1px] bg-yellow-500"></div>
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-5xl
          xl:text-6xl font-serif text-white mt-4 ">
            {settings.aboutTitle}
          </h2>
        </div>

        {/* Content */}

        <div className="grid grid-cols-1 lg:grid-cols-2
gap-10 md:gap-14 lg:gap-20 xl:gap-24
items-center
mt-12 md:mt-16 lg:mt-20 ">
          {/* Image */}

          <div className="relative">
            <Image
              src="/about-banner.png"
              alt="Restaurant Banner"
              width={550}
              height={650}
              quality={75}
              className="w-full h-auto rounded-md object-cover"
            />
            {/* Since Badge */}

            <div className="absolute -bottom-4 -right-4 sm:-bottom-6
sm:-right-6
lg:-bottom-8
lg:-right-8 w-20
h-20
sm:w-24
sm:h-24
lg:w-32
lg:h-32 xl:w-36 xl:h-36 bg-yellow-500 rounded-full flex item-center justify-center">
              <div className="text-center">
                {/* <h3 className="text-lg sm:text-2xl lg:text-3xl font-bold mt-10">
                  {" "}
                  {settings.establishedYear}
                </h3> */}

                <p className="text-[10px] sm:text-xs lg:text-sm mt-8">Since</p>
                <h3 className="text-lg sm:text-2xl lg:text-3xl font-bold ">
                  {" "}
                  {settings.establishedYear}
                </h3>
              </div>
            </div>
          </div>

          {/* Right */}
          <div>
            <p className="text-gray-400 text-base
sm:text-lg xl:text-xl
leading-7
sm:leading-8
text-center
lg:text-left ">
              {settings.aboutDescription}
            </p>
            <div className="mt-8 lg:mt-10 text-center lg:text-left">
              <p className="uppercase text-yellow-500 tracking-[2px]sm:tracking-[4px]
text-xs
sm:text-sm">
                Book Through Call
              </p>

              <h3 className="text-white text-xl xl:text-2xl mt-2">{settings.phone}</h3>
            </div>
            <div className="flex justify-center mt-16">
            <Link
              href="/about"
              aria-label="Read more about JyoPran Bistro"
              className="border border-yellow-500 text-yellow-500 px-6
sm:px-8 py-4 py-3
sm:py-4 xl:px-10
text-sm uppercase tracking-[2px]
sm:tracking-[4px] hover:bg-yellow-500 hover:text-black transition duration-300"
            >
              Explore Our Story
            </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
