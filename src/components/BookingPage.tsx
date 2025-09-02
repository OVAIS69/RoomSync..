import React from 'react';
import { AlertCircle } from 'lucide-react';
import { allRooms } from '../data';

interface BookingPageProps {
  userRole: string;
  selectedRoom: any;
  setSelectedRoom: (room: any) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  selectedTime: string;
  setSelectedTime: (time: string) => void;
  eventDetails: string;
  setEventDetails: (details: string) => void;
  handleBookRoom: () => void;
  bookings: any[];
}

const BookingPage: React.FC<BookingPageProps> = ({
  userRole,
  selectedRoom,
  setSelectedRoom,
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime,
  eventDetails,
  setEventDetails,
  handleBookRoom,
  bookings
}) => {
  if (userRole === 'student') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center p-8 rounded-2xl bg-gray-800/50 backdrop-blur-md border border-gray-700">
          <AlertCircle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2 text-white">Access Restricted</h2>
          <p className="text-gray-300">Only faculty and administrators can book rooms.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center text-white">Book a Room</h1>
      
      <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-lg">
        <div className="space-y-6">
          {/* Room Selection */}
          <div>
            <label className="block text-sm font-medium mb-2 text-white">Select Room</label>
            <select
              value={selectedRoom?.id || ''}
              onChange={(e) => setSelectedRoom(allRooms.find(r => r.id === e.target.value) || null)}
              className="w-full px-4 py-3 rounded-xl border bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            >
              <option value="">Choose a room...</option>
              {allRooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name} - {room.type} (Capacity: {room.capacity})
                </option>
              ))}
            </select>
          </div>

          {/* Date Picker */}
          <div>
            <label className="block text-sm font-medium mb-2 text-white">Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 rounded-xl border bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* Time Picker */}
          <div>
            <label className="block text-sm font-medium mb-2 text-white">Time Slot</label>
            <select
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            >
              <option value="09:00-11:00">09:00 - 11:00</option>
              <option value="11:00-13:00">11:00 - 13:00</option>
              <option value="13:00-15:00">13:00 - 15:00</option>
              <option value="15:00-17:00">15:00 - 17:00</option>
            </select>
          </div>

          {/* Event Details */}
          <div>
            <label className="block text-sm font-medium mb-2 text-white">Event Details</label>
            <textarea
              value={eventDetails}
              onChange={(e) => setEventDetails(e.target.value)}
              placeholder="Enter event description..."
              rows={4}
              className="w-full px-4 py-3 rounded-xl border bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 resize-none"
            />
          </div>

          {/* Book Button */}
          <button
            onClick={handleBookRoom}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-500 text-white py-4 rounded-xl font-semibold hover:scale-105 transform transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
