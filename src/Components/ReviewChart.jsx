import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ReviewChart = ({ ratings }) => {
  return (
    <div className="p-6 max-md:bg-transparent max-md:shadow-none rounded-xl h-80 bg-white shadow-md">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">User Ratings</h2>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart
          layout="vertical"
          data={ratings}
          margin={{ top: 10, right: 30, left: 50, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
          <XAxis type="number" />
          <YAxis dataKey="name" type="category" />
          <Tooltip />
          <Bar dataKey="count" fill="#7941E8" radius={[0, 8, 8, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ReviewChart;
