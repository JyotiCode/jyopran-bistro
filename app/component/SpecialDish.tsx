"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";

interface SpecialDishData {
  id: number;
  sectionTitle: string;
  priceLabel: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  image: string;
  rating: number;
}

export default function SpecialDish() {
  const [dish, setDish] = useState<SpecialDishData | null>(null);

  useEffect(() => {
    async function getDish() {
      const response = await fetch("/api/special-dish");
      const data: SpecialDishData = await response.json();

      setDish(data);
    }

    getDish();
  }, []);

  if (!dish) {
    return (
      <section className="flex items-center justify-center min-h-[50vh] bg-[#111] text-white">
        Loading special dish...
      </section>
    );
  }

  return (
    <section className=" bg-[#111] overflow-hidden py-14 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}

        <div className="text-center mb-12 sm:mb-14 lg:mb-16">
          <div className="flex justify-center items-center  max-w-sm mx-auto">
            <div className="w-8 sm:w-10 lg:w-12 h-px bg-yellow-500"></div>

            <p className="mx-3 sm:mx-4 text-xs sm:text-sm uppercase tracking-[2px] sm:tracking-[4px] text-yellow-500">
              {dish.subtitle}
            </p>

            <div className="w-12 h-[1px] bg-yellow-500"></div>
          </div>

          <h2 className="mt-4 text-center text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-serif text-white">
            {dish.sectionTitle}
          </h2>
        </div>

        {/* content */}

        <div className="flex flex-col lg:flex-row items-center gap-10 md:gap-14 lg:gap- xl:gap-24">
          {/* Left Image */}

          <div className="w-full lg:w-1/2 overflow-hidden rounded-xl group">
            <Image
              src={dish.image}
              alt={dish.title}
              width={600}
              height={700}
              className="w-full h-auto  object-cover transition duration-700 group-hover:scale-110"
            />
          </div>

          {/* Right Content */}

          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="mt-6 lg:mt-7 text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-serif text-yellow-300 leading-tight">
              {dish.title}
            </h2>

            {/* Stars */}

            <div className="flex justify-center lg:justify-start gap-1 mt-5 sm:mt-6">
              {Array.from({ length: dish.rating }).map((_, index) => (
                <Star
                  key={index}
                  className="w-4 h-4 sm:w-5 sm:h-5 xl:w-6 xl:h-6 text-yellow-500 fill-yellow-500"
                />
              ))}
            </div>

            <p className="mt-6 sm:mt-8 text-sm sm:text-base md:text-lg leading-7 sm:leading-8  xl:text-lg text-gray-300">
              {dish.description}
            </p>

            {/* Price */}

            <div className="mt-8 lg:mt-10">
              <span className="text-gray-400 text-base sm:text-lg">
                {dish.priceLabel}
              </span>

              <h3 className="mt-2 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-yellow-500">
                ₹ {dish.price}
              </h3>
            </div>

            {/* Buttons */}

            <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row justify-center lg:justify-start gap-4 sm:gap-5">
              <Link
                href="/reservation"
                className="bg-yellow-500 text-black px-6 sm:px-8 xl:px-10 text-sm xl:text-base py-3 sm:py-4 uppercase tracking-[2px] sm:tracking-[4px] hover:bg-yellow-400 transition text-center"
              >
                Book A Table
              </Link>

              <Link
                href="/menu"
                className="border border-yellow-500 text-yellow-500 px-6 sm:px-8 py-3 sm:py-4 text-sm uppercase tracking-[2px] sm:tracking-[4px] hover:bg-yellow-500 hover:text-black transition text-center"
              >
                View Menu
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
