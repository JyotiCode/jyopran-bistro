"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

//unsplash-
// interface Photo {
//   id: string;
//   alt_description: string;
//   urls: {
//     regular: string;
//   };
// }

interface Photo {
  id: number;
  title: string;
  image: string;
}

export default function Gallery() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [visibleCount, setVisibleCount] = useState(6);

  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const currentIndex = selectedPhoto
    ? photos.findIndex((photo) => photo.id === selectedPhoto.id)
    : -1;

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % photos.length;
    setSelectedPhoto(photos[nextIndex]);
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + photos.length) % photos.length;
    setSelectedPhoto(photos[prevIndex]);
  };

  // const handleNext = () => {
  //   if (currentIndex < photos.length - 1) {
  //     setSelectedPhoto(photos[currentIndex + 1]);
  //   }
  // };

  // const handlePrev = () => {
  //   if (currentIndex > 0) {
  //     setSelectedPhoto(photos[currentIndex - 1]);
  //   }
  // };

  //pagination was for Unsplash.
  // const [page, setPage] = useState(1);

  //fetch for unslash
  // useEffect(() => {
  //   async function getPhotos() {
  //     const response = await fetch(
  //       `https://api.unsplash.com/search/photos?query=restaurant food&page=${page}&per_page=6&client_id=${process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY}`
  //     );

  //     const data = await response.json();

  //    //  setPhotos(data.results);
  //    setPhotos((prev) => [...prev, ...data.results]);
  //   }

  //   getPhotos();
  // }, [page]);

  useEffect(() => {
    async function getPhotos() {
      const response = await fetch("/data/gallery.json");

      const data = await response.json();

      setPhotos(data);
    }

    getPhotos();
  }, []);

  return (
    <>
      <section className="bg-[#171717] overflow-hidden  py-14 sm:py-16 lg:py-20">
        <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}

          <div className="text-center mb-12 sm:mb-14 lg:mb-16">
            <div className="flex justify-center items-center  max-w-sm mx-auto">
              <div className="w-8 sm:w-10 lg:w-12 h-px bg-yellow-500"></div>

              <p className="mx-3 sm:mx-4 text-xs sm:text-sm uppercase tracking-[2px] sm:tracking-[4px] text-yellow-500">
                Our Gallery
              </p>

              <div className="w-12 h-[1px] bg-yellow-500"></div>
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-serif text-white">
              Delicious Moment
            </h2>
          </div>

          <div className="  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 ">
            {photos.slice(0, visibleCount).map((photo) => (
              <div
                key={photo.id}
                className="group relative overflow-hidden rounded-xl cursor-pointer
          shadow-lg"
              >
                {/* <Image
              src={photo.urls.regular}
              alt={photo.alt_description || "Food"}
              width={500}
              height={500}
              className="w-full h-65 md:h-70 lg:h-75 object-cover transition duration-700 group-hover:scale-105"
            /> */}
                <Image
                  src={photo.image}
                  alt={photo.title}
                  width={500}
                  height={500}
                  className="w-full h-56 sm:h-64 md:h-72 lg:h-80 xl:h-96 object-cover transition duration-700 group-hover:scale-105"
                />
                {/* Overlay */}

                <div className="absolute inset-0 bg-black/60 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition duration-500 flex flex-col items-center justify-center">
                  {/* des for unsplash */}
                  {/* <h3 className="text-white text-2xl font-serif mb-2 text-center">
      {photo.alt_description || "Restaurant Dish"}
    </h3> */}

                  <h3 className="text-xl sm:text-2xl xl:text-3xl font-serif text-white mb-3 text-center px-4">
                    {photo.title}
                  </h3>

                  <button
                    onClick={() => setSelectedPhoto(photo)}
                    className="border border-yellow-500 px-5 sm:px-6 py-2 text-sm uppercasetracking-[2px] sm:tracking-[4px] text-yellow-500 hover:bg-yellow-500 hover:text-black transition"
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>

          {visibleCount < photos.length && (
            <div className="flex justify-center mt-16">
              <button
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="border border-yellow-500 text-yellow-500 uppercase tracking-[2px] sm:tracking-[4px] text-sm px-6 sm:px-8 py-3 sm:py-4 hover:bg-yellow-500 hover:text-black transition duration-300 "
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </section>
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative w-full max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-2 right-2 sm:-top-8 sm:right-0 rounded-full bg-black/50 p-2 transition text-white  hover:text-yellow-500"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-white hover:text-yellow-400" />
            </button>

            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2
             bg-black/60 p-3 rounded-full text-white
             hover:bg-yellow-500 hover:text-black transition
             disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <Image
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              width={1200}
              height={800}
              className="w-full max-h-[70vh] sm:max-h-[80vh] object-contain rounded-xl"
            />

            <button
              onClick={handleNext}
              disabled={currentIndex === photos.length - 1}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/60 p-3 rounded-full text-white hover:bg-yellow-500 hover:text-black transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <h3 className="mt-4 sm:mt-5 text-center text-xl sm:text-2xl font-serif text-white">
              {selectedPhoto.title}
            </h3>
          </div>
        </div>
      )}
    </>
  );
}
