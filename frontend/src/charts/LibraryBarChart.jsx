import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const LibraryBarChart = ({ data, title }) => {
  return (
    <div className="bg-base-100 rounded-lg shadow-lg p-4">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="issued" fill="#3b82f6" />
          <Bar dataKey="returned" fill="#10b981" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LibraryBarChart;