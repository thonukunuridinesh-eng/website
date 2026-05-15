"use client";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-5 shadow-md bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 transition-colors">
      <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">JGUNI</h1>
      
      <div className="space-x-6 hidden md:flex text-gray-600 dark:text-gray-300">
        <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Home</a>
        <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Programs</a>
        <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">About</a>
        <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Contact</a>
      </div>

      {/* Grouping Toggle and Action Button */}
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          Apply Now
        </button>
      </div>
    </nav>
  );
}