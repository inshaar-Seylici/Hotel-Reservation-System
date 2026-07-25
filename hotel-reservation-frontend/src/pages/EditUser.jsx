
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getUserById,
  updateUser,
} from "../services/userService";

function EditUser() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [user, setUser] = useState({
    fullName: "",
    username: "",
    passwordHash: "",
    role: "",
    status: "",
  });

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const response =
        await getUserById(id);

      setUser(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load user");
    }
  };

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateUser(id, user);

      toast.success("User updated successfully");

      navigate("/users");
    } catch (error) {
      console.error(error);
      toast.error("Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-2">
          Edit User
        </h1>

        <p className="text-gray-500 mb-8">
          Update user information.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="text"
              name="fullName"
              value={user.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              className="border rounded-xl px-4 py-3"
              required
            />

            <input
              type="text"
              name="username"
              value={user.username}
              onChange={handleChange}
              placeholder="Username"
              className="border rounded-xl px-4 py-3"
              required
            />

            <input
              type="password"
              name="passwordHash"
              value={user.passwordHash}
              onChange={handleChange}
              placeholder="Password"
              className="border rounded-xl px-4 py-3"
              required
            />

            <select
              name="role"
              value={user.role}
              onChange={handleChange}
              className="border rounded-xl px-4 py-3"
            >
              <option value="Admin">
                Admin
              </option>

              <option value="Receptionist">
                Receptionist
              </option>
            </select>

            <select
              name="status"
              value={user.status}
              onChange={handleChange}
              className="border rounded-xl px-4 py-3"
            >
              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>
            </select>

          </div>

          <div className="flex gap-4 mt-8">

            <button
              type="submit"
              className="bg-green-600 text-white px-8 py-3 rounded-xl"
            >
              Update User
            </button>

            <button
              type="button"
              onClick={() =>
                navigate("/users")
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

export default EditUser;

