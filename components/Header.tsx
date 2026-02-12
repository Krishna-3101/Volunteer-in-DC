"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Search } from "@/components/icons";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="glass sticky top-0 z-50 border-b border-white/20 backdrop-blur-xl shadow-lg">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-1.5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
              <Heart className="w-5 h-5 text-white" fill={true} />
            </div>
            <span className="text-2xl font-bold gradient-text">
              Volunteer Match DC
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/match"
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                pathname === "/match"
                  ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/50"
                  : "text-slate-700 hover:bg-white/60 hover:text-blue-600"
              }`}
            >
              Find Match
            </Link>
            <Link
              href="/opportunities"
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                pathname === "/opportunities"
                  ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/50"
                  : "text-slate-700 hover:bg-white/60 hover:text-blue-600"
              }`}
            >
              <Search className="w-4 h-4" />
              Browse
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
