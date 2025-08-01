"use client";

import { useState } from "react";
import { Sparkles, Phone, Mail, MapPin, Clock, Star, Calendar, MessageCircle, Send } from "lucide-react";
import { Playwrite_AU_QLD } from "next/font/google";
import Link from "next/link";
import BookingModal from "@/components/BookingModal"; // Adjust path as needed

const playwrite = Playwrite_AU_QLD({
  subsets: ['latin'],
  weight: '100'
});

export default function Contact() {
  const [showBooking, setShowBooking] = useState(false);
  
  const contactMethods = [
    {
      icon: Phone,
      title: "Call or Text",
      info: "(555) 123-4567",
      description: "Available 9 AM - 7 PM daily",
      color: "rose"
    },
    {
      icon: Mail,
      title: "Email",
      info: "joce@homeNails.com",
      description: "We'll respond within 24 hours",
      color: "blue"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      info: "(555) 123-4567",
      description: "Quick responses & booking",
      color: "green"
    }
  ];

  const businessHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 7:00 PM" },
    { day: "Saturday", hours: "10:00 AM - 6:00 PM" },
    { day: "Sunday", hours: "11:00 AM - 5:00 PM" }
  ];

  const serviceAreas = [
    "Downtown", "Midtown", "Uptown", "Riverside", "Garden District", "Historic Quarter"
  ];

  const getColorClasses = (color) => {
    const colors = {
      rose: "bg-rose-100 text-rose-400",
      blue: "bg-blue-100 text-blue-400",
      green: "bg-green-100 text-green-400",
      purple: "bg-purple-100 text-purple-400"
    };
    return colors[color] || colors.rose;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-stone-50">
      {/* Header Section */}
      <section className="px-6 py-16 pt-32 text-center max-w-4xl mx-auto">
        <h1 className={`text-5xl md:text-6xl text-gray-800 mb-6 ${playwrite.className}`}>
          Ready to Book?
        </h1>
        
        <div className="flex items-center justify-center mb-8">
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-32"></div>
          <Sparkles className="mx-4 text-rose-300 w-5 h-5" />
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-32"></div>
        </div>

        <p className="text-gray-500 font-light mb-12 max-w-2xl mx-auto text-lg leading-relaxed">
          Ready to book your appointment or have questions about our services? 
          We'd love to hear from you and help create your perfect nail experience.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <button 
            onClick={() => setShowBooking(true)}
            className="bg-gradient-to-r from-rose-400 to-pink-400 text-white font-light px-8 py-4 rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg flex items-center gap-2"
          >
            <Calendar className="w-5 h-5" />
            Quick Booking
          </button>
          <Link href="/services" className="border-2 border-gray-300 text-gray-600 font-light px-8 py-4 rounded-full hover:bg-gray-100 hover:border-rose-300 hover:text-rose-400 transition-all duration-300 text-lg flex items-center gap-2">
            <Star className="w-5 h-5" />
            View Services
          </Link>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="px-6 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {contactMethods.map((method, index) => {
            const IconComponent = method.icon;
            return (
              <div
                key={index}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center group"
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${getColorClasses(method.color)} group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-8 h-8" />
                </div>
                
                <h3 className={`text-xl text-gray-800 mb-3 ${playwrite.className}`}>
                  {method.title}
                </h3>
                
                <p className="text-gray-700 font-medium text-lg mb-2">
                  {method.info}
                </p>
                
                <p className="text-gray-500 font-light text-sm">
                  {method.description}
                </p>
                
                <button className="mt-4 bg-gradient-to-r from-rose-400 to-pink-400 text-white font-light px-6 py-2 rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 shadow-md hover:shadow-lg text-sm">
                  Contact Now
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="px-6 pb-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Form */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-sm">
            <h2 className={`text-3xl text-gray-800 mb-6 ${playwrite.className}`}>
              Send a Message
            </h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 font-light text-sm mb-2">First Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:outline-none transition-colors bg-white/70 text-gray-700"
                    placeholder="Your first name"
                  />
                </div>
                <div>
                  <label className="block text-gray-600 font-light text-sm mb-2">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:outline-none transition-colors bg-white/70 text-gray-700"
                    placeholder="Your last name"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-gray-600 font-light text-sm mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:outline-none transition-colors bg-white/70 text-gray-700"
                  placeholder="(555) 123-4567"
                />
              </div>
              
              <div>
                <label className="block text-gray-600 font-light text-sm mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:outline-none transition-colors bg-white/70 text-gray-700"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label className="block text-gray-600 font-light text-sm mb-2">Service Interested In</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:outline-none transition-colors bg-white/70 text-gray-700">
                  <option>Select a service</option>
                  <option>Classic Manicure</option>
                  <option>Gel Manicure</option>
                  <option>French Manicure</option>
                  <option>Nail Art Design</option>
                  <option>Pedicure</option>
                  <option>Express Service</option>
                </select>
              </div>
              
              <div>
                <label className="block text-gray-600 font-light text-sm mb-2">Message</label>
                <textarea 
                  rows="4" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:outline-none transition-colors bg-white/70 text-gray-700"
                  placeholder="Tell us about your appointment preferences, any specific designs you have in mind, or ask any questions..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-rose-400 to-pink-400 text-white font-light py-4 rounded-xl hover:from-rose-500 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>
          
          {/* Business Info */}
          <div className="space-y-8">
            
            {/* Business Hours */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className={`text-2xl text-gray-800 ${playwrite.className}`}>
                  Business Hours
                </h3>
              </div>
              
              <div className="space-y-3">
                {businessHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-gray-600 font-light">{schedule.day}</span>
                    <span className="text-gray-700 font-medium">{schedule.hours}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-rose-50 rounded-xl">
                <p className="text-rose-600 text-sm font-light">
                  <strong>Note:</strong> Weekend and evening appointments available by request. 
                  Emergency nail services available for special events.
                </p>
              </div>
            </div>
            
            {/* Service Areas */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className={`text-2xl text-gray-800 ${playwrite.className}`}>
                  Service Areas
                </h3>
              </div>
              
              <p className="text-gray-600 font-light mb-4">
                We proudly serve the following areas:
              </p>
              
              <div className="grid grid-cols-2 gap-3">
                {serviceAreas.map((area, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-rose-300 rounded-full"></div>
                    <span className="text-gray-600 font-light text-sm">{area}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                <p className="text-blue-600 text-sm font-light">
                  <strong>Travel fees apply:</strong> $10 within 5 miles, $15 within 10 miles. 
                  Not in these areas? Contact us - we may still be able to help!
                </p>
              </div>
            </div>
            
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