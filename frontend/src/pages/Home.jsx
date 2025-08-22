import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Home = () => (
  <>
    <Navbar />
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">Welcome to Haldiram</h1>
      <p>This is the home page.</p>
    </main>
    <Footer />
  </>
);

export default Home;
