"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Home, Palette, Calendar, Star, Phone } from "lucide-react";
import { Playwrite_AU_QLD } from "next/font/google";
import BookingModal from "@/components/BookingModal"; // Adjust path as needed

const playwrite = Playwrite_AU_QLD({
  subsets: ['latin'],
  weight: '100'
});

export default function App() {
    const [showBooking, setShowBooking] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-stone-50">
      {/* Navigation */}
      <nav className="px-6 py-4 flex justify-between items-center">
        <div className={`text-2xl text-gray-700 ${playwrite.className}`}>
          Joce's Home Nails
        </div>
        <div className="hidden md:flex space-x-8 text-gray-600 font-light">
          <a href="#services" className="hover:text-rose-400 transition-colors">Services</a>
          <Link href="/gallery" className="hover:text-rose-400 transition-colors">Gallery</Link>
          <a href="#contact" className="hover:text-rose-400 transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center px-6 py-20 pt-32 text-center max-w-4xl mx-auto">
        {/* Main Heading */}
        <h1 className={`text-6xl md:text-7xl lg:text-8xl text-gray-800 mb-6 ${playwrite.className}`}>
          Joce's Home Nails
        </h1>
        
        {/* Decorative Element */}
        <div className="flex items-center justify-center mb-8">
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-32"></div>
          <Sparkles className="mx-4 text-rose-300 w-5 h-5" />
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-32"></div>
        </div>

        {/* Subheading */}
        <h2 className="text-xl md:text-2xl font-light text-gray-600 mb-8 max-w-2xl leading-relaxed">
          Professional nail artistry in the comfort of your home. 
          <span className={`block mt-2 text-rose-400 ${playwrite.className}`}>
            Where beauty meets convenience
          </span>
        </h2>

        {/* Description */}
        <p className="text-gray-500 font-light mb-12 max-w-xl text-lg leading-relaxed">
          Experience luxury nail treatments with personalized service, premium products, 
          and artistic designs tailored just for you.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center mb-20">
          <button 
            onClick={() => setShowBooking(true)}
            className="bg-gradient-to-r from-rose-400 to-pink-400 text-white font-light px-8 py-4 rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg flex items-center gap-2"
          >
            <Calendar className="w-5 h-5" />
            Book Appointment
          </button>
          <Link href="/gallery" className="border-2 border-gray-300 text-gray-600 font-light px-8 py-4 rounded-full hover:bg-gray-100 hover:border-rose-300 hover:text-rose-400 transition-all duration-300 text-lg flex items-center gap-2">
            <Palette className="w-5 h-5" />
            View Gallery
          </Link>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <div className="text-center bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
            <div className="bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-rose-400" />
            </div>
            <h3 className={`text-gray-700 font-light text-lg mb-2 ${playwrite.className}`}>
              Professional Quality
            </h3>
            <p className="text-gray-500 font-light text-sm">
              Salon-grade products and techniques for stunning results
            </p>
          </div>
          
          <div className="text-center bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Home className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className={`text-gray-700 font-light text-lg mb-2 ${playwrite.className}`}>
              Home Convenience
            </h3>
            <p className="text-gray-500 font-light text-sm">
              Relax in your own space while we pamper you
            </p>
          </div>
          
          <div className="text-center bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Palette className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className={`text-gray-700 font-light text-lg mb-2 ${playwrite.className}`}>
              Custom Artistry
            </h3>
            <p className="text-gray-500 font-light text-sm">
              Unique designs and colors tailored to your style
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-16 bg-white/50 backdrop-blur-sm p-6 rounded-2xl shadow-sm">
          <div className="flex items-center justify-center gap-2 text-gray-600 mb-2">
            <Phone className="w-5 h-5 text-rose-400" />
            <span className="font-light">Ready to book?</span>
          </div>
          <p className="text-gray-500 font-light text-sm">
            Call or text for your personalized nail experience
          </p>
        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <Sparkles className="w-6 h-6 text-rose-300 animate-pulse" />
        </div>
        <div className="absolute top-40 right-20 opacity-30" style={{animationDelay: '1s'}}>
          <Star className="w-5 h-5 text-blue-300 animate-pulse" />
        </div>
        <div className="absolute bottom-40 left-20 opacity-20" style={{animationDelay: '2s'}}>
          <Sparkles className="w-4 h-4 text-purple-300 animate-pulse" />
        </div>
      </main>

      {/* Booking Modal */}
      <BookingModal isOpen={showBooking} onClose={() => setShowBooking(false)} />
    </div>
  );
}