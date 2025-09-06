import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const UserProfile = () => {
  const { user, isAuthenticated, loading } = useSelector((state) => state.auth);
  return (
    <div className="min-h-screen">
      <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
        <h2 className="text-2xl font-bold mb-4">User Profile</h2>
        <div className="space-y-2">
          <p>
            <strong>Name:</strong> {user?.name}
          </p>
          <p>
            <strong>Email:</strong> {user?.email}
          </p>
          <p>
            <strong>Role:</strong> {user?.role}
          </p>
          {/* Add more user fields if needed */}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
