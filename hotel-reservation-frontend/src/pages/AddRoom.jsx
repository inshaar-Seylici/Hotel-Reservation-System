
import { useState } from "react";
import { createRoom } from "../services/roomService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function AddRoom() {
  const navigate = useNavigate();

  const [room, setRoom] = useState({
    roomNumber: "",
    roomType: "",
    floor: "",
    pricePerNight: "",
    status: "Available",
  });

  const handleChange = (e) => {
    setRoom({
      ...room,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createRoom(room);
      toast.success ("Room added successfully");
      navigate("/rooms");
    } catch (error) {
    toast.error(
        error.response?.data?.message ||
        "Error creating room");
}
  }

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-6">
        Add Room
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="roomNumber"
          placeholder="Room Number"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <input
          type="text"
          name="roomType"
          placeholder="Room Type"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <input
          type="number"
          name="floor"
          placeholder="Floor"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <input
          type="number"
          name="pricePerNight"
          placeholder="Price Per Night"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <select
          name="status"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        >
          <option value="Available">Available</option>
          <option value="Occupied">Occupied</option>
          <option value="Maintenance">Maintenance</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Save Room
        </button>

      </form>
    </div>
  );
}

export default AddRoom;

