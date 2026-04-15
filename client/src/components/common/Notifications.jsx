import React, { useState } from "react";

const Notifications = () => {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    {
      id: 1,
      title: "Distribution Alert",
      message: "Ration distribution starts from 1st April",
      time: "2 hours ago",
      type: "info",
    },
    {
      id: 2,
      title: "New Scheme",
      message: "Free food grains for senior citizens",
      time: "1 day ago",
      type: "success",
    },
    {
      id: 3,
      title: "Holiday Notice",
      message: "Shops closed on 15th April",
      time: "2 days ago",
      type: "warning",
    },
  ];

  return (
    <div className="notification-wrapper">
      <button
        className="notification-bell"
        onClick={() => setShowNotifications(!showNotifications)}
      >
        <i className="fas fa-bell"></i>
        <span className="badge">{notifications.length}</span>
      </button>

      {showNotifications && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h4>Notifications</h4>
            <button onClick={() => setShowNotifications(false)}>✕</button>
          </div>
          <div className="notification-list">
            {notifications.map((notif) => (
              <div className={`notification-item ${notif.type}`} key={notif.id}>
                <div className="notif-icon">
                  <i className="fas fa-bell"></i>
                </div>
                <div className="notif-content">
                  <h5>{notif.title}</h5>
                  <p>{notif.message}</p>
                  <small>{notif.time}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;
