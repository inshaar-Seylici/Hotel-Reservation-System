
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../services/userService";

function AddUser() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    fullName: "",
    username: "",
    passwordHash: "",
    role: "Receptionist",
    status: "Active",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createUser(user);

     
      toast.success("User Added Successfully!");

      navigate("/users");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add user");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-2">
          Add User
        </h1>

        <p className="text-gray-500 mb-8">
          Create a new system user.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={user.fullName}
              onChange={handleChange}
              className="border rounded-xl px-4 py-3"
              required
            />

            <input
              type="text"
              name="username"
              placeholder="Username"
              value={user.username}
              onChange={handleChange}
              className="border rounded-xl px-4 py-3"
              required
            />

            <input
              type="password"
              name="passwordHash"
              placeholder="Password"
              value={user.passwordHash}
              onChange={handleChange}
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
               <option value="Receptionist">
                Maneger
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
              className="bg-blue-600 text-white px-8 py-3 rounded-xl"
            >
              Save User
            </button>

            <button
              type="button"
              onClick={() => navigate("/users")}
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

export default AddUser;
