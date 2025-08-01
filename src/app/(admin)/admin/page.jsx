"use client";

import { useState } from "react";
import { Calendar, Clock, DollarSign, Users, MapPin, Phone, Mail, Star, Edit, Trash2, CheckCircle, XCircle, Eye, Plus } from "lucide-react";
import { Playwrite_AU_QLD } from "next/font/google";

const playwrite = Playwrite_AU_QLD({
  subsets: ['latin'],
  weight: '100'
});

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('appointments');
  
  // Mock data for appointments
  const [appointments] = useState([
    {
      id: 1,
      client: "Sarah Johnson",
      service: "Gel Manicure",
      date: "2025-08-01",
      time: "10:00 AM",
      duration: "60 min",
      price: "$45",
      status: "confirmed",
      phone: "(555) 123-4567",
      address: "123 Oak St, Downtown",
      notes: "Prefers light pink colors"
    },
    {
      id: 2,
      client: "Emma Wilson",
      service: "French Manicure",
      date: "2025-08-01",
      time: "2:00 PM",
      duration: "50 min",
      price: "$40",
      status: "pending",
      phone: "(555) 234-5678",
      address: "456 Maple Ave, Midtown",
      notes: "First time client"
    },
    {
      id: 3,
      client: "Lisa Chen",
      service: "Nail Art Design",
      date: "2025-08-02",
      time: "11:00 AM",
      duration: "75 min",
      price: "$65",
      status: "confirmed",
      phone: "(555) 345-6789",
      address: "789 Pine Rd, Uptown",
      notes: "Wants butterfly design"
    },
    {
      id: 4,
      client: "Maria Garcia",
      service: "Pedicure",
      date: "2025-08-02",
      time: "3:30 PM",
      duration: "60 min",
      price: "$50",
      status: "completed",
      phone: "(555) 456-7890",
      address: "321 Cedar Blvd, Riverside",
      notes: "Regular client, prefers red"
    }
  ]);

  // Mock data for clients
  const [clients] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      phone: "(555) 123-4567",
      email: "sarah.j@email.com",
      address: "123 Oak St, Downtown",
      totalVisits: 8,
      lastVisit: "2025-07-15",
      favoriteService: "Gel Manicure",
      totalSpent: "$360"
    },
    {
      id: 2,
      name: "Emma Wilson",
      phone: "(555) 234-5678",
      email: "emma.w@email.com",
      address: "456 Maple Ave, Midtown",
      totalVisits: 1,
      lastVisit: "Never",
      favoriteService: "French Manicure",
      totalSpent: "$0"
    },
    {
      id: 3,
      name: "Lisa Chen",
      phone: "(555) 345-6789",
      email: "lisa.c@email.com",
      address: "789 Pine Rd, Uptown",
      totalVisits: 12,
      lastVisit: "2025-07-20",
      favoriteService: "Nail Art",
      totalSpent: "$720"
    }
  ]);

  // Statistics
  const stats = {
    todayAppointments: 2,
    weeklyRevenue: 425,
    totalClients: 45,
    pendingBookings: 3
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-stone-50">
      
      {/* Header */}
      <div className="bg-white/70 backdrop-blur-sm border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <h1 className={`text-3xl text-gray-800 ${playwrite.className}`}>
            Admin Dashboard
          </h1>
          <p className="text-gray-600 font-light mt-1">
            Manage your appointments, clients, and business
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 font-light text-sm">Today's Appointments</p>
                <p className="text-2xl font-medium text-gray-800">{stats.todayAppointments}</p>
              </div>
              <div className="bg-rose-100 w-12 h-12 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-rose-400" />
              </div>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 font-light text-sm">Weekly Revenue</p>
                <p className="text-2xl font-medium text-gray-800">${stats.weeklyRevenue}</p>
              </div>
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 font-light text-sm">Total Clients</p>
                <p className="text-2xl font-medium text-gray-800">{stats.totalClients}</p>
              </div>
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 font-light text-sm">Pending Bookings</p>
                <p className="text-2xl font-medium text-gray-800">{stats.pendingBookings}</p>
              </div>
              <div className="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-400" />
              </div>
            </div>
          </div>

        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-white/70 backdrop-blur-sm p-1 rounded-xl mb-8">
          <button
            onClick={() => setActiveTab('appointments')}
            className={`flex-1 py-3 px-4 rounded-lg font-light transition-all duration-200 ${
              activeTab === 'appointments'
                ? 'bg-rose-400 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Appointments
          </button>
          <button
            onClick={() => setActiveTab('clients')}
            className={`flex-1 py-3 px-4 rounded-lg font-light transition-all duration-200 ${
              activeTab === 'clients'
                ? 'bg-rose-400 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Clients
          </button>
          <button
            onClick={() => setActiveTab('calendar')}
            className={`flex-1 py-3 px-4 rounded-lg font-light transition-all duration-200 ${
              activeTab === 'calendar'
                ? 'bg-rose-400 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Calendar
          </button>
        </div>

        {/* Appointments Tab */}
        {activeTab === 'appointments' && (
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-2xl text-gray-800 ${playwrite.className}`}>
                Appointments
              </h2>
              <button className="bg-gradient-to-r from-rose-400 to-pink-400 text-white font-light px-4 py-2 rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add Appointment
              </button>
            </div>

            <div className="space-y-4">
              {appointments.map((appointment) => (
                <div key={appointment.id} className="border border-gray-200 rounded-xl p-4 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-medium text-gray-800">{appointment.client}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(appointment.status)}`}>
                          {getStatusIcon(appointment.status)}
                          {appointment.status}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-rose-400" />
                          <span>{appointment.service}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-blue-400" />
                          <span>{formatDate(appointment.date)} at {appointment.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-green-400" />
                          <span>{appointment.duration} • {appointment.price}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-purple-400" />
                          <span>{appointment.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-orange-400" />
                          <span>{appointment.address}</span>
                        </div>
                      </div>

                      {appointment.notes && (
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                          <p className="text-sm text-blue-700">
                            <strong>Notes:</strong> {appointment.notes}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-green-500 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Clients Tab */}
        {activeTab === 'clients' && (
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-2xl text-gray-800 ${playwrite.className}`}>
                Clients
              </h2>
              <button className="bg-gradient-to-r from-rose-400 to-pink-400 text-white font-light px-4 py-2 rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add Client
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {clients.map((client) => (
                <div key={client.id} className="border border-gray-200 rounded-xl p-4 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-gray-800 text-lg">{client.name}</h3>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {client.phone}
                        </span>
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {client.email}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-green-500 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4 text-orange-400" />
                      <span>{client.address}</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-gray-500 text-xs">Total Visits</p>
                        <p className="font-medium text-gray-800">{client.totalVisits}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">Total Spent</p>
                        <p className="font-medium text-gray-800">{client.totalSpent}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">Last Visit</p>
                        <p className="font-medium text-gray-800">{client.lastVisit}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">Favorite Service</p>
                        <p className="font-medium text-gray-800">{client.favoriteService}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Calendar Tab */}
        {activeTab === 'calendar' && (
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
            <h2 className={`text-2xl text-gray-800 mb-6 ${playwrite.className}`}>
              Calendar View
            </h2>
            <div className="text-center py-20 text-gray-500">
              <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-light">Calendar integration coming soon</p>
              <p className="text-sm">Full calendar view with drag & drop scheduling</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}