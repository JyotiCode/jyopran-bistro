"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "Do I need a reservation?",
    answer:
      "Reservations are recommended, especially on weekends. You can easily book a table online through our website.",
  },
  {
    question: "What cuisines do you serve?",
    answer:
      "We serve Indian, Chinese, and Continental cuisine prepared with fresh ingredients.",
  },
  {
    question: "What are your opening hours?",
    answer: "We are open daily from 10:00 AM to 11:00 PM.",
  },
  {
    question: "Where is JyoPran Bistro located?",
    answer: "JyoPran Bistro is located in Patna, Bihar.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[#171717]  overflow-hidden py-14 sm:py-16 lg:py-20">
      <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        <div className="text-center mb-12 sm:mb-14 lg:mb-16">
          <div className="flex justify-center items-center  max-w-sm mx-auto">
            <div className="w-8 sm:w-10 lg:w-12 h-px bg-yellow-500"></div>

            <p className="mx-3 sm:mx-4 text-xs sm:text-sm uppercase tracking-[2px] sm:tracking-[4px] text-yellow-500">
              Have Questions?
            </p>

            <div className="w-12 h-[1px] bg-yellow-500"></div>
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-serif text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-4xl mx-auto mt-8 sm:mt-10 lg:mt-12">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-gray-700 py-5 sm:py-6 xl:py-7"
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex items-center justify-between gap-4 text-left py-1 transition-colors duration-300 hover:text-yellow-400"
              >
                <span className="flex-1 text-base sm:text-lg xl:text-xl font-semibold text-white transition-colors duration-300">
                  {faq.question}
                </span>

                {open === index ? (
                  <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 transition-transform duration-300 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 transition-transform duration-300 flex-shrink-0" />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out
    ${
      open === index ? "max-h-40 opacity-100 mt-3 sm:mt-4" : "max-h-0 opacity-0"
    }`}
              >
                <p
                  className="text-gray-300 text-sm sm:text-base md:text-lg leading-7 sm:leading-8  xl:text-lg pb-1"
                >
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
