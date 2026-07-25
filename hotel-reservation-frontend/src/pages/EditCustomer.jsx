
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getCustomers,
  updateCustomer,
} from "../services/customerService";

function EditCustomer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    status: "Active",
  });

  useEffect(() => {
    loadCustomer();
  }, []);

  const loadCustomer = async () => {
    try {
      const response = await getCustomers();

      const selectedCustomer = response.data.find(
        (c) => c.customerId === Number(id)
      );

      if (selectedCustomer) {
        setCustomer(selectedCustomer);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateCustomer(id, customer);

      toast.success ("Customer updated successfully");

      navigate("/customers");
    } catch (error) {
      console.error(error);
      toast.error("Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-2">
          Edit Customer
        </h1>

        <p className="text-gray-500 mb-8">
          Update customer information
        </p>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="text"
              name="fullName"
              value={customer.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              className="border rounded-xl px-4 py-3"
            />

            <input
              type="text"
              name="phone"
              value={customer.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="border rounded-xl px-4 py-3"
            />

            <input
              type="email"
              name="email"
              value={customer.email}
              onChange={handleChange}
              placeholder="Email"
              className="border rounded-xl px-4 py-3"
            />

            <input
              type="text"
              name="address"
              value={customer.address}
              onChange={handleChange}
              placeholder="Address"
              className="border rounded-xl px-4 py-3"
            />

            <div className="md:col-span-2">
              <select
                name="status"
                value={customer.status}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
              >
                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>
              </select>
            </div>

          </div>

          <div className="flex gap-4 mt-8">
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-3 rounded-xl"
            >
              Update Customer
            </button>

            <button
              type="button"
              onClick={() =>
                navigate("/customers")
              }
              className="bg-gray-200 px-8 py-3 rounded-xl"
            >
              Cancel
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default EditCustomer;

