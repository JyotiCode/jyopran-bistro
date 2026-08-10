import { UtensilsCrossed, ChefHat, Bike, HeartHandshake } from "lucide-react";

const strengths = [
  {
    title: "Fresh Food",
    description: "Prepared fresh every day using premium ingredients.",
    icon: UtensilsCrossed,
  },
  {
    title: "Skilled Chef",
    description: "Professional chefs with years of culinary experience.",
    icon: ChefHat,
  },
  {
    title: "Fast Delivery",
    description: "Hot and delicious food delivered quickly to your doorstep.",
    icon: Bike,
  },
  {
    title: "Quality Service",
    description: "Exceptional hospitality with a memorable dining experience.",
    icon: HeartHandshake,
  },
];

export default function Strengths() {
  return (
    <section className="bg-[#171717] py-14 sm:py-16 lg:py-20 overflow-hidden ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-14 lg:mb-16">
          <div className="flex justify-center items-center max-w-sm mx-auto">
            <div className="w-8 sm:w-10 lg:w-12 h-px bg-yellow-500"></div>

            <p className="mx-3 sm:mx-4 text-xs sm:text-sm uppercase tracking-[2px] sm:tracking-[4px] text-yellow-500">
              Why Choose Us
            </p>

            <div className="w-12 h-[1px] bg-yellow-500"></div>
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-serif text-white">
            Our Strength
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 xl:gap-10">
          {strengths.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-[#1f1f1f] p-6 sm:p-8 xl:p-10 rounded-xl text-center hover:-translate-y-2 hover:border hover:border-yellow-500 transition-all duration-300"
              >
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#2a2a2a] flex items-center justify-center">
                    <Icon className="text-yellow-500 w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12" />
                  </div>
                </div>

                <h3 className="text-white text-xl sm:text-2xl xl:text-3xl font-serif mb-3 sm:mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-7 sm:leading-8   xl:text-lg">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
