"use client"
import Link from "next/link";
import { useState,useEffect } from "react";
import Image from "next/image";

interface Settings {
  restaurantName: string;
  tagline: string;
  heroDescription: string;
}

export default function Hero() {

  

   const [settings, setSettings] = useState<Settings>({
    restaurantName: "",
    tagline: "",
    heroDescription: "",
  }); 

  useEffect(() => {
  fetch("/data/settings.json")
    .then((res) => res.json())
    .then((data) => setSettings(data));
}, []);
  return (
    <section className="relative  overflow-hidden bg-cover bg-center 
    py-20 md:py-30 lg:py-40   min-h-[85vh]
sm:min-h-[80vh]
md:min-h-[90vh]  lg:min-h-[35vh] xl:min-h-[40vh]
    flex
    items-center
    justify-center  ">
      {/* min-h-[85vh] sm:min-h-[75vh] md:min-h-[90vh]  lg:min-h-[35vh]
     */}

    {/* style={{ backgroundImage: "url('/hero.jpg')" }}  */}
      

     {/* background image */}

     {/* <div className="absolute inset-0 bg-cover bg-center bg-no-repeat " style={{backgroundImage:"url('/Res-slider-1.jpg')"}}/> */}
     <Image
  src="/Res-slider-1.jpg"
  alt="JyoPran Bistro Hero"
  fill
  priority
  fetchPriority="high"
  quality={75}
  sizes="100vw"
  className="object-cover"
/>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gray/70"></div>

      {/* Content */}
      <div className="relative z-10 flex  items-center justify-center px-4 sm:px-6 lg:px-8 text-center max-w-6xl mx-auto 
      ">
        {/* pt-24 sm:pt-28 lg:pt-36   */}
      <div className="max-w-4xl mx-auto">
          <p className="mb-4 text-[11px] sm:text-xs md:text-sm uppercase tracking-[2px]
sm:tracking-[4px]
lg:tracking-[6px] text-yellow-500
          ">Welcome to {settings.restaurantName}</p>

           <h1 className="font-serif text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight">
        
             {settings.tagline}
          </h1>

           <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-gray-300">
            
              {settings.heroDescription}
          </p>

          <div className="mt-8  sm:mt-10 flex justify-center">
                <Link
              href="/menu"
              className=" inline-flex
items-center
justify-center px-6
sm:px-8
py-3
sm:py-4 text-xs
sm:text-sm uppercase tracking-[2px]
sm:tracking-[4px] font-semibold   border border-yellow-500 text-yellow-400
transition-all
duration-300
hover:-translate-y-1
hover:bg-yellow-500
hover:text-black"
            >
              View Menu
            </Link>

             
          </div>


      </div>

     


     </div>

    
    
    </section>
  );
}

