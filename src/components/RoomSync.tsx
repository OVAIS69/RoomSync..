import React, { useState } from 'react';
import { allRooms, mockBookings, Booking } from '../data';
import Navbar from './Navbar';
import Dashboard from './Dashboard';
import BookingPage from './BookingPage';
import BlueprintView from './BlueprintView';
import AboutPage from './AboutPage';
import SupportPage from './SupportPage';
import CalendarView from './CalendarView';
import RoomDetailsModal from './RoomDetailsModal';
import BookingModal from './BookingModal';
import Notification from './Notification';
import Footer from './Footer';
import TermsPage from './TermsPage';
import PrivacyPage from './PrivacyPage';
import CookiePage from './CookiePage';

const RoomSync = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState('faculty');
  const [selectedRoom, setSelectedRoom] = useState<typeof allRooms[0] | null>(null);
  const [bookings, setBookings] = useState(mockBookings);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: string } | null>(null);
  const [selectedDate, setSelectedDate] = useState('2024-09-01');
  const [selectedTime, setSelectedTime] = useState('09:00-11:00');
  const [eventDetails, setEventDetails] = useState('');

  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleBookRoom = () => {
    if (!selectedRoom || !eventDetails.trim()) {
      showNotification('Please fill in all required fields', 'error');
      return;
    }

    // Check for conflicts
    const conflict = bookings.find((booking) => 
      booking.roomId === selectedRoom.id && 
      booking.date === selectedDate && 
      booking.time === selectedTime
    );

    if (conflict) {
      showNotification('Room is already booked for this time slot', 'error');
      return;
    }

    const newBooking: Booking = {
      id: Date.now(),
      roomId: selectedRoom.id,
      bookedBy: userRole === 'admin' ? 'Admin User' : 'Faculty User',
      event: eventDetails,
      date: selectedDate,
      time: selectedTime,
      status: 'confirmed'
    };

    setBookings([...bookings, newBooking]);
    setShowBookingModal(false);
    setEventDetails('');
    showNotification('Room booked successfully! Confirmation email sent.');
  };

  const getRoomStatus = (roomId: string) => {
    const roomBookings = bookings.filter((booking) => booking.roomId === roomId && booking.date === selectedDate);
    if (roomBookings.length === 0) return 'available';
    if (roomBookings.some((booking) => booking.status === 'pending')) return 'pending';
    return 'booked';
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            userRole={userRole}
            setCurrentPage={setCurrentPage}
            bookings={bookings}
            selectedDate={selectedDate}
            setSelectedRoom={setSelectedRoom}
          />
        );
      case 'about':
        return <AboutPage />;
      case 'booking':
        return (
          <BookingPage
            userRole={userRole}
            selectedRoom={selectedRoom}
            setSelectedRoom={setSelectedRoom}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            selectedTime={selectedTime}
            setSelectedTime={setSelectedTime}
            eventDetails={eventDetails}
            setEventDetails={setEventDetails}
            handleBookRoom={handleBookRoom}
            bookings={bookings}
          />
        );
      case 'blueprint':
        return (
          <BlueprintView
            selectedRoom={selectedRoom}
            setSelectedRoom={setSelectedRoom}
            getRoomStatus={getRoomStatus}
          />
        );
      case 'support':
        return <SupportPage showNotification={showNotification} />;
      case 'calendar':
        return (
          <CalendarView
            setCurrentPage={setCurrentPage}
            setSelectedDate={setSelectedDate}
            setSelectedTime={setSelectedTime}
            setSelectedRoom={setSelectedRoom}
            bookings={bookings}
          />
        );
      case 'terms':
        return <TermsPage setCurrentPage={setCurrentPage} />;
      case 'privacy':
        return <PrivacyPage setCurrentPage={setCurrentPage} />;
      case 'cookies':
        return <CookiePage setCurrentPage={setCurrentPage} />;
      default:
        return (
          <Dashboard
            userRole={userRole}
            setCurrentPage={setCurrentPage}
            bookings={bookings}
            selectedDate={selectedDate}
            setSelectedRoom={setSelectedRoom}
          />
        );
    }
  };

  return (
    <div className="min-h-screen transition-all duration-300 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      
      <main className="pb-8">
        {renderPage()}
      </main>

      {/* Modals */}
      <RoomDetailsModal
        selectedRoom={selectedRoom}
        setSelectedRoom={setSelectedRoom}
        bookings={bookings}
        userRole={userRole}
        setShowBookingModal={setShowBookingModal}
        getRoomStatus={getRoomStatus}
      />
      <BookingModal
        showBookingModal={showBookingModal}
        setShowBookingModal={setShowBookingModal}
        selectedRoom={selectedRoom}
        setSelectedRoom={setSelectedRoom}
        selectedTime={selectedTime}
        setSelectedTime={setSelectedTime}
        eventDetails={eventDetails}
        setEventDetails={setEventDetails}
        handleBookRoom={handleBookRoom}
      />
      
      {/* Notifications */}
      <Notification notification={notification} />
      
      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
};

export default RoomSync;
