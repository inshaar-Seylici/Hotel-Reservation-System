import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { createReservation } from "../services/reservationService";
import { getCustomers } from "../services/customerService";
import { getAvailableRooms } from "../services/roomService";
import { toast } from "react-toastify";
function AddReservation() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [reservation, setReservation] = useState({
    customerId: "",
    roomId: "",
    checkInDate: "",
    checkOutDate: "",
    status: "Booked",
  });

  useEffect(() => {
    loadCustomers();
    loadRooms();
  }, []);

  const loadCustomers = async () => {
    try {
      const response = await getCustomers();
      setCustomers(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadRooms = async () => {
    try {
      const response = await getAvailableRooms();
      setRooms(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setReservation({
      ...reservation,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const checkIn = new Date(reservation.checkInDate);
      const checkOut = new Date(reservation.checkOutDate);

      if (checkOut <= checkIn) {
      toast.error("Check-Out Date must be after Check-In Date.");
      return;
}

      const response = await createReservation(reservation);

      
    toast.success (response.data.message);

      navigate("/reservations");
    } catch (error) {
      console.error(error);

      
  toast.error(
        error.response?.data?.message ||
        "Failed to create reservation"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-2">
          Add Reservation
        </h1>

        <p className="text-gray-500 mb-8">
          Create a new hotel reservation.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Customer */}

            <div>
              <label className="block mb-2 font-medium">
                Customer
              </label>

              <select
                name="customerId"
                value={reservation.customerId}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              >
                <option value="">
                  Select Customer
                </option>

                {customers.map((customer) => (
                  <option
                    key={customer.customerId}
                    value={customer.customerId}
                  >
                    {customer.fullName}
                  </option>
                ))}
              </select>
            </div>

            {/* Room */}
                        <div>
              <label className="block mb-2 font-medium">
                Room
              </label>

              <select
                name="roomId"
                value={reservation.roomId}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              >
                <option value="">
                  Select Available Room
                </option>

                {rooms.map((room) => (
                  <option
                    key={room.roomId}
                    value={room.roomId}
                  >
                    Room {room.roomNumber} - {room.roomType}
                  </option>
                ))}
              </select>
            </div>

            {/* Check In */}

            <div>
              <label className="block mb-2 font-medium">
                Check In Date
              </label>

              <input
                type="date"
                name="checkInDate"
                value={reservation.checkInDate}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              />
            </div>

            {/* Check Out */}

            <div>
              <label className="block mb-2 font-medium">
                Check Out Date
              </label>

              <input
                type="date"
                name="checkOutDate"
                value={reservation.checkOutDate}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              />
            </div>

            {/* Status */}

            <div className="md:col-span-2">
              <label className="block mb-2 font-medium">
                Reservation Status
              </label>

              <select
                name="status"
                value={reservation.status}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
              >
                <option value="Booked">Booked</option>
                <option value="Checked-In">Checked-In</option>
                <option value="Checked-Out">Checked-Out</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

          </div>

          <div className="flex gap-4 mt-8">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
            >
              Save Reservation
            </button>

            <button
              type="button"
              onClick={() => navigate("/reservations")}
              className="bg-gray-200 hover:bg-gray-300 px-8 py-3 rounded-xl"
            >
              Cancel
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default AddReservation;