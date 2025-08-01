"use client";

import { useState } from "react";
import { Sparkles, ArrowLeft, Heart, Star } from "lucide-react";
import { Playwrite_AU_QLD } from "next/font/google";
import Link from "next/link";
import BookingModal from "@/components/BookingModal"; // Adjust path as needed

const playwrite = Playwrite_AU_QLD({
  subsets: ['latin'],
  weight: '100'
});

export default function Gallery() {
  const [showBooking, setShowBooking] = useState(false);
  
  // Placeholder data for nail designs
  const galleryItems = [
    { id: 1, title: "French Manicure Elegance", category: "Classic", likes: 24 },
    { id: 2, title: "Floral Spring Design", category: "Artistic", likes: 18 },
    { id: 3, title: "Geometric Patterns", category: "Modern", likes: 32 },
    { id: 4, title: "Pastel Ombre", category: "Trendy", likes: 27 },
    { id: 5, title: "Minimalist Chic", category: "Simple", likes: 21 },
    { id: 6, title: "Holiday Sparkle", category: "Seasonal", likes: 35 },
    { id: 7, title: "Abstract Art Nails", category: "Artistic", likes: 29 },
    { id: 8, title: "Rose Gold Glam", category: "Luxury", likes: 41 },
    { id: 9, title: "Matte Black & Gold", category: "Bold", likes: 22 },
    { id: 10, title: "Butterfly Dreams", category: "Artistic", likes: 38 },
    { id: 11, title: "Ocean Waves", category: "Nature", likes: 26 },
    { id: 12, title: "Vintage Lace", category: "Classic", likes: 31 }
  ];

  const categories = ["All", "Classic", "Artistic", "Modern", "Trendy", "Simple", "Seasonal", "Luxury", "Bold", "Nature"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-stone-50">
      {/* Header Section */}
      <section className="px-6 py-16 pt-32 text-center max-w-4xl mx-auto">
        <h1 className={`text-5xl md:text-6xl text-gray-800 mb-6 ${playwrite.className}`}>
          Our Gallery
        </h1>
        
        <div className="flex items-center justify-center mb-8">
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-32"></div>
          <Sparkles className="mx-4 text-rose-300 w-5 h-5" />
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-32"></div>
        </div>

        <p className="text-gray-500 font-light mb-12 max-w-2xl mx-auto text-lg leading-relaxed">
          Explore our collection of stunning nail artistry. Each design tells a story of creativity, 
          precision, and personalized beauty crafted with love.
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-light transition-all duration-300 ${
                category === "All" 
                  ? "bg-rose-400 text-white shadow-md" 
                  : "bg-white/70 text-gray-600 hover:bg-rose-100 hover:text-rose-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 pb-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white/70 backdrop-blur-sm rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Placeholder Image */}
              <div className="aspect-square bg-gradient-to-br from-rose-100 via-pink-50 to-purple-100 relative overflow-hidden">
                {/* Placeholder pattern */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/30 flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-rose-300" />
                  </div>
                </div>
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <Heart className="w-6 h-6 text-rose-400" />
                  </div>
                </div>

                {/* Category badge */}
                <div className="absolute top-3 left-3">
                  <span className="bg-white/80 backdrop-blur-sm text-gray-600 text-xs font-light px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className={`text-gray-700 text-lg mb-2 ${playwrite.className}`}>
                  {item.title}
                </h3>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-gray-500">
                    <Star className="w-4 h-4 fill-rose-300 text-rose-300" />
                    <span className="text-sm font-light">{item.likes} loves</span>
                  </div>
                  
                  <button className="text-rose-400 hover:text-rose-500 transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-rose-400 to-pink-400 text-white font-light px-8 py-4 rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg flex items-center gap-2 mx-auto">
            <Sparkles className="w-5 h-5" />
            Load More Designs
          </button>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="px-6 py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-3xl md:text-4xl text-gray-800 mb-6 ${playwrite.className}`}>
            Ready for Your Custom Design?
          </h2>
          
          <p className="text-gray-500 font-light mb-8 max-w-2xl mx-auto text-lg leading-relaxed">
            Book your appointment today and let's create something beautiful together. 
            Every nail tells your unique story.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <button 
              onClick={() => setShowBooking(true)}
              className="bg-gradient-to-r from-rose-400 to-pink-400 text-white font-light px-8 py-4 rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </section>

      {/* Floating Decorative Elements */}
      <div className="fixed top-20 left-10 opacity-20 pointer-events-none">
        <Sparkles className="w-6 h-6 text-rose-300 animate-pulse" />
      </div>
      <div className="fixed top-40 right-20 opacity-30 pointer-events-none" style={{animationDelay: '1s'}}>
        <Star className="w-5 h-5 text-blue-300 animate-pulse" />
      </div>
      <div className="fixed bottom-40 left-20 opacity-20 pointer-events-none" style={{animationDelay: '2s'}}>
        <Sparkles className="w-4 h-4 text-purple-300 animate-pulse" />
      </div>

      {/* Booking Modal */}
      <BookingModal isOpen={showBooking} onClose={() => setShowBooking(false)} />
    </div>
  );
}