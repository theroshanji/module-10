import {
  Plus,
  Film,
  BookOpen,
  Star,
  MoreVertical,
  Play,
  Clock,
  CheckCircle,
} from "lucide-react";

import { useState } from "react";

export default function List() {

  const [activeTab, setActiveTab] = useState("all");

  // Static Movie Lists
  const movieLists = [
    {
      id: 1,
      title: "Watch Later",
      description: "Movies I want to watch soon.",
      count: 12,
      icon: Clock,
      color: "text-blue-400",
    },
    {
      id: 2,
      title: "Currently Watching",
      description: "Movies I am watching right now.",
      count: 3,
      icon: Play,
      color: "text-yellow-400",
    },
    {
      id: 3,
      title: "Completed Movies",
      description: "Movies I have already watched.",
      count: 25,
      icon: CheckCircle,
      color: "text-green-400",
    },
  ];

  // Static Book Lists
  const bookLists = [
    {
      id: 1,
      title: "Want to Read",
      description: "Books I want to read next.",
      count: 8,
      icon: Clock,
      color: "text-purple-400",
    },
    {
      id: 2,
      title: "Currently Reading",
      description: "Books I am reading right now.",
      count: 2,
      icon: BookOpen,
      color: "text-yellow-400",
    },
    {
      id: 3,
      title: "Completed Books",
      description: "Books I have finished reading.",
      count: 15,
      icon: CheckCircle,
      color: "text-green-400",
    },
  ];

  // Reusable List Card
  const ListCard = ({ list, type }) => {

    const Icon = list.icon;

    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500 transition">

        <div className="flex justify-between items-start mb-6">

          <div className={`p-3 bg-slate-800 rounded-xl ${list.color}`}>
            <Icon size={25} />
          </div>

          <button className="text-gray-400 hover:text-white">
            <MoreVertical size={22} />
          </button>

        </div>

        <h3 className="text-xl font-bold mb-2">
          {list.title}
        </h3>

        <p className="text-gray-400 text-sm mb-6">
          {list.description}
        </p>

        <div className="flex justify-between items-center border-t border-slate-800 pt-4">

          <span className="text-gray-400 text-sm">
            {list.count} {type}
          </span>

          <button className="text-indigo-400 flex items-center gap-2 text-sm hover:text-indigo-300">
            View List
            <Plus size={16} />
          </button>

        </div>

      </div>
    );
  };


  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-16">

      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-12">

          <div>

            <p className="text-indigo-400 font-semibold mb-3">
              ORGANIZE YOUR COLLECTION
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              My Lists
            </h1>

            <p className="text-gray-400">
              Keep your movies and books organized in one place.
            </p>

          </div>

          <button className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl font-semibold transition">

            <Plus size={20} />
            Create New List

          </button>

        </div>


        {/* Summary Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">

            <Film className="text-indigo-400 mb-4" size={28} />

            <h2 className="text-3xl font-bold">
              40
            </h2>

            <p className="text-gray-400 mt-2">
              Movies in Lists
            </p>

          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">

            <BookOpen className="text-emerald-400 mb-4" size={28} />

            <h2 className="text-3xl font-bold">
              25
            </h2>

            <p className="text-gray-400 mt-2">
              Books in Lists
            </p>

          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">

            <Star className="text-yellow-400 mb-4" size={28} />

            <h2 className="text-3xl font-bold">
              06
            </h2>

            <p className="text-gray-400 mt-2">
              Total Lists
            </p>

          </div>

        </div>


        {/* Tabs */}

        <div className="flex flex-wrap gap-3 mb-10">

          {[
            { label: "All Lists", value: "all" },
            { label: "Movie Lists", value: "movies" },
            { label: "Book Lists", value: "books" },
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


        {/* Movie Lists */}

        {(activeTab === "all" || activeTab === "movies") && (

          <section className="mb-16">

            <h2 className="text-2xl font-bold mb-7 flex items-center gap-3">
              <Film className="text-indigo-400" />
              Movie Collections
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {movieLists.map((list) => (

                <ListCard
                  key={list.id}
                  list={list}
                  type="Movies"
                />

              ))}

            </div>

          </section>

        )}


        {/* Book Lists */}

        {(activeTab === "all" || activeTab === "books") && (

          <section>

            <h2 className="text-2xl font-bold mb-7 flex items-center gap-3">
              <BookOpen className="text-emerald-400" />
              Book Collections
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {bookLists.map((list) => (

                <ListCard
                  key={list.id}
                  list={list}
                  type="Books"
                />

              ))}

            </div>

          </section>

        )}

      </div>

    </div>
  );
}