import { useEffect, useState, memo } from "react";
import { FaBell, FaExclamationCircle, FaMoneyBillWave, FaBullhorn, FaCheckCircle } from "react-icons/fa";

import {
  getNotifications,
  markNotificationRead
} from "../services/notificationApi";
import NotificationDropdown from "./NotificationDropdown";

function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(() => {
      fetchNotifications();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      const data = await getNotifications();
      setNotifications(data);
    } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const handleRead = async (id) => {
    await markNotificationRead(id);
    fetchNotifications();
  };

  const getIcon = (type) => {
    switch (type) {
      case "complaint":
        return <FaExclamationCircle className="text-orange-500" />;
      case "donation":
        return <FaMoneyBillWave className="text-green-600" />;
      case "campaign":
        return <FaBullhorn className="text-blue-500" />;
      default:
        return <FaCheckCircle className="text-purple-500" />;
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative text-2xl"
      >
        <FaBell />
        {unreadCount > 0 && (
          <span
            className="
              absolute
              -top-2
              -right-2
              bg-red-600
              text-white
              rounded-full
              w-5
              h-5
              flex
              items-center
              justify-center
              text-xs
            "
          >
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <NotificationDropdown
          notifications={notifications}
          handleRead={handleRead}
        />
      )}
    </div>
  );
}

export default NotificationBell;