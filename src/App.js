import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";

import { Doughnut, Line } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
);

export default function App() {

  const revenueData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Revenue",
        data: [8, 11, 7, 9, 12, 10],
        borderColor: "#2563eb",
        backgroundColor: "#2563eb",
      },
    ],
  };

  const portfolioData = {
    labels: ["FFS", "IP", "CMO"],
    datasets: [
      {
        data: [42, 18, 10],
        backgroundColor: ["#22c55e", "#eab308", "#ef4444"],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-white p-6">

        <h1 className="text-3xl font-bold mb-10">
          PM Clarity
        </h1>

        <nav className="space-y-4">

          <div className="bg-blue-600 rounded-xl p-4">
            Dashboard
          </div>

          <div className="hover:bg-slate-800 rounded-xl p-4 cursor-pointer">
            Project Portfolio
          </div>

          <div className="hover:bg-slate-800 rounded-xl p-4 cursor-pointer">
            FFS Review
          </div>

          <div className="hover:bg-slate-800 rounded-xl p-4 cursor-pointer">
            IP Review
          </div>

          <div className="hover:bg-slate-800 rounded-xl p-4 cursor-pointer">
            Budget Tracking
          </div>

          <div className="hover:bg-slate-800 rounded-xl p-4 cursor-pointer">
            Delay Escalations
          </div>

          <div className="hover:bg-slate-800 rounded-xl p-4 cursor-pointer">
            Reports
          </div>

        </nav>

        <div className="mt-16 bg-slate-800 rounded-2xl p-5">

          <h3 className="font-semibold mb-2">
            Portfolio Summary
          </h3>

          <p className="text-slate-400 text-sm">
            70 Active Projects
          </p>

          <p className="text-green-400 text-sm mt-2">
            51 On Track
          </p>

          <p className="text-red-400 text-sm">
            13 Delayed
          </p>

        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">

          <div>
            <h2 className="text-4xl font-bold text-slate-800">
              Enterprise Portfolio Dashboard
            </h2>

            <p className="text-slate-500 mt-2">
              Live Project Monitoring & Financial Governance
            </p>
          </div>

          <div className="flex gap-3">

            <button className="bg-white shadow-lg rounded-2xl px-5 py-3">
              Export Excel
            </button>

            <button className="bg-blue-600 text-white shadow-lg rounded-2xl px-5 py-3">
              Generate Report
            </button>

          </div>

        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <p className="text-slate-500">Total Portfolio</p>
            <h3 className="text-5xl font-bold mt-3">70</h3>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <p className="text-slate-500">Revenue Forecast</p>
            <h3 className="text-5xl font-bold mt-3">₹85Cr</h3>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <p className="text-slate-500">Delayed Projects</p>
            <h3 className="text-5xl font-bold mt-3 text-red-600">
              13
            </h3>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <p className="text-slate-500">Projects On Track</p>
            <h3 className="text-5xl font-bold mt-3 text-green-600">
              51
            </h3>
          </div>

        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

          <div className="bg-white rounded-3xl p-6 shadow-lg">

            <h3 className="text-2xl font-bold mb-5">
              Revenue Trend
            </h3>

            <Line data={revenueData} />

          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">

            <h3 className="text-2xl font-bold mb-5">
              Portfolio Distribution
            </h3>

            <Doughnut data={portfolioData} />

          </div>

        </div>

        {/* Table */}
        <div className="bg-white rounded-3xl p-6 shadow-lg overflow-auto">

          <div className="flex justify-between items-center mb-6">

            <h3 className="text-2xl font-bold">
              Project Governance Table
            </h3>

            <div className="flex gap-3">

              <button className="border rounded-xl px-4 py-2">
                Kanban
              </button>

              <button className="border rounded-xl px-4 py-2">
                Gantt
              </button>

            </div>

          </div>

          <table className="w-full">

            <thead>

              <tr className="bg-slate-100 text-left">

                <th className="p-4">Code</th>
                <th className="p-4">Project</th>
                <th className="p-4">Client</th>
                <th className="p-4">Market</th>
                <th className="p-4">Budget</th>
                <th className="p-4">Status</th>

              </tr>

            </thead>

            <tbody>

              <tr className="border-b">

                <td className="p-4">FFS-101</td>

                <td className="p-4 font-semibold">
                  Apalutamide Tablets
                </td>

                <td className="p-4">ABC Pharma</td>

                <td className="p-4">US</td>

                <td className="p-4">₹4.5Cr</td>

                <td className="p-4">

                  <span className="bg-green-100 text-green-700 rounded-full px-4 py-2">
                    On Track
                  </span>

                </td>

              </tr>

              <tr className="border-b">

                <td className="p-4">IP-202</td>

                <td className="p-4 font-semibold">
                  Ruxolitinib
                </td>

                <td className="p-4">XYZ Labs</td>

                <td className="p-4">EU</td>

                <td className="p-4">₹6.2Cr</td>

                <td className="p-4">

                  <span className="bg-red-100 text-red-700 rounded-full px-4 py-2">
                    Delayed
                  </span>

                </td>

              </tr>

            </tbody>

          </table>

        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

          {/* Delay Matrix */}
          <div className="bg-white rounded-3xl p-6 shadow-lg">

            <h3 className="text-2xl font-bold mb-5">
              Delay Escalation Matrix
            </h3>

            <div className="space-y-4">

              <div className="border rounded-2xl p-4">

                <div className="flex justify-between">

                  <h4 className="font-semibold">
                    Ruxolitinib - Technical Delay
                  </h4>

                  <span className="text-red-600">
                    Level 2 Escalation
                  </span>

                </div>

                <p className="text-slate-500 mt-2">
                  Analytical validation pending due to impurity issue.
                </p>

              </div>

              <div className="border rounded-2xl p-4">

                <div className="flex justify-between">

                  <h4 className="font-semibold">
                    Injectable Project - Vendor Delay
                  </h4>

                  <span className="text-yellow-600">
                    Level 1 Escalation
                  </span>

                </div>

                <p className="text-slate-500 mt-2">
                  API procurement delayed due to logistics issue.
                </p>

              </div>

            </div>

          </div>

          {/* Features */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-lg">

            <h3 className="text-2xl font-bold mb-5">
              Key Features Included
            </h3>

            <div className="grid grid-cols-2 gap-4">

              <div className="bg-slate-800 rounded-2xl p-4">

                <h4 className="font-semibold mb-2">
                  Governance
                </h4>

                <p className="text-slate-400 text-sm">
                  Portfolio visibility & escalation tracking
                </p>

              </div>

              <div className="bg-slate-800 rounded-2xl p-4">

                <h4 className="font-semibold mb-2">
                  Finance
                </h4>

                <p className="text-slate-400 text-sm">
                  Budget vs actual monitoring
                </p>

              </div>

              <div className="bg-slate-800 rounded-2xl p-4">

                <h4 className="font-semibold mb-2">
                  Planning
                </h4>

                <p className="text-slate-400 text-sm">
                  Milestones & dependencies
                </p>

              </div>

              <div className="bg-slate-800 rounded-2xl p-4">

                <h4 className="font-semibold mb-2">
                  Reporting
                </h4>

                <p className="text-slate-400 text-sm">
                  Excel/PDF exports
                </p>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}