import React, { useState, useEffect } from "react";
import { Clock, MapPin, Users } from "lucide-react";
import { useUser } from "../../hook/useUser";

const formatTime = (date: Date) => {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
};
interface HeaderProps {
  onHomeClick: () => void;
}
const Header: React.FC<HeaderProps> = ({ onHomeClick }) => {
  const { user } = useUser(); // get user but ignore visitorCount from hook
  const [currentTime, setCurrentTime] = useState(new Date());
  const [location, setLocation] = useState("Getting location...");
  const [visitorCount, setVisitorCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setLocation("Pet City, CA");
        },
        () => {
          setLocation("Location unavailable");
        }
      );
    } else {
      setLocation("Geolocation not supported");
    }
  }, []);

  // This effect handles visitor count increment on each page load
  useEffect(() => {
    const storedCount = localStorage.getItem("visitorCount");
    const count = storedCount ? parseInt(storedCount, 10) : 0;
    const newCount = count + 1;

    localStorage.setItem("visitorCount", newCount.toString());
    setVisitorCount(newCount);
  }, []);

  return (
    <header className="bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg mx-auto">
      <div className="container mx-auto w-[90%] py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <h1
              className="text-2xl md:text-3xl font-bold cursor-pointer font-per"
              onClick={onHomeClick}
            >
              Furever Care
            </h1>
            {/* <img src="logo.jpg" alt="logo" className="" /> */}
            {user && (
              <p className="text-blue-100 mt-1 font-semibold text-[1.2em]">
                Welcome back, <span className="font-semibold">{user.name}</span>
                !
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-6 text-[1.2em] text-white font-semibold">
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>{formatTime(currentTime)}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={16} />
              <span>{visitorCount.toLocaleString()} visitors</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
