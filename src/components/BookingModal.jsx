"use client";

import { useState } from "react";
import { X, Calendar, Clock, MapPin, CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { Playwrite_AU_QLD } from "next/font/google";

const playwrite = Playwrite_AU_QLD({
  subsets: ['latin'],
  weight: '100'
});

export default function BookingModal({ isOpen, onClose, preSelectedService = null }) {
  const [step, setStep] = useState(preSelectedService ? 2 : 1); // Skip to step 2 if service is preselected
  const [selectedService, setSelectedService] = useState(preSelectedService);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    phone: '',
    address: ''
  });

  // Mock data
  const services = [
    { id: 1, name: "Classic Manicure", duration: "45 min", price: "$35" },
    { id: 2, name: "Gel Manicure", duration: "60 min", price: "$45" },
    { id: 3, name: "French Manicure", duration: "50 min", price: "$40" },
    { id: 4, name: "Nail Art Design", duration: "75 min", price: "$55+" },
    { id: 5, name: "Pedicure", duration: "60 min", price: "$50" },
    { id: 6, name: "Express Service", duration: "30 min", price: "$25" }
  ];

  // Generate mock available dates (next 14 days, excluding some random dates)
  const generateAvailableDates = () => {
    const dates = [];
    const today = new Date();
    const unavailableDates = [3, 7, 11]; // Some random unavailable dates
    
    for (let i = 1; i <= 14; i++) {
      if (!unavailableDates.includes(i)) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        dates.push(date);
      }
    }
    return dates;
  };

  const availableDates = generateAvailableDates();

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", 
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"
  ];

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleConfirm = () => {
    setStep(4);
  };

  const resetModal = () => {
    setStep(preSelectedService ? 2 : 1);
    setSelectedService(preSelectedService);
    setSelectedDate(null);
    setSelectedTime(null);
    setCustomerDetails({ name: '', phone: '', address: '' });
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-lg sm:max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-100">
          <h2 className={`text-xl sm:text-2xl text-gray-800 ${playwrite.className}`}>
            Book Your Appointment
          </h2>
          <button 
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-3 sm:px-6 py-3 sm:py-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium ${
                  stepNum <= step 
                    ? 'bg-rose-400 text-white' 
                    : stepNum === 1 && preSelectedService
                    ? 'bg-green-400 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {stepNum === 4 && step === 4 ? <CheckCircle className="w-3 h-3 sm:w-5 sm:h-5" /> : 
                   stepNum === 1 && preSelectedService ? <CheckCircle className="w-3 h-3 sm:w-5 sm:h-5" /> : stepNum}
                </div>
                {stepNum < 4 && (
                  <div className={`w-8 sm:w-16 h-0.5 sm:h-1 mx-1 sm:mx-2 ${
                    stepNum < step ? 'bg-rose-400' : 
                    stepNum === 1 && preSelectedService ? 'bg-green-400' :
                    'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-[10px] sm:text-xs text-gray-500">
            <span>{preSelectedService ? '✓ Service' : 'Service'}</span>
            <span>Date & Time</span>
            <span>Details</span>
            <span>Confirm</span>
          </div>
        </div>

        {/* Step Content */}
        <div className="p-4 sm:p-6">
          
          {/* Step 1: Service Selection */}
          {step === 1 && !preSelectedService && (
            <div>
              <h3 className="text-base sm:text-lg font-medium text-gray-800 mb-4">Choose Your Service</h3>
              <div className="grid gap-2 sm:gap-3">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setSelectedService(service)}
                    className={`p-3 sm:p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                      selectedService?.id === service.id
                        ? 'border-rose-400 bg-rose-50'
                        : 'border-gray-200 hover:border-rose-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-medium text-gray-800 text-sm sm:text-base">{service.name}</h4>
                        <p className="text-xs sm:text-sm text-gray-500 flex items-center gap-2 mt-1">
                          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                          {service.duration}
                        </p>
                      </div>
                      <div className="text-rose-600 font-medium text-sm sm:text-base">{service.price}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Service Already Selected Message */}
          {step === 1 && preSelectedService && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-base sm:text-lg font-medium text-gray-800 mb-2">Service Selected!</h3>
              <div className="bg-green-50 rounded-xl p-3 sm:p-4 max-w-md mx-auto">
                <h4 className="font-medium text-gray-800 text-sm sm:text-base">{preSelectedService.name}</h4>
                <div className="flex items-center justify-center gap-3 sm:gap-4 mt-2 text-xs sm:text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                    {preSelectedService.duration}
                  </span>
                  <span>{preSelectedService.price}</span>
                </div>
              </div>
              <p className="text-gray-500 mt-4 text-sm sm:text-base">Let's continue to select your date and time!</p>
            </div>
          )}

          {/* Step 2: Date & Time Selection */}
          {step === 2 && (
            <div>
              <h3 className="text-base sm:text-lg font-medium text-gray-800 mb-4">Select Date & Time</h3>
              
              {/* Date Selection */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-600 mb-3">Available Dates</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {availableDates.map((date, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedDate(date)}
                      className={`p-2 sm:p-3 rounded-lg border text-xs sm:text-sm transition-all duration-200 ${
                        selectedDate?.toDateString() === date.toDateString()
                          ? 'border-rose-400 bg-rose-50 text-rose-600'
                          : 'border-gray-200 hover:border-rose-200 hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      {formatDate(date)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Selection */}
              {selectedDate && (
                <div>
                  <h4 className="text-sm font-medium text-gray-600 mb-3">Available Times</h4>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-2 rounded-lg border text-xs sm:text-sm transition-all duration-200 ${
                          selectedTime === time
                            ? 'border-rose-400 bg-rose-50 text-rose-600'
                            : 'border-gray-200 hover:border-rose-200 hover:bg-gray-50 text-gray-700'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Customer Details */}
          {step === 3 && (
            <div>
              <h3 className="text-base sm:text-lg font-medium text-gray-800 mb-4">Your Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={customerDetails.name}
                    onChange={(e) => setCustomerDetails({...customerDetails, name: e.target.value})}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:outline-none text-gray-700 text-sm sm:text-base"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={customerDetails.phone}
                    onChange={(e) => setCustomerDetails({...customerDetails, phone: e.target.value})}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:outline-none text-gray-700 text-sm sm:text-base"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Service Address</label>
                  <input
                    type="text"
                    value={customerDetails.address}
                    onChange={(e) => setCustomerDetails({...customerDetails, address: e.target.value})}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:outline-none text-gray-700 text-sm sm:text-base"
                    placeholder="Enter your home address"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className={`text-xl sm:text-2xl text-gray-800 mb-4 ${playwrite.className}`}>Booking Confirmed!</h3>
              <p className="text-gray-600 mb-6 text-sm sm:text-base">
                Thank you! Your appointment has been scheduled. We'll send you a confirmation text shortly.
              </p>
              
              {/* Booking Summary */}
              <div className="bg-gray-50 rounded-xl p-3 sm:p-4 text-left space-y-2">
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-600">Service:</span>
                  <span className="font-medium text-gray-800">{selectedService?.name}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium text-gray-800">{selectedDate && formatDate(selectedDate)}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium text-gray-800">{selectedTime}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium text-gray-800">{selectedService?.duration}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-600">Price:</span>
                  <span className="font-medium text-gray-800">{selectedService?.price}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-t border-gray-100">
          {step > 2 && step < 4 && (
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors text-sm sm:text-base"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
          )}
          
          {step === 1 && preSelectedService && (
            <button
              onClick={handleNext}
              className="ml-auto flex items-center gap-2 px-4 sm:px-6 py-2 bg-gradient-to-r from-rose-400 to-pink-400 text-white rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 text-sm sm:text-base"
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
          
          {/* Step 4 (Confirmed) - Only show Close button */}
          {step === 4 ? (
            <div className="w-full flex justify-center">
              <button
                onClick={handleClose}
                className="px-8 sm:px-12 py-3 bg-gradient-to-r from-rose-400 to-pink-400 text-white rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-sm sm:text-base font-medium"
              >
                Close
              </button>
            </div>
          ) : (
            <div className="ml-auto flex gap-2 sm:gap-3">
              <button
                onClick={handleClose}
                className="px-4 sm:px-6 py-2 border border-gray-300 text-gray-600 rounded-full hover:bg-gray-50 transition-colors text-sm sm:text-base"
              >
                Cancel
              </button>
              
              {step < 3 && step !== 1 && (
                <button
                  onClick={handleNext}
                  disabled={
                    (step === 1 && !selectedService) ||
                    (step === 2 && (!selectedDate || !selectedTime))
                  }
                  className="px-4 sm:px-6 py-2 bg-gradient-to-r from-rose-400 to-pink-400 text-white rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm sm:text-base"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
              
              {step === 1 && !preSelectedService && (
                <button
                  onClick={handleNext}
                  disabled={!selectedService}
                  className="px-4 sm:px-6 py-2 bg-gradient-to-r from-rose-400 to-pink-400 text-white rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm sm:text-base"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
              
              {step === 3 && (
                <button
                  onClick={handleConfirm}
                  disabled={!customerDetails.name || !customerDetails.phone || !customerDetails.address}
                  className="px-4 sm:px-6 py-2 bg-gradient-to-r from-rose-400 to-pink-400 text-white rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                >
                  Confirm Booking
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}