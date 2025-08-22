import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PriceTable from '../components/PriceTable';

const plans = [
  { name: 'Basic', price: '$10', type: 'Standard' },
  { name: 'VIP', price: '$50', type: 'VIP' },
];

const Pricing = () => (
  <>
    <Navbar />
    <main className="p-8">
      <h2 className="text-2xl font-bold mb-4">Pricing</h2>
      <PriceTable plans={plans} />
    </main>
    <Footer />
  </>
);

export default Pricing;
