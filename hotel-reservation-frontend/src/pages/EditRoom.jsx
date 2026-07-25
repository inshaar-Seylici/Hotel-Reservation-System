
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getRooms, updateRoom } from "../services/roomService";
import { toast } from "react-toastify";
function EditRoom() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [room, setRoom] = useState({
    roomNumber: "",
    roomType: "",
    floor: "",
    pricePerNight: "",
    status: "Available",
  });

  useEffect(() => {
    loadRoom();
  }, []);

  const loadRoom = async () => {
    try {
      const response = await getRooms();

      const selectedRoom = response.data.find(
        (r) => r.roomId === Number(id)
      );

      if (selectedRoom) {
        setRoom(selectedRoom);
      }
    } catch (error) {
      console.error("Error loading room:", error);
    }
  };

  const handleChange = (e) => {
    setRoom({
      ...room,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateRoom(id, room);

      toast.success("Room updated successfully");

      navigate("/rooms");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update room");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-lg p-8">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Edit Room
          </h1>

          <p className="text-gray-500 mt-2">
            Update room information and save changes.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Room Number
              </label>

              <input
                type="text"
                name="roomNumber"
                value={room.roomNumber}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Room Type
              </label>

              <input
                type="text"
                name="roomType"
                value={room.roomType}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Floor
              </label>

              <input
                type="number"
                name="floor"
                value={room.floor}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Price Per Night
              </label>

              <input
                type="number"
                name="pricePerNight"
                value={room.pricePerNight}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block mb-2 font-medium text-gray-700">
                Status
              </label>

              <select
                name="status"
                value={room.status}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Available">Available</option>
                <option value="Occupied">Occupied</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>

          </div>

          <div className="flex gap-4 mt-8">

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Update Room
            </button>

            <button
              type="button"
              onClick={() => navigate("/rooms")}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-8 py-3 rounded-xl font-semibold"
            >
              Cancel
            </button>

          </div>
        </form>

      </div>
    </div>
  );
}

export default EditRoom;

