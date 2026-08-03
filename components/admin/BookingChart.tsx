"use client";

import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import { TrendingUp } from "lucide-react";

interface Props {
  pending: number;
  approved: number;
  cancelled: number;
}

export default function BookingChart({
  pending,
  approved,
  cancelled,
}: Props) {

  const data = [
    { name: "Pending", value: pending,color: "#FACC15", },
    { name: "Approved", value: approved,color: "#22C55E", },
    { name: "Cancelled", value: cancelled,color: "#EF4444", },
  ];

   const total = pending + approved + cancelled;

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6 h-[370px] border border-gray-200">
     
     {/* Header */}
      <div className="flex justify-between items-start mb-8">

<div>
      <h2 className="text-xl font-bold text-gray-800">
        Booking Analytics
      </h2>
       <p className="text-sm text-gray-500 mt-1">
            Reservation status overview
          </p>
        </div>

         <div className="flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
          <TrendingUp size={16} />
          {total} Total
        </div>

        </div>

         {/* Chart */}
      <div className="h-[280px]">

      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data}>
          <CartesianGrid
              strokeDasharray="4 4"
              vertical={false}
            />
           <XAxis
              dataKey="name"
              tick={{ fill: "#6B7280" }}
              axisLine={false}
              tickLine={false}
            />
           <Tooltip
              cursor={{ fill: "#F3F4F6" }}
            />
          <Bar dataKey="value" fill="#f59e0b" radius={[12, 12, 0, 0]} >
               {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={entry.color}
                />
              ))}
            </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
     {/* Bottom Summary */}

       <div className="grid grid-cols-3 gap-4 mt-8">

        <div className="bg-yellow-50 rounded-xl p-4 text-center">
          <p className="text-yellow-600 font-medium">
            Pending
          </p>

          <h3 className="text-3xl font-bold mt-2">
            {pending}
          </h3>
        </div>

         <div className="bg-green-50 rounded-xl p-4 text-center">
          <p className="text-green-600 font-medium">
            Approved
          </p>

          <h3 className="text-3xl font-bold mt-2">
            {approved}
          </h3>
        </div>

        <div className="bg-red-50 rounded-xl p-4 text-center">
          <p className="text-red-600 font-medium">
            Cancelled
          </p>

          <h3 className="text-3xl font-bold mt-2 ">
            {cancelled}
          </h3>
        </div>

         </div>

    </div>

  );
}