// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container mt-5 text-center">
      <h1>Welcome to TaskApp</h1>
      <p className="lead">A simple and secure task management app.</p>
      <Link to="/login" className="btn btn-primary me-2">Login</Link>
      <Link to="/signup" className="btn btn-success">Sign Up</Link>
    </div>
  );
}

export default Home;
