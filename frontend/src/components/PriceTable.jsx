import React from 'react';

const PriceTable = ({ plans }) => (
  <table className="min-w-full bg-white border border-gray-200">
    <thead>
      <tr>
        <th className="py-2 px-4 border-b">Plan</th>
        <th className="py-2 px-4 border-b">Price</th>
        <th className="py-2 px-4 border-b">Type</th>
      </tr>
    </thead>
    <tbody>
      {plans.map((plan, idx) => (
        <tr key={idx}>
          <td className="py-2 px-4 border-b">{plan.name}</td>
          <td className="py-2 px-4 border-b">{plan.price}</td>
          <td className="py-2 px-4 border-b">{plan.type}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default PriceTable;
