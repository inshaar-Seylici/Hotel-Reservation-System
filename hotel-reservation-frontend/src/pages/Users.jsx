
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import {
  FaPlus,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getUsers,
  deleteUser,
} from "../services/userService";

function Users() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response.data);
    } catch (error) {
      console.error(
        "Error loading users:",
        error
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await deleteUser(id);

      alert("User deleted successfully");

      loadUsers();
    } catch (error) {
      console.error(error);
      alert("Delete failed");
    }
  };

  const filteredUsers = users.filter((user) =>
    user.fullName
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
                Users
              </h2>

              <button
                onClick={() =>
                  navigate("/users/add")
                }
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <FaPlus />
                Add User
              </button>
            </div>

            <div className="mb-4">
              <input
                type="text"
                placeholder="Search user..."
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
                    Full Name
                  </th>

                  <th className="p-3 text-left">
                    Username
                  </th>

                  <th className="p-3 text-left">
                    Role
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
                {filteredUsers.map((user) => (
                  <tr
                    key={user.userId}
                    className="border-t"
                  >
                    <td className="p-3">
                      {user.fullName}
                    </td>

                    <td className="p-3">
                      {user.username}
                    </td>

                    <td className="p-3">
                      {user.role}
                    </td>

                    <td className="p-3">
                      {user.status}
                    </td>

                    <td className="p-3 flex gap-3">

                      <FaEdit
                        onClick={() =>
                          navigate(
                            `/users/edit/${user.userId}`
                          )
                        }
                        className="text-green-500 cursor-pointer"
                      />

                      <FaTrash
                        onClick={() =>
                          handleDelete(
                            user.userId
                          )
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

export default Users;

