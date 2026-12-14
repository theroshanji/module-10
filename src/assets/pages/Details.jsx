import {
  Star,
  Heart,
  Bookmark,
  ArrowLeft,
  Calendar,
  Clock,
  Film,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function Details() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Hero Background */}

      <section className="relative">

        <div className="absolute inset-0">

          <img
            src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa"
            alt="Movie background"
            className="w-full h-full object-cover opacity-20"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950 to-slate-950"></div>

        </div>


        <div className="relative max-w-7xl mx-auto px-6 py-16">

          {/* Back Button */}

          <Link
            to="/search"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-white mb-12"
          >
            <ArrowLeft size={20} />
            Back to Search
          </Link>


          {/* Details Content */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">

            {/* Movie Poster */}

            <div className="md:col-span-1">

              <img
                src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564"
                alt="Movie poster"
                className="w-full max-w-sm mx-auto h-[450px] object-cover rounded-2xl shadow-2xl"
              />

            </div>


            {/* Movie Information */}

            <div className="md:col-span-2">

              <span className="inline-block bg-indigo-600/20 text-indigo-400 px-4 py-2 rounded-full text-sm mb-5">
                <Film size={15} className="inline mr-2" />
                Movie Details
              </span>

              <h1 className="text-4xl md:text-6xl font-bold mb-5">
                Interstellar
              </h1>

              <p className="text-gray-300 leading-relaxed text-lg mb-7">
                A journey beyond the stars, where humanity searches
                for a new home and discovers the power of time,
                love and exploration.
              </p>


              {/* Rating */}

              <div className="flex flex-wrap items-center gap-6 mb-8">

                <div className="flex items-center gap-2 text-yellow-400">

                  <Star size={22} className="fill-yellow-400" />

                  <span className="font-bold text-xl">8.7</span>

                </div>

                <div className="flex items-center gap-2 text-gray-300">
                  <Calendar size={19} />
                  2014
                </div>

                <div className="flex items-center gap-2 text-gray-300">
                  <Clock size={19} />
                  2h 49m
                </div>

              </div>


              {/* Genres */}

              <div className="flex flex-wrap gap-3 mb-9">

                {["Sci-Fi", "Adventure", "Drama"].map((genre) => (

                  <span
                    key={genre}
                    className="border border-slate-600 px-4 py-2 rounded-full text-sm text-gray-300"
                  >
                    {genre}
                  </span>

                ))}

              </div>


              {/* Action Buttons */}

              <div className="flex flex-wrap gap-4">

                <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl font-semibold transition">

                  <Heart size={20} />
                  Add to Favorites

                </button>

                <button className="flex items-center gap-2 border border-slate-600 hover:bg-slate-800 px-6 py-3 rounded-xl font-semibold transition">

                  <Bookmark size={20} />
                  Add to My List

                </button>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* Additional Information */}

      <section className="max-w-7xl mx-auto px-6 py-12">

        <h2 className="text-2xl font-bold mb-7">
          About This Movie
        </h2>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7">

          <p className="text-gray-300 leading-relaxed">
            Interstellar is a science fiction adventure film.
            It explores space, time, human survival and the
            relationship between family members.
          </p>

        </div>

      </section>

    </div>
  );
}