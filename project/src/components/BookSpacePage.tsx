import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, Users, Wifi, Monitor, Coffee, ArrowLeft, Check } from 'lucide-react';
import { useEmployee } from '../context/EmployeeContext';

interface Seat {
  id: string;
  x: number;
  y: number;
  type: 'desk' | 'meeting-room' | 'phone-booth' | 'lounge';
  available: boolean;
  amenities: string[];
}

const mockSeats: Seat[] = [
  // Desk areas
  { id: 'D1', x: 10, y: 20, type: 'desk', available: true, amenities: ['wifi', 'monitor'] },
  { id: 'D2', x: 25, y: 20, type: 'desk', available: false, amenities: ['wifi', 'monitor'] },
  { id: 'D3', x: 40, y: 20, type: 'desk', available: true, amenities: ['wifi', 'monitor'] },
  { id: 'D4', x: 55, y: 20, type: 'desk', available: true, amenities: ['wifi', 'monitor'] },
  { id: 'D5', x: 70, y: 20, type: 'desk', available: false, amenities: ['wifi', 'monitor'] },
  { id: 'D6', x: 85, y: 20, type: 'desk', available: true, amenities: ['wifi', 'monitor'] },
  
  { id: 'D7', x: 10, y: 40, type: 'desk', available: true, amenities: ['wifi', 'monitor'] },
  { id: 'D8', x: 25, y: 40, type: 'desk', available: true, amenities: ['wifi', 'monitor'] },
  { id: 'D9', x: 40, y: 40, type: 'desk', available: false, amenities: ['wifi', 'monitor'] },
  { id: 'D10', x: 55, y: 40, type: 'desk', available: true, amenities: ['wifi', 'monitor'] },
  { id: 'D11', x: 70, y: 40, type: 'desk', available: true, amenities: ['wifi', 'monitor'] },
  { id: 'D12', x: 85, y: 40, type: 'desk', available: false, amenities: ['wifi', 'monitor'] },

  // Meeting rooms
  { id: 'M1', x: 15, y: 70, type: 'meeting-room', available: true, amenities: ['wifi', 'monitor', 'coffee'] },
  { id: 'M2', x: 50, y: 70, type: 'meeting-room', available: false, amenities: ['wifi', 'monitor', 'coffee'] },
  { id: 'M3', x: 80, y: 70, type: 'meeting-room', available: true, amenities: ['wifi', 'monitor', 'coffee'] },

  // Phone booths
  { id: 'P1', x: 10, y: 85, type: 'phone-booth', available: true, amenities: ['wifi'] },
  { id: 'P2', x: 30, y: 85, type: 'phone-booth', available: false, amenities: ['wifi'] },
  { id: 'P3', x: 50, y: 85, type: 'phone-booth', available: true, amenities: ['wifi'] },

  // Lounge areas
  { id: 'L1', x: 75, y: 85, type: 'lounge', available: true, amenities: ['wifi', 'coffee'] },
];

const BookSpacePage: React.FC = () => {
  const navigate = useNavigate();
  const { employee, selectedSeat, setSelectedSeat } = useEmployee();
  const [selectedSeatDetails, setSelectedSeatDetails] = useState<Seat | null>(null);

  if (!employee) {
    navigate('/');
    return null;
  }

  const handleSeatSelect = (seat: Seat) => {
    if (!seat.available) return;
    setSelectedSeat(seat.id);
    setSelectedSeatDetails(seat);
  };

  const handleBookSeat = () => {
    if (selectedSeat && selectedSeatDetails) {
      alert(`Successfully booked ${selectedSeatDetails.type} ${selectedSeat}!`);
      navigate('/');
    }
  };

  const getSeatIcon = (type: string) => {
    switch (type) {
      case 'desk': return '🖥️';
      case 'meeting-room': return '🏢';
      case 'phone-booth': return '📞';
      case 'lounge': return '🛋️';
      default: return '💺';
    }
  };

  const getSeatColor = (seat: Seat) => {
    if (!seat.available) return 'bg-red-200 border-red-300';
    if (selectedSeat === seat.id) return 'bg-blue-500 border-blue-600 text-white';
    return 'bg-green-200 border-green-300 hover:bg-green-300';
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case 'wifi': return <Wifi className="w-4 h-4" />;
      case 'monitor': return <Monitor className="w-4 h-4" />;
      case 'coffee': return <Coffee className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen p-4"
    >
      <div className="max-w-6xl mx-auto">
        <motion.button
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => navigate('/checkin-confirmation')}
          className="mb-6 flex items-center text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </motion.button>

        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Book Your Workspace</h1>
          <p className="text-gray-600">Select an available seat or space from the map below</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Area */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
          >
            <div className="flex items-center mb-4">
              <MapPin className="w-5 h-5 text-blue-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-800">Floor Plan - Level 2</h2>
            </div>

            <div className="relative bg-gray-50 rounded-xl p-4 min-h-96">
              {/* Floor plan background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl opacity-50"></div>
              
              {/* Seats */}
              {mockSeats.map((seat) => (
                <motion.button
                  key={seat.id}
                  whileHover={seat.available ? { scale: 1.1 } : {}}
                  whileTap={seat.available ? { scale: 0.95 } : {}}
                  onClick={() => handleSeatSelect(seat)}
                  disabled={!seat.available}
                  className={`absolute w-12 h-12 rounded-lg border-2 transition-all duration-200 flex items-center justify-center text-xs font-bold ${getSeatColor(seat)} ${!seat.available ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                  style={{ left: `${seat.x}%`, top: `${seat.y}%` }}
                  title={`${seat.type} ${seat.id} - ${seat.available ? 'Available' : 'Occupied'}`}
                >
                  <span className="text-lg">{getSeatIcon(seat.type)}</span>
                </motion.button>
              ))}

              {/* Legend */}
              <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-md">
                <h3 className="text-sm font-semibold mb-2">Legend</h3>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-green-200 border border-green-300 rounded mr-2"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-red-200 border border-red-300 rounded mr-2"></div>
                    <span>Occupied</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-blue-500 border border-blue-600 rounded mr-2"></div>
                    <span>Selected</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Selection Panel */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-6"
          >
            {/* Welcome Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Welcome back!</h3>
                  <p className="text-sm text-gray-600">{employee.name}</p>
                </div>
              </div>
            </div>

            {/* Selection Details */}
            {selectedSeatDetails ? (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Selected Space</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-semibold capitalize">{selectedSeatDetails.type.replace('-', ' ')}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">ID:</span>
                    <span className="font-semibold">{selectedSeatDetails.id}</span>
                  </div>
                  <div className="border-t pt-3">
                    <span className="text-gray-600 block mb-2">Amenities:</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedSeatDetails.amenities.map((amenity) => (
                        <div key={amenity} className="flex items-center bg-gray-100 rounded-full px-3 py-1">
                          {getAmenityIcon(amenity)}
                          <span className="ml-1 text-xs capitalize">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleBookSeat}
                  className="w-full mt-6 bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
                >
                  <Check className="w-5 h-5 mr-2" />
                  Book This Space
                </motion.button>
              </motion.div>
            ) : (
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                <div className="text-center text-gray-500">
                  <MapPin className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Select a space from the map to view details</p>
                </div>
              </div>
            )}

            {/* Stats */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Availability</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Available Desks:</span>
                  <span className="font-semibold text-green-600">
                    {mockSeats.filter(s => s.type === 'desk' && s.available).length} / {mockSeats.filter(s => s.type === 'desk').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Meeting Rooms:</span>
                  <span className="font-semibold text-green-600">
                    {mockSeats.filter(s => s.type === 'meeting-room' && s.available).length} / {mockSeats.filter(s => s.type === 'meeting-room').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phone Booths:</span>
                  <span className="font-semibold text-green-600">
                    {mockSeats.filter(s => s.type === 'phone-booth' && s.available).length} / {mockSeats.filter(s => s.type === 'phone-booth').length}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default BookSpacePage;