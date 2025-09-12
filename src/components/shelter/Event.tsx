import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Users, Heart, Gift } from 'lucide-react';
import mockData from '../../data/mockData.json';

const Events: React.FC = () => {
  const { shelterEvents } = mockData;
  // const [selectedEvent, setSelectedEvent] = useState<number | null>(null);

  const additionalEvents = [
    {
      title: "Holiday Pet Photo Session",
      date: "2025-01-20",
      time: "10:00 AM - 4:00 PM",
      description: "Professional pet photography session for the holidays. Bring your furry friends for beautiful portraits!",
      location: "Pet Haven Main Hall",
      cost: "Free",
      capacity: "50 pets",
      registered: 23
    },
    {
      title: "Volunteer Training Day",
      date: "2025-01-15",
      time: "9:00 AM - 3:00 PM",
      description: "Comprehensive training for new volunteers including animal handling, adoption process, and facility orientation.",
      location: "Training Center",
      cost: "Free",
      capacity: "20 people",
      registered: 18
    },
    {
      title: "Senior Pet Adoption Special",
      date: "2025-02-10",
      time: "11:00 AM - 5:00 PM",
      description: "Special event focusing on finding homes for senior pets (7+ years). Reduced adoption fees and extended support.",
      location: "Entire Facility",
      cost: "Reduced fees",
      capacity: "All senior pets",
      registered: 45
    },
    {
      title: "Pet First Aid Workshop",
      date: "2025-02-18",
      time: "2:00 PM - 5:00 PM",
      description: "Learn essential first aid skills for pets including CPR, wound care, and emergency response techniques.",
      location: "Education Room",
      cost: "$25",
      capacity: "15 people",
      registered: 8
    }
  ];

  const allEvents = [
    ...shelterEvents.map((event, index) => ({
      ...event,
      time: index === 0 ? "10:00 AM - 4:00 PM" : "1:00 PM - 6:00 PM",
      location: "Pet Haven Shelter",
      cost: index === 0 ? "Reduced fees" : "Free",
      capacity: index === 0 ? "All available pets" : "30 people",
      registered: index === 0 ? 67 : 24
    })),
    ...additionalEvents
  ];

  const handleRSVP = (eventTitle: string) => {
    alert(`Thank you for your interest in "${eventTitle}"! This is a demo - please contact the shelter directly to register.`);
  };

  const isEventPast = (eventDate: string) => {
    return new Date(eventDate) < new Date();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <div className="space-y-8">
        <div className="text-center">
          <Calendar size={64} className="mx-auto text-purple-500 mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Upcoming Events</h2>
          <p className="text-gray-600">Join our community events and help make a difference</p>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8 mb-8 w-[90%] mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Get Involved</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Heart size={24} className="text-purple-600" />
              </div>
              <h4 className="font-semibold mb-2">Adoption Events</h4>
              <p className="text-sm text-gray-600">Meet adoptable pets in a relaxed, fun environment</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Users size={24} className="text-blue-600" />
              </div>
              <h4 className="font-semibold mb-2">Volunteer Opportunities</h4>
              <p className="text-sm text-gray-600">Help us care for animals and support our mission</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Gift size={24} className="text-green-600" />
              </div>
              <h4 className="font-semibold mb-2">Fundraising Events</h4>
              <p className="text-sm text-gray-600">Support our shelter through community fundraising</p>
            </div>
          </div>
        </div>

        <div className="space-y-6 w-[90%] mx-auto">
          {allEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${
                isEventPast(event.date) ? 'opacity-60' : ''
              }`}
            >
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-purple-100 rounded-lg">
                        <Calendar className="text-purple-600" size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-xl text-gray-800 mb-2">
                          {event.title}
                          {isEventPast(event.date) && (
                            <span className="ml-2 text-sm bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                              Past Event
                            </span>
                          )}
                        </h3>
                        <p className="text-gray-600 mb-4">{event.description}</p>

                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2 text-gray-600">
                            <Calendar size={16} />
                            <span>{formatDate(event.date)}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Clock size={16} />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <MapPin size={16} />
                            <span>{event.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Users size={16} />
                            <span>{event.registered} registered / {event.capacity}</span>
                          </div>
                        </div>

                        {event.cost && (
                          <div className="mt-3">
                            <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                              {event.cost}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="lg:text-right ">
                    {!isEventPast(event.date) && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleRSVP(event.title)}
                        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                      >
                        RSVP Now
                      </motion.button>
                    )}
                    <div className="mt-3 text-sm text-gray-500">
                      {new Date(event.date).getTime() - new Date().getTime() > 0 ? (
                        `In ${Math.ceil((new Date(event.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days`
                      ) : (
                        'Event completed'
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Calendar Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8 w-[90%] mx-auto"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-4">Event Calendar Overview</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">{allEvents.length}</div>
              <div className="text-sm text-gray-600">Total Events</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {allEvents.filter(event => !isEventPast(event.date)).length}
              </div>
              <div className="text-sm text-gray-600">Upcoming</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {allEvents.reduce((sum, event) => sum + event.registered, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Registrations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">12</div>
              <div className="text-sm text-gray-600">Monthly Average</div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
            >
              View Full Calendar
            </motion.button>
          </div>
        </motion.div>

        {/* Stay Connected */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-8 w-[90%] mx-auto">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Stay Connected</h3>
          <p className="text-gray-600 mb-6">
            Never miss an event! Subscribe to our newsletter and follow us on social media for the latest updates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
            >
              Subscribe
            </motion.button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Events;
