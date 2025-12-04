import React from "react";

const NotificationToast = ({ message }) => {
  if (!message) return null;

  return (
    <div className="fixed top-6 right-6 bg-[#00A2FF] text-white p-4 rounded-xl shadow-xl">
      {message}
    </div>
  );
};

export default NotificationToast;
