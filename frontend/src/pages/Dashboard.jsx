import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Dashboard = () => (
  <>
    <Navbar />
    <main className="p-8">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <p>Welcome to your dashboard.</p>
    </main>
    <Footer />
  </>
);

export default Dashboard;
