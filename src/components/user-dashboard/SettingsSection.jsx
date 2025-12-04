import React from "react";

const SettingsSection = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
      <h2 className="text-xl font-semibold mb-4">Settings</h2>

      <div className="space-y-6">
        <div>
          <p className="font-medium">Profile Settings</p>
          <p className="text-gray-500 text-sm">
            Update your profile information.
          </p>
        </div>

        <div>
          <p className="font-medium">Notifications</p>
          <p className="text-gray-500 text-sm">
            Manage email & SMS updates.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsSection;
