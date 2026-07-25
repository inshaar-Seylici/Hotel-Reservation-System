import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaPlus, FaEdit, FaTrash,} from "react-icons/fa";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {getPayments,deletePayment,} from "../services/paymentService";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { FaFileInvoice } from "react-icons/fa";

function Payments() {
  const exportPDF = () => {

  const doc = new jsPDF();

  doc.setFontSize(20);

  doc.text("Hotel Reservation System", 14, 18);

  doc.setFontSize(12);

  doc.text("Payments Report", 14, 28);

  autoTable(doc, {

    startY: 38,

    head: [[
      "Payment ID","Reservation","Amount","Method","Date"]],

    body: filteredPayments.map(payment => [
    payment.paymentId, payment.reservationId,`$${payment.amount}`,payment.paymentMethod,

      new Date(payment.paymentDate)
        .toLocaleDateString()

    ])

  });

  doc.save("PaymentsReport.pdf");

};

  const navigate = useNavigate();

  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      const response = await getPayments();
      setPayments(response.data);
    } catch (error) {
      console.error("Error loading payments:", error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this payment?"
    );

    if (!confirmDelete) return;

    try {
      await deletePayment(id);

      toast.error("Payment deleted successfully");

      loadPayments();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  const filteredPayments = payments.filter((payment) =>
    payment.reservation?.customer?.fullName
      ?.toLowerCase()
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
                Payments
              </h2>
{/* peyment exp */}
            <div className="flex justify-between items-center mb-6">
{/* 
  <h2 className="text-2xl font-bold">
    Payments
  </h2> */}

  <div className="flex gap-3">

    <button
      onClick={exportPDF}
      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold"
    >
      Export PDF
    </button>

    <button
      onClick={() => navigate("/payments/add")}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
    >
      <FaPlus />
      Add Payment
    </button>

  </div>

</div>
            </div>

            <div className="mb-4">
              <input
                type="text"
                placeholder="Search Customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border p-2 rounded-lg w-72"
              />
            </div>

            <table className="w-full border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left">
                    Payment ID
                  </th>

                  <th className="p-3 text-left">
                    Customer
                  </th>

                  <th className="p-3 text-left">
                    Room
                  </th>

                  <th className="p-3 text-left">
                    Amount
                  </th>

                  <th className="p-3 text-left">
                    Payment Method
                  </th>

                  <th className="p-3 text-left">
                    Payment Date
                  </th>

                  <th className="p-3 text-left">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredPayments.map((payment) => (
                  <tr
                    key={payment.paymentId}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="p-3">
                      {payment.paymentId}
                    </td>

                    <td className="p-3">
                      {payment.reservation?.customer?.fullName}
                    </td>

                    <td className="p-3">
                      Room {payment.reservation?.room?.roomNumber}
                    </td>

                    <td className="p-3 font-semibold text-green-600">
                      ${payment.amount}
                    </td>

                    <td className="p-3">
                      {payment.paymentMethod}
                    </td>

                    <td className="p-3">
                      {new Date(
                        payment.paymentDate
                      ).toLocaleDateString()}
                    </td>

                    <td className="p-3 flex gap-3">

                      <FaEdit
                        onClick={() =>
                          navigate(
                            `/payments/edit/${payment.paymentId}`
                          )
                        }
                        className="text-green-600 cursor-pointer text-lg"
                      />

                      <FaTrash
                        onClick={() =>
                          handleDelete(payment.paymentId)
                        }
                        className="text-red-600 cursor-pointer text-lg"
                      />

                                <FaFileInvoice
              className="text-green-600 hover:text-green-800 cursor-pointer text-lg"
              title="Invoice"
              onClick={() => navigate(`/invoice/${payment.paymentId}`)}/>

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

export default Payments;