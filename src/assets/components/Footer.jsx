import React from 'react'

export default function Footer() {
  return (
    <>
    <footer className="bg-slate-900 text-gray-300 mt-16">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* About */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              <span className="text-purple-500">Cine</span>Book
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              Discover your favorite movies and books.
              Track your collection, save favorites and
              explore something new every day.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a href="/" className="hover:text-purple-400">
                  Home
                </a>
              </li>

              <li>
                <a href="/search" className="hover:text-purple-400">
                  Search
                </a>
              </li>

              <li>
                <a href="/favorites" className="hover:text-purple-400">
                  Favorites
                </a>
              </li>

              <li>
                <a href="/lists" className="hover:text-purple-400">
                  My Lists
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Categories
            </h3>

            <ul className="space-y-3 text-sm">
              <li>Trending Movies</li>
              <li>Popular Movies</li>
              <li>Popular Books</li>
              <li>Top Rated</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Stay Connected
            </h3>

            <p className="text-sm text-gray-400 mb-4">
              Explore, discover and enjoy your favorite content.
            </p>

            <div className="flex gap-3">
              <a href="#" className="bg-slate-800 px-4 py-2 rounded-lg hover:bg-purple-600">
                Instagram
              </a>

              <a href="#" className="bg-slate-800 px-4 py-2 rounded-lg hover:bg-purple-600">
                Facebook
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-700 mt-10 pt-6 text-center">

          <p className="text-sm text-gray-400">
            © 2026 CineBook. All Rights Reserved.
          </p>

          <p className="text-xs text-gray-500 mt-2">
            Made for Movie and Book Lovers.
          </p>

        </div>

      </div>

    </footer>
    </>
  )
}
