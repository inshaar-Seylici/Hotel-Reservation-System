import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import { FaUsers, FaHotel, FaBed, FaClipboardList, FaMoneyBillWave,} from "react-icons/fa";

import { getDashboardReport } from "../services/reportService";
 
import {Chart as ChartJS,CategoryScale,LinearScale,BarElement,ArcElement,Tooltip,Legend,} from "chart.js";

import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);


function Dashboard() {

  const [report, setReport] = useState(null);

  useEffect(() => {
    loadReport();
  }, []);

  const loadReport = async () => {
    try {
      const response = await getDashboardReport();
      setReport(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!report) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading...
      </div>
    );
  }

  const roomChartData = {
    labels: [
      "Available",
      "Booked",
      "Occupied",
    ],

    datasets: [
      {
        data: [
          report.availableRooms,
          report.bookedRooms,
          report.occupiedRooms,
        ],

        backgroundColor: [
          "#22c55e",
          "#f59e0b",
          "#ef4444",
        ],
      },
    ],
  };

  
  const revenueChartData = {
    labels: [
      "Reservations",
      "Payments",
    ],

    datasets: [
      {
        label: "Hotel Statistics",

        data: [
          report.totalReservations,
          report.totalPayments,
        ],

        backgroundColor: [
          "#3b82f6",
          "#10b981",
        ],
      },
    ],
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          <div className="flex justify-between items-center mb-8">

            <div>

              <h1 className="text-4xl font-bold text-gray-800">
                Dashboard
              </h1>

              <p className="text-gray-500 mt-2">
                Hotel Reservation System Statistics
              </p>

            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {/* ... */}
                        {/* Total Users */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500">Total Users</p>
                  <h2 className="text-4xl font-bold mt-3">
                    {report.totalUsers}
                  </h2>
                </div>

                <div className="bg-blue-100 p-4 rounded-full">
                  <FaUsers className="text-blue-600 text-3xl" />
                </div>
              </div>
            </div>

            {/* Customers */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500">Customers</p>
                  <h2 className="text-4xl font-bold mt-3">
                    {report.totalCustomers}
                  </h2>
                </div>

                <div className="bg-green-100 p-4 rounded-full">
                  <FaUsers className="text-green-600 text-3xl" />
                </div>
              </div>
            </div>

            {/* Rooms */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500">Rooms</p>
                  <h2 className="text-4xl font-bold mt-3">
                    {report.totalRooms}
                  </h2>
                </div>

                <div className="bg-purple-100 p-4 rounded-full">
                  <FaHotel className="text-purple-600 text-3xl" />
                </div>
              </div>
            </div>

            {/* Available */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500">Available Rooms</p>
                  <h2 className="text-4xl font-bold mt-3">
                    {report.availableRooms}
                  </h2>
                </div>

                <div className="bg-cyan-100 p-4 rounded-full">
                  <FaBed className="text-cyan-600 text-3xl" />
                </div>
              </div>
            </div>

            {/* Booked */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500">Booked Rooms</p>
                  <h2 className="text-4xl font-bold mt-3">
                    {report.bookedRooms}
                  </h2>
                </div>

                <div className="bg-yellow-100 p-4 rounded-full">
                  <FaBed className="text-yellow-600 text-3xl" />
                </div>
              </div>
            </div>

            {/* Occupied */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500">Occupied Rooms</p>
                  <h2 className="text-4xl font-bold mt-3">
                    {report.occupiedRooms}
                  </h2>
                </div>

                <div className="bg-red-100 p-4 rounded-full">
                  <FaBed className="text-red-600 text-3xl" />
                </div>
              </div>
            </div>

            {/* Reservations */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500">Reservations</p>
                  <h2 className="text-4xl font-bold mt-3">
                    {report.totalReservations}
                  </h2>
                </div>

                <div className="bg-indigo-100 p-4 rounded-full">
                  <FaClipboardList className="text-indigo-600 text-3xl" />
                </div>
              </div>
            </div>

            {/* Payments */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500">Payments</p>
                  <h2 className="text-4xl font-bold mt-3">
                    {report.totalPayments}
                  </h2>
                </div>

                <div className="bg-blue-100 p-4 rounded-full">
                  <FaMoneyBillWave className="text-blue-600 text-3xl" />
                </div>
              </div>
            </div>
                        {/* Revenue */}
            <div className="col-span-1 md:col-span-2 xl:col-span-4 bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl shadow-xl p-8 text-white">

              <div className="flex justify-between items-center">

                <div>

                  <p className="text-lg opacity-90">
                    Total Revenue
                  </p>

                  <h1 className="text-5xl font-bold mt-3">
                    ${report.totalRevenue}
                  </h1>

                  <p className="mt-3 opacity-80">
                    Total income received from completed payments.
                  </p>

                </div>

                <FaMoneyBillWave className="text-7xl opacity-30" />

              </div>

            </div>

          </div>

          {/* Charts */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">

            {/* Pie Chart */}

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <h2 className="text-2xl font-bold mb-6">
                Room Status
              </h2>

              <Pie data={roomChartData} />

            </div>

            {/* Bar Chart */}

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <h2 className="text-2xl font-bold mb-6">
                Reservations vs Payments
              </h2>

              <Bar data={revenueChartData} />

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;

