import { useState, useEffect } from "react";

import {
  Search,
  ArrowRight,
  Play,
  Heart,
  Star,
  BookOpen,
  Film,
  Bookmark,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// Hero Background Images
const heroImages = [
  "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
  "https://images.unsplash.com/photo-1462331940025-496dfbfc7564",
  "https://images.unsplash.com/photo-1519608487953-e999c86e7455",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
];

// Static Movie Data
const movies = [
  {
    id: 1,
    title: "Interstellar",
    genre: "Sci-Fi / Adventure",
    rating: "8.7",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
  },
  {
    id: 2,
    title: "The Dark Knight",
    genre: "Action / Drama",
    rating: "9.0",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455",
  },
  {
    id: 3,
    title: "Inception",
    genre: "Sci-Fi / Thriller",
    rating: "8.8",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564",
  },
  {
    id: 4,
    title: "The Adventure",
    genre: "Adventure / Fantasy",
    rating: "8.5",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
];

// Static Book Data
const books = [
  {
    id: 1,
    title: "The Great Adventure",
    author: "John Smith",
    rating: "4.8",
    color: "from-blue-600 to-indigo-900",
  },
  {
    id: 2,
    title: "The Hidden World",
    author: "Robert Brown",
    rating: "4.6",
    color: "from-purple-600 to-pink-900",
  },
  {
    id: 3,
    title: "Dreams & Reality",
    author: "David Miller",
    rating: "4.9",
    color: "from-orange-500 to-red-900",
  },
  {
    id: 4,
    title: "Beyond The Stars",
    author: "Michael Clark",
    rating: "4.7",
    color: "from-emerald-600 to-teal-900",
  },
];

export default function Home() {
  // Current Hero Image Index
  const [currentImage, setCurrentImage] = useState(0);

  // Next Image
  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % heroImages.length);
  };

  // Previous Image
  const prevImage = () => {
    setCurrentImage(
      (prev) => (prev - 1 + heroImages.length) % heroImages.length
    );
  };

  // Automatic Image Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [currentImage]);

  return (
    <div className="bg-slate-950 text-white">

      {/* ================= HERO SECTION ================= */}

      <section className="relative min-h-[650px] flex items-center overflow-hidden">

        {/* Background Images */}
        {heroImages.map((image, index) => (
          <img
            key={index}
            src={image}
            alt="Cinematic background"
            className={`absolute inset-0 w-full h-full object-cover
            transition-opacity duration-1000
            ${
              currentImage === index
                ? "opacity-100"
                : "opacity-0"
            }`}
          />
        ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">

          <div className="max-w-2xl">

            <span className="inline-block bg-indigo-600/30 border border-indigo-400/40 text-indigo-300 px-4 py-2 rounded-full text-sm mb-6">
              Your Entertainment Universe
            </span>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Discover Your Next
              <span className="text-indigo-400"> Favourite </span>
              Story
            </h1>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Explore movies, discover amazing books, save your
              favourites and create your own personal collection.
            </p>

            {/* Search Box */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">

              <div className="flex items-center bg-white text-gray-800 rounded-xl px-4 py-3 flex-1">

                <Search size={22} className="text-gray-500" />

                <input
                  type="text"
                  placeholder="Search movies or books..."
                  className="outline-none px-3 w-full bg-transparent"
                />

              </div>

              <button className="bg-indigo-600 hover:bg-indigo-700 px-7 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition">
                Search
                <ArrowRight size={20} />
              </button>

            </div>

            {/* Explore Button */}
            <button className="flex items-center gap-3 text-white hover:text-indigo-300 transition">

              <span className="w-12 h-12 rounded-full border border-white/50 flex items-center justify-center">
                <Play size={20} />
              </span>

              Explore Collection

            </button>

          </div>

        </div>

        {/* Previous Arrow Button */}
        <button
          onClick={prevImage}
          aria-label="Previous background image"
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20
          bg-white/20 hover:bg-white/40 backdrop-blur-md
          text-white w-11 h-11 md:w-14 md:h-14
          rounded-full flex items-center justify-center transition"
        >
          <ChevronLeft size={30} />
        </button>

        {/* Next Arrow Button */}
        <button
          onClick={nextImage}
          aria-label="Next background image"
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20
          bg-white/20 hover:bg-white/40 backdrop-blur-md
          text-white w-11 h-11 md:w-14 md:h-14
          rounded-full flex items-center justify-center transition"
        >
          <ChevronRight size={30} />
        </button>

        {/* Slider Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">

          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              aria-label={`Show background image ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300
              ${
                currentImage === index
                  ? "w-8 bg-indigo-500"
                  : "w-2 bg-white/60"
              }`}
            />
          ))}

        </div>

      </section>


      {/* ================= TRENDING MOVIES ================= */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="flex justify-between items-center mb-10">

          <div>
            <p className="text-indigo-400 font-semibold mb-2">
              WATCH SOMETHING GREAT
            </p>

            <h2 className="text-3xl md:text-4xl font-bold">
              Trending Movies
            </h2>
          </div>

          <button className="hidden sm:flex items-center gap-2 text-indigo-400 hover:text-indigo-300">
            View All
            <ArrowRight size={20} />
          </button>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {movies.map((movie) => (

            <div
              key={movie.id}
              className="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-indigo-500 transition"
            >

              <div className="relative h-64 overflow-hidden">

                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />

                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition"></div>

                <button className="absolute top-4 right-4 bg-black/50 p-2 rounded-full hover:bg-red-500 transition">
                  <Heart size={19} />
                </button>

                <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-black/70 px-3 py-1 rounded-full">
                  <Star size={15} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm">{movie.rating}</span>
                </div>

              </div>

              <div className="p-5">

                <h3 className="text-xl font-bold mb-2">
                  {movie.title}
                </h3>

                <p className="text-gray-400 text-sm">
                  {movie.genre}
                </p>

                <button className="mt-5 w-full border border-indigo-500 text-indigo-400 hover:bg-indigo-600 hover:text-white py-2 rounded-lg transition">
                  View Details
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ================= POPULAR BOOKS ================= */}

      <section className="bg-slate-900/70 py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="flex justify-between items-center mb-10">

            <div>
              <p className="text-indigo-400 font-semibold mb-2">
                READ SOMETHING NEW
              </p>

              <h2 className="text-3xl md:text-4xl font-bold">
                Popular Books
              </h2>
            </div>

            <button className="hidden sm:flex items-center gap-2 text-indigo-400 hover:text-indigo-300">
              View All
              <ArrowRight size={20} />
            </button>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {books.map((book) => (

              <div
                key={book.id}
                className="bg-slate-950 rounded-2xl p-5 border border-slate-800 hover:border-indigo-500 transition group"
              >

                {/* Book Cover */}
                <div className={`h-64 rounded-xl bg-gradient-to-br ${book.color} flex flex-col items-center justify-center text-center p-5 group-hover:scale-105 transition duration-300`}>

                  <BookOpen size={55} className="mb-5 text-white/80" />

                  <h3 className="text-2xl font-bold">
                    {book.title}
                  </h3>

                  <p className="text-sm text-white/70 mt-3">
                    A Great Story
                  </p>

                </div>

                <div className="mt-5">

                  <h3 className="font-bold text-lg">
                    {book.title}
                  </h3>

                  <p className="text-gray-400 text-sm mt-1">
                    By {book.author}
                  </p>

                  <div className="flex justify-between items-center mt-4">

                    <span className="flex items-center gap-1 text-yellow-400">
                      <Star size={16} className="fill-yellow-400" />
                      {book.rating}
                    </span>

                    <button className="text-indigo-400 hover:text-indigo-300">
                      <Bookmark size={21} />
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ================= EXPLORE CATEGORIES ================= */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-12">

          <p className="text-indigo-400 font-semibold mb-2">
            FIND YOUR INTEREST
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Explore Categories
          </h2>

          <p className="text-gray-400 mt-4">
            Discover something interesting from our collections.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">

          <div className="bg-gradient-to-r from-indigo-700 to-purple-800 p-8 rounded-2xl flex items-center justify-between">

            <div>
              <Film size={40} className="mb-5" />

              <h3 className="text-2xl font-bold">
                Movies
              </h3>

              <p className="text-indigo-100 mt-2">
                Discover amazing movies.
              </p>
            </div>

            <ArrowRight size={30} />

          </div>

          <div className="bg-gradient-to-r from-emerald-700 to-teal-800 p-8 rounded-2xl flex items-center justify-between">

            <div>
              <BookOpen size={40} className="mb-5" />

              <h3 className="text-2xl font-bold">
                Books
              </h3>

              <p className="text-emerald-100 mt-2">
                Explore wonderful books.
              </p>
            </div>

            <ArrowRight size={30} />

          </div>

        </div>

      </section>


      {/* ================= WHY CHOOSE CINEBOOK ================= */}

      <section className="bg-indigo-950/50 py-20">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <Bookmark size={45} className="mx-auto text-indigo-400 mb-6" />

          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Your Personal Entertainment Tracker
          </h2>

          <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Keep track of your favourite movies and books.
            Create your personal lists, save your discoveries
            and organize everything in one place.
          </p>

          <button className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-xl font-semibold inline-flex items-center gap-2 transition">
            Get Started
            <ArrowRight size={20} />
          </button>

        </div>

      </section>

    </div>
  );
}