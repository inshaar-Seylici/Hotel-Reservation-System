import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { createPayment } from "../services/paymentService";
import { getUnpaidReservations } from "../services/reservationService";
import { toast } from "react-toastify";
function AddPayment() {
  const navigate = useNavigate();

  const [reservations, setReservations] = useState([]);
  const [selectedReservation, setSelectedReservation] =
    useState(null);

  const [payment, setPayment] = useState({
    reservationId: "",
    paymentMethod: "EVC PLUS",
    paymentStatus: "Paid",
    paymentDate: "",
  });

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    try {
      const response =
        await getUnpaidReservations();

      setReservations(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setPayment({
      ...payment,
      [name]: value,
    });

    if (name === "reservationId") {
      const reservation = reservations.find(
        (r) =>
          r.reservationId === Number(value)
      );

      setSelectedReservation(reservation);
    }
  };

  const getNumberOfDays = () => {
    if (!selectedReservation) return 0;

    const checkIn = new Date(
      selectedReservation.checkInDate
    );

    const checkOut = new Date(
      selectedReservation.checkOutDate
    );

    let days =
      (checkOut - checkIn) /
      (1000 * 60 * 60 * 24);

    if (days <= 0)
      days = 1;

    return days;
  };

  const getTotalAmount = () => {
    if (!selectedReservation)
      return 0;

    return (
      getNumberOfDays() *
      selectedReservation.room.pricePerNight
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response =
        await createPayment(payment);

      toast.success (response.data.message);

      navigate("/payments");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Failed to save payment"
      );
    }
  };
    return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-2">
          Add Payment
        </h1>
 

        <p className="text-gray-500 mb-8">
          Select a reservation and complete the payment details.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Reservation */}
            <div className="md:col-span-2">
              <label className="block mb-2 font-medium">
                Reservation
              </label>

              <select
                name="reservationId"
                value={payment.reservationId}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              >
                <option value="">
                  Select Reservation
                </option>

                {reservations.map((reservation) => (
                  <option
                    key={reservation.reservationId}
                    value={reservation.reservationId}
                  >
                    {reservation.customer.fullName} -
                    Room {reservation.room.roomNumber}
                  </option>
                ))}
              </select>
            </div>

            {/* Customer */}
            <div>
              <label className="block mb-2 font-medium">
                Customer
              </label>

              <input
                type="text"
                readOnly
                value={
                  selectedReservation?.customer
                    ?.fullName || ""
                }
                className="w-full border rounded-xl px-4 py-3 bg-gray-100"
              />
            </div>

            {/* Room */}
            <div>
              <label className="block mb-2 font-medium">
                Room
              </label>

              <input
                type="text"
                readOnly
                value={
                  selectedReservation
                    ? selectedReservation.room.roomNumber
                    : ""
                }
                className="w-full border rounded-xl px-4 py-3 bg-gray-100"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block mb-2 font-medium">
                Price Per Night
              </label>

              <input
                type="text"
                readOnly
                value={
                  selectedReservation
                    ? `$${selectedReservation.room.pricePerNight}`
                    : ""
                }
                className="w-full border rounded-xl px-4 py-3 bg-gray-100"
              />
            </div>

            {/* Nights */}
            <div>
              <label className="block mb-2 font-medium">
                Number of Nights
              </label>

              <input
                type="text"
                readOnly
                value={getNumberOfDays()}
                className="w-full border rounded-xl px-4 py-3 bg-gray-100"
              />
            </div>

            {/* Total */}
            <div>
              <label className="block mb-2 font-medium">
                Total Amount
              </label>

              <input
                type="text"
                readOnly
                value={`$${getTotalAmount()}`}
                className="w-full border rounded-xl px-4 py-3 bg-green-100 text-green-700 font-bold"
              />
            </div>

            {/* Payment Method */}
            <div>
              <label className="block mb-2 font-medium">
                Payment Method
              </label>

              <select
                name="paymentMethod"
                value={payment.paymentMethod}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
              >
                <option value="EVC PLUS">
                  EVC PLUS
                </option>
                <option value="SAHAL">
                  SAHAL
                </option>
                <option value="EDAHAB">
                  EDAHAB
                </option>
                <option value="CASH">
                  CASH
                </option>
              </select>
            </div>

            {/* Payment Status */}
            <label className="block mb-2 font-medium">
            Payment Status
          </label>

          <select
            name="paymentStatus"
            value={payment.paymentStatus}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3"
          >
            <option value="Paid">
              Paid
            </option>

            <option value="Unpaid">
              Unpaid
            </option>
          </select>


            {/* Payment Date */}
            <div className="md:col-span-2">
              <label className="block mb-2 font-medium">
                Payment Date
              </label>

              <input
                type="date"
                name="paymentDate"
                value={payment.paymentDate}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              />
            </div>

          </div>

          <div className="flex gap-4 mt-8">

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
            >
              Save Payment
            </button>

            <button
              type="button"
              onClick={() => navigate("/payments")}
              className="bg-gray-300 hover:bg-gray-400 px-8 py-3 rounded-xl"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default AddPayment;