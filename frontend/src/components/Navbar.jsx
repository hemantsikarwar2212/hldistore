import React from 'react';

const Navbar = () => (
  <nav className="bg-gray-800 p-4 text-white flex justify-between items-center">
    <div className="font-bold text-xl">Haldiram</div>
    <div>
      <a href="/" className="mx-2">Home</a>
      <a href="/pricing" className="mx-2">Pricing</a>
      <a href="/dashboard" className="mx-2">Dashboard</a>
      <a href="/profile" className="mx-2">Profile</a>
    </div>
  </nav>
);

export default Navbar;
