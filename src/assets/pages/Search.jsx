import { useState } from "react";

import {
  Search as SearchIcon,
  Film,
  BookOpen,
  SlidersHorizontal,
  Star,
} from "lucide-react";

export default function Search() {

  const [activeTab, setActiveTab] = useState("movies");

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-16">

      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}

        <div className="text-center mb-12">

          <p className="text-indigo-400 font-semibold mb-3">
            DISCOVER SOMETHING NEW
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Search & Explore
          </h1>

          <p className="text-gray-400">
            Find your favourite movies and books in one place.
          </p>

        </div>


        {/* Search Tabs */}

        <div className="flex justify-center gap-4 mb-8">

          <button
            onClick={() => setActiveTab("movies")}
            className={`flex items-center gap-2 px-7 py-3 rounded-xl font-semibold transition ${
              activeTab === "movies"
                ? "bg-indigo-600 text-white"
                : "bg-slate-900 text-gray-400 hover:text-white"
            }`}
          >
            <Film size={20} />
            Movies
          </button>

          <button
            onClick={() => setActiveTab("books")}
            className={`flex items-center gap-2 px-7 py-3 rounded-xl font-semibold transition ${
              activeTab === "books"
                ? "bg-indigo-600 text-white"
                : "bg-slate-900 text-gray-400 hover:text-white"
            }`}
          >
            <BookOpen size={20} />
            Books
          </button>

        </div>


        {/* Search Input */}

        <div className="max-w-3xl mx-auto mb-12">

          <div className="flex items-center bg-slate-900 border border-slate-700 rounded-2xl p-2">

            <SearchIcon className="text-gray-400 ml-3" size={22} />

            <input
              type="text"
              placeholder={
                activeTab === "movies"
                  ? "Search movies..."
                  : "Search books..."
              }
              className="flex-1 bg-transparent outline-none px-4 py-3 text-white"
            />

            <button className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl font-semibold transition">
              Search
            </button>

          </div>

        </div>


        {/* Filters */}

        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

          <h2 className="text-2xl font-bold">
            {activeTab === "movies"
              ? "Explore Movies"
              : "Explore Books"}
          </h2>

          <button className="flex items-center gap-2 bg-slate-900 border border-slate-700 px-5 py-3 rounded-xl text-gray-300">
            <SlidersHorizontal size={18} />
            Filters
          </button>

        </div>


        {/* Demo Results */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {[1, 2, 3, 4].map((item) => (

            <div
              key={item}
              className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-indigo-500 transition group"
            >

              <div className="h-64 bg-gradient-to-br from-indigo-700 to-purple-950 flex items-center justify-center">

                {activeTab === "movies" ? (
                  <Film size={65} className="text-white/70" />
                ) : (
                  <BookOpen size={65} className="text-white/70" />
                )}

              </div>

              <div className="p-5">

                <h3 className="text-xl font-bold mb-2">
                  {activeTab === "movies"
                    ? `Movie Title ${item}`
                    : `Book Title ${item}`}
                </h3>

                <p className="text-gray-400 text-sm">
                  {activeTab === "movies"
                    ? "Action / Adventure"
                    : "Author Name"}
                </p>

                <div className="flex items-center gap-2 mt-4 text-yellow-400">

                  <Star size={17} className="fill-yellow-400" />

                  <span>4.8</span>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}