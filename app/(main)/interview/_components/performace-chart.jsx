"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useEffect, useState } from "react";
import { format } from "date-fns";

export default function PerformanceChart({ assessments }) {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (assessments) {
      const formattedData = assessments.map((assessment) => ({
        date: format(new Date(assessment.createdAt), "MMM dd"),
        score: assessment.quizScore,
      }));
      setChartData(formattedData);
    }
  }, [assessments]);

  return (
    <Card className="border border-gray-200 shadow-lg rounded-2xl bg-gradient-to-br from-white to-blue-50">
  <CardHeader>
    <CardTitle className="text-6xl font-extrabold bg-gradient-to-r from-blue-600 via-teal-400 to-indigo-600 bg-clip-text text-transparent drop-shadow-2xl tracking-tight animate-fadeUp">
      Performance Trend
    </CardTitle>
    <CardDescription className="text-indigo-600 font-medium">
      Your quiz scores over time
    </CardDescription>
  </CardHeader>
  <CardContent>
    <div className="h-[300px] rounded-xl shadow-inner bg-white p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
          <XAxis
            dataKey="date"
            tick={{ fill: '#4f46e5', fontWeight: '500' }}
            axisLine={{ stroke: '#c7d2fe' }}
            tickLine={false}
            padding={{ left: 10, right: 10 }}
          />
          <YAxis
            domain={[0, 100]}
            tickFormatter={(tick) => `${tick}%`}
            tick={{ fill: '#4f46e5', fontWeight: '500' }}
            axisLine={{ stroke: '#c7d2fe' }}
            tickLine={false}
            padding={{ top: 10, bottom: 10 }}
          />
          <Tooltip
            wrapperStyle={{ outline: "none" }}
            content={({ active, payload }) => {
              if (active && payload?.length) {
                return (
                  <div className="bg-white border border-indigo-300 rounded-lg p-3 shadow-lg text-indigo-700">
                    <p className="text-sm font-semibold">
                      Score: {payload[0].value}%
                    </p>
                    <p className="text-xs text-indigo-400">
                      {payload[0].payload.date}
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="url(#line-gradient)"
            strokeWidth={3}
            dot={{ r: 4, stroke: 'white', strokeWidth: 2 }}
            activeDot={{ r: 6, stroke: 'white', strokeWidth: 3 }}
          />
          <defs>
            <linearGradient id="line-gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
        </LineChart>
      </ResponsiveContainer>
    </div>
  </CardContent>
</Card>

  );
}
