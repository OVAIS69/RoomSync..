import React from 'react';
import { Building, Users } from 'lucide-react';
import { roomsData } from '../data';
import RoomCard from './RoomCard';

interface BlueprintViewProps {
  selectedRoom: any;
  setSelectedRoom: (room: any) => void;
  getRoomStatus: (roomId: string) => string;
}

const BlueprintView: React.FC<BlueprintViewProps> = ({
  selectedRoom,
  setSelectedRoom,
  getRoomStatus
}) => {
  // Calculate statistics for each block
  const xBlockStats = {
    totalRooms: roomsData['X-Block'].length,
    totalCapacity: roomsData['X-Block'].reduce((sum, room) => sum + room.capacity, 0),
    labs: roomsData['X-Block'].filter(room => room.type === 'Laboratory').length,
    classrooms: roomsData['X-Block'].filter(room => room.type === 'Classroom').length,
    seminarHalls: roomsData['X-Block'].filter(room => room.type === 'Seminar Hall').length,
    computerLabs: roomsData['X-Block'].filter(room => room.type === 'Computer Lab').length
  };

  const yBlockStats = {
    totalRooms: roomsData['Y-Block'].length,
    totalCapacity: roomsData['Y-Block'].reduce((sum, room) => sum + room.capacity, 0),
    labs: roomsData['Y-Block'].filter(room => room.type === 'Laboratory').length,
    classrooms: roomsData['Y-Block'].filter(room => room.type === 'Classroom').length,
    seminarHalls: roomsData['Y-Block'].filter(room => room.type === 'Seminar Hall').length,
    readingRooms: roomsData['Y-Block'].filter(room => room.type === 'Reading Room').length
  };

  return (
    <div className="px-4 py-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center text-white">Interactive Campus Map</h1>
      
      {/* X-Block */}
      <div className="mb-12 bg-gray-800 rounded-2xl p-6 border border-gray-700">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* X-Block Image */}
          <div className="w-full lg:w-1/2">
            <div className="bg-gray-700 rounded-xl p-4 border border-gray-600">
                                            <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-lg p-8 text-center text-white border-2 border-dashed border-indigo-500">
                 <Building className="w-24 h-24 mx-auto mb-4 text-indigo-300" />
                 <h3 className="text-2xl font-bold mb-2">X-Block Campus Building</h3>
                 <p className="text-indigo-200 mb-4">Main Academic Block</p>
                 <div className="grid grid-cols-2 gap-4 text-sm">
                   <div className="bg-indigo-800/50 rounded p-2">
                     <p className="font-semibold text-indigo-300">Advanced Labs</p>
                     <p className="text-indigo-200">Chemistry & Physics</p>
                   </div>
                   <div className="bg-purple-800/50 rounded p-2">
                     <p className="font-semibold text-purple-300">Seminar Hall</p>
                     <p className="text-purple-200">60 Seats</p>
                   </div>
                 </div>
               </div>
            </div>
          </div>

          {/* X-Block Information */}
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold mb-4 flex items-center justify-center lg:justify-start gap-3 text-white">
                <Building className="w-8 h-8 text-indigo-600" />
                X-Block
              </h2>
              <p className="text-gray-300 text-lg mb-6">
                Main academic block featuring advanced laboratories, modern classrooms, and specialized facilities
              </p>
            </div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-700 rounded-lg p-4 text-center border border-gray-600">
                <Users className="w-6 h-6 mx-auto mb-2 text-indigo-400" />
                <p className="text-2xl font-bold text-white">{xBlockStats.totalCapacity}</p>
                <p className="text-sm text-gray-300">Total Capacity</p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 text-center border border-gray-600">
                <Building className="w-6 h-6 mx-auto mb-2 text-emerald-400" />
                <p className="text-2xl font-bold text-white">{xBlockStats.totalRooms}</p>
                <p className="text-sm text-gray-300">Total Rooms</p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 text-center border border-gray-600">
                <Building className="w-6 h-6 mx-auto mb-2 text-purple-400" />
                <p className="text-2xl font-bold text-white">{xBlockStats.labs}</p>
                <p className="text-sm text-gray-300">Laboratories</p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 text-center border border-gray-600">
                <Building className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                <p className="text-2xl font-bold text-white">{xBlockStats.computerLabs}</p>
                <p className="text-sm text-gray-300">Computer Labs</p>
              </div>
            </div>

            {/* Key Features */}
            <div className="bg-gray-700 rounded-lg p-4 border border-gray-600">
              <h3 className="text-lg font-semibold text-white mb-3">Key Features</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-indigo-400 rounded-full"></span>
                  Advanced Chemistry & Physics Laboratories
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                  High-capacity Seminar Hall (60 seats)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                  Computer Lab with 40 workstations
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                  Staff rooms with modern amenities
                </li>
              </ul>
            </div>
          </div>
        </div>

                 {/* X-Block Room Grid */}
         <div className="mt-8">
           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2 sm:gap-0">
             <h3 className="text-lg sm:text-xl font-semibold text-white">Available Rooms</h3>
             <div className="text-xs sm:text-sm text-gray-400">
               Total: {xBlockStats.totalRooms} rooms | Capacity: {xBlockStats.totalCapacity} people
             </div>
           </div>
                       <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-1 sm:gap-2">
              {roomsData['X-Block'].map((room) => (
                <div
                  key={room.id}
                  onClick={() => setSelectedRoom(room)}
                  className={`p-1 sm:p-2 rounded-md sm:rounded-lg border cursor-pointer transition-all duration-200 text-center min-h-[40px] sm:min-h-[50px] md:min-h-[60px] flex flex-col items-center justify-center ${
                    getRoomStatus(room.id) === 'booked' 
                      ? 'bg-red-900/50 border-red-600 text-red-300' 
                      : 'bg-gray-700 hover:bg-gray-600 border-gray-600 hover:border-gray-500 text-gray-300'
                  }`}
                >
                  <div className="text-[10px] sm:text-xs font-medium truncate w-full">{room.name}</div>
                  <div className="text-[8px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">{room.capacity}</div>
                </div>
              ))}
            </div>
         </div>
      </div>

      {/* Y-Block */}
      <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Y-Block Image */}
          <div className="w-full lg:w-1/2">
            <div className="bg-gray-700 rounded-xl p-4 border border-gray-600">
                                            <div className="bg-gradient-to-br from-emerald-900 to-teal-900 rounded-lg p-8 text-center text-white border-2 border-dashed border-emerald-500">
                 <Building className="w-24 h-24 mx-auto mb-4 text-emerald-300" />
                 <h3 className="text-2xl font-bold mb-2">Y-Block Campus Building</h3>
                 <p className="text-emerald-200 mb-4">Specialized Facilities Block</p>
                 <div className="grid grid-cols-2 gap-4 text-sm">
                   <div className="bg-emerald-800/50 rounded p-2">
                     <p className="font-semibold text-emerald-300">Seminar Halls</p>
                     <p className="text-emerald-200">Audio System</p>
                   </div>
                   <div className="bg-teal-800/50 rounded p-2">
                     <p className="font-semibold text-teal-300">Reading Room</p>
                     <p className="text-teal-200">Study Space</p>
                   </div>
                 </div>
               </div>
            </div>
          </div>

          {/* Y-Block Information */}
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold mb-4 flex items-center justify-center lg:justify-start gap-3 text-white">
                <Building className="w-8 h-8 text-emerald-600" />
                Y-Block
              </h2>
              <p className="text-gray-300 text-lg mb-6">
                Specialized facilities block with seminar halls, reading rooms, and modern learning spaces
              </p>
            </div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-700 rounded-lg p-4 text-center border border-gray-600">
                <Users className="w-6 h-6 mx-auto mb-2 text-emerald-400" />
                <p className="text-2xl font-bold text-white">{yBlockStats.totalCapacity}</p>
                <p className="text-sm text-gray-300">Total Capacity</p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 text-center border border-gray-600">
                <Building className="w-6 h-6 mx-auto mb-2 text-indigo-400" />
                <p className="text-2xl font-bold text-white">{yBlockStats.totalRooms}</p>
                <p className="text-sm text-gray-300">Total Rooms</p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 text-center border border-gray-600">
                <Building className="w-6 h-6 mx-auto mb-2 text-yellow-400" />
                <p className="text-2xl font-bold text-white">{yBlockStats.seminarHalls}</p>
                <p className="text-sm text-gray-300">Seminar Halls</p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 text-center border border-gray-600">
                <Building className="w-6 h-6 mx-auto mb-2 text-purple-400" />
                <p className="text-2xl font-bold text-white">{yBlockStats.labs}</p>
                <p className="text-sm text-gray-300">Laboratories</p>
              </div>
            </div>

            {/* Key Features */}
            <div className="bg-gray-700 rounded-lg p-4 border border-gray-600">
              <h3 className="text-lg font-semibold text-white mb-3">Key Features</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                  Large Seminar Hall with Audio System
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-indigo-400 rounded-full"></span>
                  Quiet Reading Room for Study
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                  Modern Staff Lounge Areas
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                  Specialized Laboratory Facilities
                </li>
              </ul>
            </div>
          </div>
        </div>

                 {/* Y-Block Room Grid */}
         <div className="mt-8">
           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2 sm:gap-0">
             <h3 className="text-lg sm:text-xl font-semibold text-white">Available Rooms</h3>
             <div className="text-xs sm:text-sm text-gray-400">
               Total: {yBlockStats.totalRooms} rooms | Capacity: {yBlockStats.totalCapacity} people
             </div>
           </div>
                       <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-1 sm:gap-2">
              {roomsData['Y-Block'].map((room) => (
                <div
                  key={room.id}
                  onClick={() => setSelectedRoom(room)}
                  className={`p-1 sm:p-2 rounded-md sm:rounded-lg border cursor-pointer transition-all duration-200 text-center min-h-[40px] sm:min-h-[50px] md:min-h-[60px] flex flex-col items-center justify-center ${
                    getRoomStatus(room.id) === 'booked' 
                      ? 'bg-red-900/50 border-red-600 text-red-300' 
                      : 'bg-gray-700 hover:bg-gray-600 border-gray-600 hover:border-gray-500 text-gray-300'
                  }`}
                >
                  <div className="text-[10px] sm:text-xs font-medium truncate w-full">{room.name}</div>
                  <div className="text-[8px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">{room.capacity}</div>
                </div>
              ))}
            </div>
         </div>
      </div>

      {/* Campus Overview */}
      <div className="mt-12 bg-gray-800 rounded-2xl p-6 border border-gray-700">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">Campus Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-indigo-600/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Building className="w-8 h-8 text-indigo-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Total Buildings</h3>
            <p className="text-3xl font-bold text-indigo-400">2</p>
            <p className="text-gray-400 text-sm">X-Block & Y-Block</p>
          </div>
          <div className="text-center">
            <div className="bg-emerald-600/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Total Capacity</h3>
            <p className="text-3xl font-bold text-emerald-400">{xBlockStats.totalCapacity + yBlockStats.totalCapacity}</p>
            <p className="text-gray-400 text-sm">Students & Staff</p>
          </div>
          <div className="text-center">
            <div className="bg-purple-600/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Building className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Laboratories</h3>
            <p className="text-3xl font-bold text-purple-400">{xBlockStats.labs + yBlockStats.labs}</p>
            <p className="text-gray-400 text-sm">Research & Practical</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlueprintView;
