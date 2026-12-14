import {
  Heart,
  Star,
  Film,
  BookOpen,
  Trash2,
  ArrowRight,
} from "lucide-react";

import { useState } from "react";

export default function Favourite() {

  const [activeTab, setActiveTab] = useState("all");

  // Static Favorite Movies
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
      title: "Inception",
      genre: "Sci-Fi / Thriller",
      rating: "8.8",
      image:
        "https://images.unsplash.com/photo-1462331940025-496dfbfc7564",
    },
  ];

  // Static Favorite Books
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
      title: "Beyond The Stars",
      author: "Michael Clark",
      rating: "4.7",
      color: "from-purple-600 to-pink-900",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-16">

      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}

        <div className="mb-12">

          <p className="text-indigo-400 font-semibold mb-3">
            YOUR PERSONAL COLLECTION
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            My Favorites
          </h1>

          <p className="text-gray-400">
            All your favourite movies and books in one place.
          </p>

        </div>


        {/* Collection Summary */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">

            <Heart className="text-red-400 mb-4" size={28} />

            <h2 className="text-3xl font-bold">
              04
            </h2>

            <p className="text-gray-400 mt-2">
              Total Favorites
            </p>

          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">

            <Film className="text-indigo-400 mb-4" size={28} />

            <h2 className="text-3xl font-bold">
              02
            </h2>

            <p className="text-gray-400 mt-2">
              Favorite Movies
            </p>

          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">

            <BookOpen className="text-emerald-400 mb-4" size={28} />

            <h2 className="text-3xl font-bold">
              02
            </h2>

            <p className="text-gray-400 mt-2">
              Favorite Books
            </p>

          </div>

        </div>


        {/* Tabs */}

        <div className="flex flex-wrap gap-3 mb-10">

          {[
            { label: "All Favorites", value: "all" },
            { label: "Movies", value: "movies" },
            { label: "Books", value: "books" },
          ].map((tab) => (

            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-6 py-3 rounded-xl font-semibold transition ${
                activeTab === tab.value
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-900 text-gray-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>

          ))}

        </div>


        {/* Favorite Movies */}

        {(activeTab === "all" || activeTab === "movies") && (

          <section className="mb-16">

            <h2 className="text-2xl font-bold mb-7 flex items-center gap-3">
              <Film className="text-indigo-400" />
              Favorite Movies
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

              {movies.map((movie) => (

                <div
                  key={movie.id}
                  className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-indigo-500 transition group"
                >

                  <div className="relative h-64 overflow-hidden">

                    <img
                      src={movie.image}
                      alt={movie.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />

                    <button className="absolute top-4 right-4 bg-red-500 p-2 rounded-full">
                      <Heart size={19} className="fill-white" />
                    </button>

                  </div>

                  <div className="p-5">

                    <h3 className="text-xl font-bold mb-2">
                      {movie.title}
                    </h3>

                    <p className="text-gray-400 text-sm">
                      {movie.genre}
                    </p>

                    <div className="flex items-center justify-between mt-5">

                      <span className="flex items-center gap-1 text-yellow-400">
                        <Star size={16} className="fill-yellow-400" />
                        {movie.rating}
                      </span>

                      <button className="text-red-400 hover:text-red-300">
                        <Trash2 size={19} />
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </section>

        )}


        {/* Favorite Books */}

        {(activeTab === "all" || activeTab === "books") && (

          <section>

            <h2 className="text-2xl font-bold mb-7 flex items-center gap-3">
              <BookOpen className="text-emerald-400" />
              Favorite Books
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

              {books.map((book) => (

                <div
                  key={book.id}
                  className="bg-slate-900 rounded-2xl p-5 border border-slate-800 hover:border-emerald-500 transition group"
                >

                  <div className={`h-64 rounded-xl bg-gradient-to-br ${book.color} flex flex-col items-center justify-center text-center p-5 group-hover:scale-105 transition duration-300`}>

                    <BookOpen size={55} className="mb-5 text-white/80" />

                    <h3 className="text-2xl font-bold">
                      {book.title}
                    </h3>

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

                      <button className="text-red-400 hover:text-red-300">
                        <Trash2 size={19} />
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </section>

        )}

      </div>

    </div>
  );
}