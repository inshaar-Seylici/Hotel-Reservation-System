import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSignInAlt,
  FaSignOutAlt,
} from "react-icons/fa";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getReservations,
  deleteReservation,
  checkInReservation,
  checkOutReservation,
} from "../services/reservationService";

function Reservations() {
  const navigate = useNavigate();

  const [reservations, setReservations] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    try {
      const response = await getReservations();
      setReservations(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this reservation?")) return;

    try {
      await deleteReservation(id);

      toast.success ("Reservation deleted successfully");

      loadReservations();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  const handleCheckIn = async (id) => {
    try {
      const response = await checkInReservation(id);

      alert(response.data.message);

      loadReservations();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Check In failed"
      );
    }
  };

  const handleCheckOut = async (id) => {
    try {
      const response = await checkOutReservation(id);

      alert(response.data.message);

      loadReservations();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Check Out failed"
      );
    }
  };

  const filteredReservations = reservations.filter(
    (reservation) =>
      reservation.customer?.fullName
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  const getStatusBadge = (status) => {
  switch (status) {
    case "Booked":
      return (
        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
          Booked
        </span>
      );

    case "Checked-In":
      return (
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
          Checked-In
        </span>
      );

    case "Checked-Out":
      return (
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
          Checked-Out
        </span>
      );

    case "Cancelled":
      return (
        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
          Cancelled
        </span>
      );

    default:
      return (
        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
          {status}
        </span>
      );
  }
};


  

const getPaymentBadge = (status) => {
  
  switch (status) {
    case "Paid":
      return (
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
          Paid
        </span>
      );

    case "Unpaid":
      return (
        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
          Unpaid
        </span>
      );

    default:
      return (
        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
          {status}
        </span>
      );
  }
};

  
    return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <div className="bg-white rounded-xl shadow-sm p-6">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                Reservations
              </h2>

              <button
                onClick={() => navigate("/reservations/add")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <FaPlus />
                Add Reservation
              </button>
            </div>

            <div className="mb-4">
              <input
                type="text"
                placeholder="Search Customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border p-2 rounded-lg w-72"
              />
            </div>

            <table className="w-full border border-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left">ID</th>
                  <th className="p-3 text-left">Customer</th>
                  <th className="p-3 text-left">Room</th>
                  <th className="p-3 text-left">Check In</th>
                  <th className="p-3 text-left">Check Out</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Payment</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredReservations.length > 0 ? (

                  filteredReservations.map((reservation) => (
                    <tr
                      key={reservation.reservationId}
                      className="border-t hover:bg-gray-50"
                    >
                      <td className="p-3">
                        {reservation.reservationId}
                      </td>

                      <td className="p-3">
                        {reservation.customer?.fullName}
                      </td>

                      <td className="p-3">
                        Room {reservation.room?.roomNumber}
                      </td>

                      <td className="p-3">
                        {new Date(
                          reservation.checkInDate
                        ).toLocaleDateString()}
                      </td>

                      <td className="p-3">
                        {new Date(
                          reservation.checkOutDate
                        ).toLocaleDateString()}
                      </td>

                     <td className="p-3">
                      {getStatusBadge(reservation.status)}
                    </td>

                    <td className="p-3">
                      {getPaymentBadge(reservation.paymentStatus)}
                    </td>

                    <td className="p-3">

                        <div className="flex flex-wrap gap-2 items-center">

                          {reservation.status === "Booked" && (
                            <button
                              onClick={() =>
                                handleCheckIn(
                                  reservation.reservationId
                                )
                              }
                              className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg flex items-center gap-2"
                            >
                              <FaSignInAlt />
                              Check In
                            </button>
                          )}

                          {reservation.status === "Checked-In" && (
                            <button
                              onClick={() =>
                                handleCheckOut(
                                  reservation.reservationId
                                )
                              }
                              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg flex items-center gap-2"
                            >
                              <FaSignOutAlt />
                              Check Out
                            </button>
                          )}

                          <FaEdit
                            onClick={() => {
                              if (reservation.status === "Booked") {
                                navigate(
                                  `/reservations/edit/${reservation.reservationId}`
                                );
                              }
                            }}
                            className={`text-lg ${
                              reservation.status === "Booked"
                                ? "text-green-600 cursor-pointer"
                                : "text-gray-400 cursor-not-allowed"
                            }`}
                          />

                          <FaTrash
                            onClick={() => {
                              if (
                                reservation.status !==
                                "Checked-In"
                              ) {
                                handleDelete(
                                  reservation.reservationId
                                );
                              }
                            }}
                            className={`text-lg ${
                              reservation.status ===
                              "Checked-In"
                                ? "text-gray-400 cursor-not-allowed"
                                : "text-red-600 cursor-pointer"
                            }`}
                          />

                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="8"
                      className="text-center py-10 text-gray-500"
                    >
                      No reservations found.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Reservations;