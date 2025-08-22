import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Profile = () => (
  <>
    <Navbar />
    <main className="p-8">
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      <p>User profile details go here.</p>
    </main>
    <Footer />
  </>
);

export default Profile;
