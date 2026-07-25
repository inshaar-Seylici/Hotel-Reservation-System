import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getReservations,
  updateReservation,
} from "../services/reservationService";

function EditReservation() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [reservation, setReservation] = useState({
    customerId: "",
    roomId: "",
    checkInDate: "",
    checkOutDate: "",
    status: "Booked",
  });

  useEffect(() => {
    loadReservation();
  }, []);

  const loadReservation = async () => {
    try {
      const response = await getReservations();

      const selectedReservation =
        response.data.find(
          (r) =>
            r.reservationId === Number(id)
        );

      if (selectedReservation) {
        setReservation({
          customerId:
            selectedReservation.customerId,

          roomId:
            selectedReservation.roomId,

          checkInDate:
            selectedReservation.checkInDate
              ?.split("T")[0],

          checkOutDate:
            selectedReservation.checkOutDate
              ?.split("T")[0],

          status:
            selectedReservation.status,
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setReservation({
      ...reservation,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const checkIn = new Date(reservation.checkInDate);
    const checkOut = new Date(reservation.checkOutDate);

    if (checkOut <= checkIn) {
        toast.error("Check-Out Date must be after Check-In Date.");
        return;
    }

    try {
        await updateReservation(id, reservation);

        toast.success("Reservation updated successfully");

        navigate("/reservations");

    } catch (error) {
        console.error(error);
        toast.error("Failed to update reservation.");
    }
};


  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-2">
          Edit Reservation
        </h1>

        <p className="text-gray-500 mb-8">
          Update reservation information
        </p>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="number"
              name="customerId"
              value={
                reservation.customerId
              }
              onChange={handleChange}
              placeholder="Customer ID"
              className="border rounded-xl px-4 py-3"
            />

            <input
              type="number"
              name="roomId"
              value={
                reservation.roomId
              }
              onChange={handleChange}
              placeholder="Room ID"
              className="border rounded-xl px-4 py-3"
            />

            <input
              type="date"
              name="checkInDate"
              value={
                reservation.checkInDate
              }
              onChange={handleChange}
              className="border rounded-xl px-4 py-3"
            />

            <input
              type="date"
              name="checkOutDate"
              value={
                reservation.checkOutDate
              }
              onChange={handleChange}
              className="border rounded-xl px-4 py-3"
            />

            <div className="md:col-span-2">
              <select
                name="status"
                value={reservation.status}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
              >
                <option value="Booked">
                  Booked
                </option>

                <option value="Checked-In">
                  Checked-In
                </option>

                <option value="Checked-Out">
                  Checked-Out
                </option>

                <option value="Cancelled">
                  Cancelled
                </option>
              </select>
            </div>

          </div>

          <div className="flex gap-4 mt-8">
            <button
              type="submit"
              className="bg-green-600 text-white px-8 py-3 rounded-xl"
            >
              Update Reservation
            </button>

            <button
              type="button"
              onClick={() =>
                navigate("/reservations")
              }
              className="bg-gray-300 px-8 py-3 rounded-xl"
            >
              Cancel
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default EditReservation;