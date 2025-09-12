import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, CheckCircle, XCircle } from 'lucide-react';
import mockData from '../../data/mockData.json';

const Appointments: React.FC = () => {
  const { veterinarians } = mockData;
  const vet = veterinarians[0];
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  
  const allSlots = [...vet.availableSlots, ...vet.bookedSlots].sort();

  const handleSlotClick = (slot: string, isBooked: boolean) => {
    if (isBooked) {
      alert(`Appointment at ${slot} is already booked.`);
    } else {
      alert(`Time slot ${slot} is available for booking.`);
    }
  };

  const getUpcomingAppointments = () => [
    {
      id: 1,
      time: '10:00 AM',
      date: 'Today',
      patient: 'Max (Golden Retriever)',
      owner: 'John Smith',
      type: 'Regular Checkup',
      status: 'confirmed'
    },
    {
      id: 2,
      time: '3:00 PM',
      date: 'Today',
      patient: 'Bella (Persian Cat)',
      owner: 'Sarah Johnson',
      type: 'Vaccination',
      status: 'confirmed'
    },
    {
      id: 3,
      time: '11:00 AM',
      date: 'Tomorrow',
      patient: 'Charlie (Beagle)',
      owner: 'Mike Davis',
      type: 'Surgery Consultation',
      status: 'pending'
    },
  ];

  const upcomingAppointments = getUpcomingAppointments();

  return (
    <div className="space-y-8">
      <div className="text-center">
        <Calendar size={64} className="mx-auto text-blue-500 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Appointment Management</h2>
        <p className="text-gray-600">Manage your schedule and appointments</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 w-[90%] mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6">Today's Schedule</h3>
          
          <div className="mb-6">
            <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
              Select Date
            </label>
            <input
              type="date"
              id="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {allSlots.map((slot) => {
              const isBooked = vet.bookedSlots.includes(slot);
              return (
                <motion.button
                  key={slot}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSlotClick(slot, isBooked)}
                  className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                    isBooked
                      ? 'border-red-200 bg-red-50 text-red-700'
                      : 'border-green-200 bg-green-50 text-green-700 hover:border-green-300'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    {isBooked ? <XCircle size={16} /> : <CheckCircle size={16} />}
                    <span className="font-semibold">{slot}</span>
                  </div>
                  <div className="text-xs mt-1">
                    {isBooked ? 'Booked' : 'Available'}
                  </div>
                </motion.button>
              );
            })}
          </div>
          
          <div className="mt-6 flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-100 border-2 border-green-200 rounded"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-100 border-2 border-red-200 rounded"></div>
              <span>Booked</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6">Upcoming Appointments</h3>
          
          <div className="space-y-4">
            {upcomingAppointments.map((appointment, index) => (
              <motion.div
                key={appointment.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-lg border-l-4 ${
                  appointment.status === 'confirmed' 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-yellow-500 bg-yellow-50'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock size={16} className="text-gray-500" />
                      <span className="font-semibold text-gray-800">
                        {appointment.time} - {appointment.date}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-1">
                      <User size={16} className="text-gray-500" />
                      <span className="font-medium">{appointment.patient}</span>
                    </div>
                    
                    <div className="text-sm text-gray-600 mb-1">
                      Owner: {appointment.owner}
                    </div>
                    
                    <div className="text-sm text-gray-600">
                      Type: {appointment.type}
                    </div>
                  </div>
                  
                  <div className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    appointment.status === 'confirmed'
                      ? 'bg-green-200 text-green-800'
                      : 'bg-yellow-200 text-yellow-800'
                  }`}>
                    {appointment.status}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8 w-[90%] mx-auto">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Weekly Overview</h3>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">23</div>
            <div className="text-sm text-gray-600">Total Appointments</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">18</div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600">3</div>
            <div className="text-sm text-gray-600">Pending</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600">2</div>
            <div className="text-sm text-gray-600">Cancelled</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointments;