"use client";
import Image from "next/image";

import { useEffect, useState } from "react";

interface MenuItem {
  id: number;
  name: string;
  price: number | string;
  image: string;
  description: string;
}

export default function MenuPage() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    async function getMenu() {
      const response = await fetch("/data/menu.json");
      const data: MenuItem[] = await response.json();
      setMenu(data);
    }
    getMenu();
  }, []);

  if (menu.length === 0) {
    return (
      <section className="flex items-center justify-center min-h-[50vh] bg-[#111]">
        <p className="text-lg text-gray-400">Loading menu...</p>
      </section>
    );
  }

  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#111] overflow-hidden  ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        <div className="flex justify-center items-center max-w-sm mx-auto  ">
          <div className="w-8 sm:w-10 lg:w-12 h-px bg-yellow-500"></div>

          <p className="mx-3 sm:mx-4 text-xs sm:text-sm uppercase tracking-[2px] sm:tracking-[4px] text-yellow-500">
            Special Selection
          </p>

          <div className="w-8 sm:w-10 lg:w-12 h-px bg-yellow-500"></div>
        </div>
        <h2 className=" mt-4 text-center text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-serif text-white">
          Delicious Menu
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 mt-12 sm:mt-16 lg:mt-20 gap-y-8 sm:gap-y-10 gap-x-8 lg:gap-x-24 xl:gap-x-32 ">
          {menu.slice(0, visibleCount).map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 sm:gap-5 xl:gap-6 border-b border-gray-700 pb-6 sm:pb-8 hover:translate-x-3 transition-all duration-300 group"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={100}
                height={100}
                className="w-20 h-20 sm:w-24 xl:w-28 sm:h-24 xl:h-28 rounded-full object-cover flex-shrink-0 border-2 border-yellow-500 group-hover:scale-110 transition duration-500"
              />

              <div className="flex-1">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-white text-lg sm:text-xl lg:text-2xl xl:text-3xl hover:text-yellow-400 transition font-serif tracking-[1px] sm:tracking-[2px]">
                    {item.name}
                  </h3>
                  <span className="text-base sm:text-lg xl:text-xl font-semibold text-yellow-500 whitespace-nowrap">
                    ₹{item.price}
                  </span>
                </div>
                <p className="mt-2 text-sm sm:text-base md:text-lg leading-7 sm:leading-8  xl:text-lg text-gray-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        {visibleCount < menu.length && (
          <div className="flex justify-center mt-16">
            <button
              onClick={() => setVisibleCount((prev) => prev + 9)}
              className="border border-yellow-500 text-yellow-500 px-6 sm:px-8  py-3 sm:py-4 text-sm uppercase tracking-[2px] sm:tracking-[4px] hover:bg-yellow-500 hover:text-black transition duration-300"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
