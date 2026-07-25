import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
  getRooms,
  deleteRoom,
} from "../services/roomService";

function Rooms() {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [search, setSearch] = useState("");

  const role = localStorage.getItem("role");

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      const response = await getRooms();
      setRooms(response.data);
    } catch (error) {
      console.error("Error loading rooms:", error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this room?"
    );

    if (!confirmDelete) return;

    try {
      await deleteRoom(id);

      toast.success ("Room deleted successfully");

      loadRooms();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  const filteredRooms = rooms.filter((room) =>
    room.roomNumber
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <div className="bg-white rounded-xl shadow-sm p-6">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                Rooms
              </h2>

              {role !== "Receptionist" && (
                <button
                  onClick={() => navigate("/rooms/add")}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <FaPlus />
                  Add Room
                </button>
              )}
            </div>

            <div className="mb-4">
              <input
                type="text"
                placeholder="Search room..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="border p-2 rounded-lg w-64"
              />
            </div>

            <table className="w-full border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left">
                    Room No
                  </th>

                  <th className="p-3 text-left">
                    Type
                  </th>

                  <th className="p-3 text-left">
                    Floor
                  </th>

                  <th className="p-3 text-left">
                    Price
                  </th>

                  <th className="p-3 text-left">
                    Status
                  </th>

                  <th className="p-3 text-left">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredRooms.map((room) => (
                  <tr
                    key={room.roomId}
                    className="border-t"
                  >
                    <td className="p-3">
                      {room.roomNumber}
                    </td>

                    <td className="p-3">
                      {room.roomType}
                    </td>

                    <td className="p-3">
                      {room.floor}
                    </td>

                    <td className="p-3">
                      ${room.pricePerNight}
                    </td>

                    <td className="p-3">
                      {room.status}
                    </td>

                    <td className="p-3 flex gap-3">
                      <FaEdit
                        onClick={() =>
                          navigate(
                            `/rooms/edit/${room.roomId}`
                          )
                        }
                        className="text-green-500 cursor-pointer"
                      />

                      <FaTrash
                        onClick={() =>
                          handleDelete(room.roomId)
                        }
                        className="text-red-500 cursor-pointer"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Rooms;