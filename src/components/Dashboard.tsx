import React from 'react';
import { Calendar, Building, CheckCircle, MapPin, MessageSquare } from 'lucide-react';
import { allRooms } from '../data';
import StatsCard from './StatsCard';

interface DashboardProps {
  userRole: string;
  setCurrentPage: (page: string) => void;
  bookings: any[];
  selectedDate: string;
  setSelectedRoom: (room: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({
  userRole,
  setCurrentPage,
  bookings,
  selectedDate,
  setSelectedRoom
}) => {
  const totalRooms = allRooms.length;
  const activeBookings = bookings.filter(b => b.status === 'confirmed').length;
  const freeSlots = totalRooms - activeBookings;

  const statsData = [
    { title: 'Total Rooms', value: totalRooms, icon: Building, color: 'from-blue-500 to-cyan-500' },
    { title: 'Active Bookings', value: activeBookings, icon: Calendar, color: 'from-green-500 to-emerald-500' },
    { title: 'Free Slots', value: freeSlots, icon: CheckCircle, color: 'from-purple-500 to-pink-500' }
  ];

  const quickLinks = [
    { name: 'Book Room', page: 'booking', icon: Calendar, disabled: userRole === 'student' },
    { name: 'View Blueprint', page: 'blueprint', icon: MapPin },
    { name: 'About Project', page: 'about', icon: Building },
    { name: 'Get Support', page: 'support', icon: MessageSquare }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-16 px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent">
            RoomSync
          </span>
          <span className="text-white"> — Smart Room Booking</span>
        </h1>
        <p className="text-xl mb-8 text-gray-300">
          Easily book classrooms, seminar halls, and labs with conflict-free scheduling
        </p>
        <button
          onClick={() => setCurrentPage('calendar')}
          className="bg-gradient-to-r from-indigo-600 to-purple-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transform transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Get Started
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
        {statsData.map((stat, idx) => (
          <StatsCard
            key={idx}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>

      {/* System Information & Features */}
      <div className="mx-4 bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-lg">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-white">
          <Building className="w-6 h-6 text-indigo-600" />
          System Overview & Features
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* System Information */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">System Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                <span className="text-gray-300">Total Rooms</span>
                <span className="text-white font-semibold">{totalRooms}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                <span className="text-gray-300">Available Blocks</span>
                <span className="text-white font-semibold">X-Block, Y-Block</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                <span className="text-gray-300">Room Types</span>
                <span className="text-white font-semibold">Classroom, Lab, Seminar Hall</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                <span className="text-gray-300">Booking Hours</span>
                <span className="text-white font-semibold">8:00 AM - 7:00 PM</span>
              </div>
            </div>
          </div>

          {/* Backend Integration Features */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">Backend Features</h3>
            <div className="space-y-3">
              <div className="p-3 bg-gradient-to-r from-green-900/50 to-emerald-900/50 border border-green-600 rounded-lg">
                <h4 className="text-green-400 font-semibold mb-1">Real-time Availability</h4>
                <p className="text-gray-300 text-sm">Live room status updates from database</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-blue-900/50 to-cyan-900/50 border border-blue-600 rounded-lg">
                <h4 className="text-blue-400 font-semibold mb-1">Conflict Detection</h4>
                <p className="text-gray-300 text-sm">Automatic double-booking prevention</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-600 rounded-lg">
                <h4 className="text-purple-400 font-semibold mb-1">User Authentication</h4>
                <p className="text-gray-300 text-sm">Secure login with role-based access</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-yellow-900/50 to-orange-900/50 border border-yellow-600 rounded-lg">
                <h4 className="text-yellow-400 font-semibold mb-1">Email Notifications</h4>
                <p className="text-gray-300 text-sm">Automatic booking confirmations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4 text-white">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => setCurrentPage('calendar')}
              className="p-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg text-white font-semibold hover:scale-105 transition-all duration-200"
            >
              <Calendar className="w-6 h-6 mx-auto mb-2" />
              View Calendar
            </button>
            <button
              onClick={() => setCurrentPage('blueprint')}
              className="p-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg text-white font-semibold hover:scale-105 transition-all duration-200"
            >
              <MapPin className="w-6 h-6 mx-auto mb-2" />
              Interactive Map
            </button>
            <button
              onClick={() => setCurrentPage('booking')}
              className="p-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg text-white font-semibold hover:scale-105 transition-all duration-200"
            >
              <CheckCircle className="w-6 h-6 mx-auto mb-2" />
              Book Room
            </button>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="px-4">
        <h3 className="text-xl font-bold mb-4 text-white">Quick Links</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickLinks.map((link, idx) => (
            <button
              key={idx}
              onClick={() => !link.disabled && setCurrentPage(link.page)}
              disabled={link.disabled}
              className={`p-4 rounded-xl text-center transition-all duration-200 hover:scale-105 ${
                link.disabled 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:shadow-lg'
              } bg-gray-800 border-gray-700`}
            >
              <link.icon className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
              <p className="font-semibold text-white">{link.name}</p>
              {link.disabled && <p className="text-xs text-red-500 mt-1">Faculty Only</p>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
