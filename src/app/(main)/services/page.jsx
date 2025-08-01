"use client";

import { useState } from "react";
import { Sparkles, ArrowLeft, Clock, DollarSign, Star, Palette, Scissors, Heart, Phone, Calendar } from "lucide-react";
import { Playwrite_AU_QLD } from "next/font/google";
import Link from "next/link";
import BookingModal from "@/components/BookingModal"; // Adjust path as needed

const playwrite = Playwrite_AU_QLD({
  subsets: ['latin'],
  weight: '100'
});

export default function Services() {
  const [showBooking, setShowBooking] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState(null);
  
  const handleBookService = (service) => {
    setSelectedServiceForBooking(service);
    setShowBooking(true);
  };

  const handleGeneralBooking = () => {
    setSelectedServiceForBooking(null);
    setShowBooking(true);
  };

  const handleCloseBooking = () => {
    setShowBooking(false);
    setSelectedServiceForBooking(null);
  };
  
  // Services data
  const services = [
    {
      id: 1,
      name: "Classic Manicure",
      description: "Essential nail care with shape, cuticle care, and polish application",
      duration: "45 min",
      price: "$35",
      features: ["Nail shaping", "Cuticle care", "Hand massage", "Base & top coat", "Polish application"],
      icon: Scissors,
      color: "rose"
    },
    {
      id: 2,
      name: "Gel Manicure",
      description: "Long-lasting gel polish that stays chip-free for weeks",
      duration: "60 min",
      price: "$45",
      features: ["Nail preparation", "Gel base coat", "2 gel color coats", "Top coat", "UV/LED curing"],
      icon: Star,
      color: "blue"
    },
    {
      id: 3,
      name: "French Manicure",
      description: "Timeless elegance with classic French tips",
      duration: "50 min",
      price: "$40",
      features: ["Nail shaping", "Cuticle care", "French tip application", "High-gloss finish", "Hand care"],
      icon: Heart,
      color: "purple"
    },
    {
      id: 4,
      name: "Nail Art Design",
      description: "Custom artistic designs tailored to your style",
      duration: "75 min",
      price: "$55+",
      features: ["Design consultation", "Custom artwork", "Premium materials", "Detailed finishing", "Photo session"],
      icon: Palette,
      color: "green"
    },
    {
      id: 5,
      name: "Pedicure",
      description: "Complete foot care with relaxing treatment",
      duration: "60 min",
      price: "$50",
      features: ["Foot soak", "Callus removal", "Nail trimming", "Moisturizing", "Polish application"],
      icon: Sparkles,
      color: "pink"
    },
    {
      id: 6,
      name: "Express Service",
      description: "Quick touch-up for busy schedules",
      duration: "30 min",
      price: "$25",
      features: ["Shape & file", "Quick cuticle care", "Polish application", "Fast-dry finish"],
      icon: Clock,
      color: "orange"
    }
  ];

  const addOns = [
    { name: "Hand Massage", price: "+$10", duration: "10 min" },
    { name: "Nail Strengthening Treatment", price: "+$8", duration: "5 min" },
    { name: "Cuticle Oil Treatment", price: "+$5", duration: "5 min" },
    { name: "Extra Nail Art", price: "+$15", duration: "15 min" }
  ];

  const getColorClasses = (color) => {
    const colors = {
      rose: "bg-rose-100 text-rose-400",
      blue: "bg-blue-100 text-blue-400",
      purple: "bg-purple-100 text-purple-400",
      green: "bg-green-100 text-green-400",
      pink: "bg-pink-100 text-pink-400",
      orange: "bg-orange-100 text-orange-400"
    };
    return colors[color] || colors.rose;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-stone-50">
      {/* Header Section */}
      <section className="px-6 py-16 pt-32 text-center max-w-4xl mx-auto">
        <h1 className={`text-5xl md:text-6xl text-gray-800 mb-6 ${playwrite.className}`}>
          Our Services
        </h1>
        
        <div className="flex items-center justify-center mb-8">
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-32"></div>
          <Sparkles className="mx-4 text-rose-300 w-5 h-5" />
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-32"></div>
        </div>

        <p className="text-gray-500 font-light mb-12 max-w-2xl mx-auto text-lg leading-relaxed">
          Discover our comprehensive range of nail services, each designed to bring out your unique style 
          and leave you feeling pampered and beautiful.
        </p>
      </section>

      {/* Services Grid */}
      <section className="px-6 pb-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              >
                {/* Service Icon */}
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${getColorClasses(service.color)} group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-8 h-8" />
                </div>

                {/* Service Info */}
                <div className="text-center mb-6">
                  <h3 className={`text-xl text-gray-800 mb-3 ${playwrite.className}`}>
                    {service.name}
                  </h3>
                  <p className="text-gray-500 font-light text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="flex items-center gap-1 text-gray-600">
                      <Clock className="w-4 h-4 text-rose-400" />
                      <span className="text-sm font-light">{service.duration}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <DollarSign className="w-4 h-4 text-rose-400" />
                      <span className="text-sm font-light">{service.price}</span>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-gray-600 text-sm">
                      <div className="w-1.5 h-1.5 bg-rose-300 rounded-full"></div>
                      <span className="font-light">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Book Button */}
                <button 
                  onClick={() => handleBookService(service)}
                  className="w-full bg-gradient-to-r from-rose-400 to-pink-400 text-white font-light py-3 rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Book This Service
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="px-6 py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-3xl md:text-4xl text-gray-800 mb-8 text-center ${playwrite.className}`}>
            Add-On Services
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {addOns.map((addon, index) => (
              <div
                key={index}
                className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between"
              >
                <div>
                  <h3 className="text-gray-700 font-light text-lg mb-1">{addon.name}</h3>
                  <p className="text-gray-500 text-sm font-light">{addon.duration}</p>
                </div>
                <div className="text-rose-400 font-light text-lg">
                  {addon.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Note */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
            <h3 className={`text-2xl text-gray-800 mb-4 ${playwrite.className}`}>
              Special Pricing
            </h3>
            <p className="text-gray-600 font-light leading-relaxed">
              <strong>Travel fee:</strong> $10 within 5 miles, $15 within 10 miles<br/>
              <strong>Group bookings:</strong> 10% off for 3+ people<br/>
              <strong>First-time clients:</strong> 15% off your first service
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-3xl md:text-4xl text-gray-800 mb-6 ${playwrite.className}`}>
            Ready to Get Started?
          </h2>
          
          <p className="text-gray-500 font-light mb-8 max-w-2xl mx-auto text-lg leading-relaxed">
            Book your appointment today and experience the luxury of professional nail care 
            in the comfort of your own home.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <button 
              onClick={handleGeneralBooking}
              className="bg-gradient-to-r from-rose-400 to-pink-400 text-white font-light px-8 py-4 rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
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
      <BookingModal 
        isOpen={showBooking} 
        onClose={handleCloseBooking}
        preSelectedService={selectedServiceForBooking}
      />
    </div>
  );
}