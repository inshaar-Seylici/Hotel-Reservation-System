
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaPlus,FaEdit,FaTrash } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  getCustomers,
  deleteCustomer,
} from "../services/customerService";

function Customers() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      const response = await getCustomers();
      setCustomers(response.data);
    } catch (error) {
      console.error("Error loading customers:", error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) return;

    try {
      await deleteCustomer(id);

      toast.success ("Customer deleted successfully");

      loadCustomers();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  const filteredCustomers = customers.filter((customer) =>
    customer.fullName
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
                Customers
              </h2>

              <button
                onClick={() =>
                  navigate("/customers/add")
                }
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <FaPlus />
                Add Customer
              </button>
            </div>

            <div className="mb-4">
              <input
                type="text"
                placeholder="Search customer..."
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
                    Phone
                  </th>

                  <th className="p-3 text-left">
                    Email
                  </th>

                  <th className="p-3 text-left">
                    Address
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
                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer.customerId}
                    className="border-t"
                  >
                    <td className="p-3">
                      {customer.fullName}
                    </td>

                    <td className="p-3">
                      {customer.phone}
                    </td>

                    <td className="p-3">
                      {customer.email}
                    </td>

                    <td className="p-3">
                      {customer.address}
                    </td>

                    <td className="p-3">
                      {customer.status}
                    </td>

                    <td className="p-3 flex gap-3">
 
                      {/* <FaEdit className="text-green-500 cursor-pointer" /> */}

                     
                      {/* ```jsx */}
                      <FaEdit
                        onClick={() =>
                          navigate(
                            `/customers/edit/${customer.customerId}`
                          )
                        }
                        className="text-green-500 cursor-pointer"
                      />
                       <FaTrash
                        onClick={() =>
                          handleDelete(
                            customer.customerId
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

export default Customers;
