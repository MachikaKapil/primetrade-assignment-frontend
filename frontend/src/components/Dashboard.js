// src/components/Dashboard.js
import React from 'react';
import Navbar from './Navbar';
import TaskList from './TaskList';

function Dashboard() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2>Dashboard</h2>
        <TaskList />
      </div>
    </>
  );
}

export default Dashboard;
