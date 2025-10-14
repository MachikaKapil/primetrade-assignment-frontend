// src/components/Profile.js
import React, { useEffect, useState } from 'react';
import API from '../services/api';

function Profile() {
  const [profile, setProfile] = useState({ name: '', email: '' });

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await API.get('/auth/profile');
      setProfile(res.data);
    };
    fetchProfile();
  }, []);

  return (
    <div className="container mt-4" style={{ maxWidth: '500px' }}>
      <h3 className="text-center mb-3">Profile</h3>
      <div className="card p-3">
        <p><strong>Name:</strong> {profile.name}</p>
        <p><strong>Email:</strong> {profile.email}</p>
      </div>
    </div>
  );
}

export default Profile;
