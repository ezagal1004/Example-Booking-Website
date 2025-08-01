"use client";

import { ArrowLeft } from "lucide-react";
import { Playwrite_AU_QLD } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";

const playwrite = Playwrite_AU_QLD({
  subsets: ['latin'],
  weight: '100'
});

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const isAdminPage = pathname.startsWith('/admin');

  // Don't render navbar on admin pages
  if (isAdminPage) {
    return null;
  }

  return (
    <nav className="px-6 py-4 flex justify-between items-center backdrop-blur-sm bg-white/70 fixed top-0 left-0 right-0 z-50">
      {/* Left Side - Back button or Logo */}
      {isHomePage ? (
        <div className={`text-2xl text-gray-700 ${playwrite.className}`}>
          Joce's Home Nails
        </div>
      ) : (
        <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-rose-400 transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-light">Back to Home</span>
        </Link>
      )}

      {/* Center - Logo for non-home pages */}
      {!isHomePage && (
        <div className={`text-2xl text-gray-700 ${playwrite.className}`}>
          Joce's Home Nails
        </div>
      )}

      {/* Right Side - Navigation Links & Book Now */}
      <div className="hidden md:flex items-center space-x-8 text-gray-600 font-light">
        {isHomePage ? (
          <>
            <Link href="/services" className="hover:text-rose-400 transition-colors">Services</Link>
            <Link href="/gallery" className="hover:text-rose-400 transition-colors">Gallery</Link>
            <Link href="/contact" className="hover:text-rose-400 transition-colors">Contact</Link>
            <Link href="/contact" className="bg-gradient-to-r from-rose-400 to-pink-400 text-white font-light px-6 py-2 rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 text-sm">
              Book Now
            </Link>
          </>
        ) : (
          <>
            <Link href="/services" className="hover:text-rose-400 transition-colors">Services</Link>
            <Link href="/gallery" className="hover:text-rose-400 transition-colors">Gallery</Link>
            <Link href="/contact" className="hover:text-rose-400 transition-colors">Contact</Link>
            <Link href="/contact" className="bg-gradient-to-r from-rose-400 to-pink-400 text-white font-light px-6 py-2 rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 text-sm">
              Book Now
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}