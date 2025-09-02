import React from 'react';
import { X } from 'lucide-react';
import { allRooms } from '../data';

interface BookingModalProps {
  showBookingModal: boolean;
  setShowBookingModal: (show: boolean) => void;
  selectedRoom: any;
  setSelectedRoom: (room: any) => void;
  selectedTime: string;
  setSelectedTime: (time: string) => void;
  eventDetails: string;
  setEventDetails: (details: string) => void;
  handleBookRoom: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({
  showBookingModal,
  setShowBookingModal,
  selectedRoom,
  setSelectedRoom,
  selectedTime,
  setSelectedTime,
  eventDetails,
  setEventDetails,
  handleBookRoom
}) => {
  if (!showBookingModal) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Quick Book Room</h2>
          <button
            onClick={() => setShowBookingModal(false)}
            className="p-2 rounded-lg hover:bg-gray-700 transition-all duration-200 text-gray-300"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-4">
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
                  {room.name} - {room.type}
                </option>
              ))}
            </select>
          </div>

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

          <div>
            <label className="block text-sm font-medium mb-2 text-white">Event Details</label>
            <textarea
              value={eventDetails}
              onChange={(e) => setEventDetails(e.target.value)}
              placeholder="Enter event description..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl border bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 resize-none"
            />
          </div>

          <button
            onClick={handleBookRoom}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transform transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
