import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPaymentById, updatePayment } from "../services/paymentService";
import { toast } from "react-toastify";
const EditPayment = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [payment, setPayment] = useState({
    paymentMethod: "",
    paymentDate: "",
    paymentStatus: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPayment();
  }, []);

  const loadPayment = async () => {
    try {
      const response = await getPaymentById(id);

      setPayment({
        paymentMethod: response.data.paymentMethod,
        paymentDate: response.data.paymentDate.split("T")[0],
        paymentStatus: response.data.paymentStatus,
      });

      setLoading(false);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load payment!");
      navigate("/payments");
    }
  };

  const handleChange = (e) => {
    setPayment({
      ...payment,
      [e.target.name]: e.target.value,
    });
  };

    const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const paymentData = {
        paymentId: parseInt(id),
        paymentMethod: payment.paymentMethod,
        paymentDate: payment.paymentDate,
        paymentStatus: payment.paymentStatus,
      };

      await updatePayment(id, paymentData);

      toast.success("Payment updated successfully!");

      navigate("/payments");
    } catch (error) {
      console.log(error);
      toast.error("Failed to update payment!");
    }
  };

    if (loading) {
    return (
      <div className="text-center text-xl mt-10">
        Loading...
      </div>
    );
  }
    return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-8 mt-10">

      <h2 className="text-3xl font-bold text-center mb-8">
        Edit Payment
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
      <div>
  <label className="block font-semibold mb-2">
    Payment Method
  </label>

  <select
    name="paymentMethod"
    value={payment.paymentMethod}
    onChange={handleChange}
    className="w-full border rounded-lg p-3"
    required
  >
    <option value="">Select Method</option>
    <option value="Cash">Cash</option>
    <option value="EVC Plus">EVC Plus</option>
    <option value="Premier Bank">Premier Bank</option>
    <option value="Salaam Bank">Salaam Bank</option>
  </select>
</div>
<div>
  <label className="block font-semibold mb-2">
    Payment Date
  </label>

  <input
    type="date"
    name="paymentDate"
    value={payment.paymentDate}
    onChange={handleChange}
    className="w-full border rounded-lg p-3"
    required
  />
</div>

<div>
  <label className="block font-semibold mb-2">
    Payment Status
  </label>

  <select
    name="paymentStatus"
    value={payment.paymentStatus}
    onChange={handleChange}
    className="w-full border rounded-lg p-3"
    required
  >
    <option value="Pending">Pending</option>
    <option value="Paid">Paid</option>
  </select>
</div>

<div className="flex justify-end gap-4 mt-6">
  <button
    type="button"
    onClick={() => navigate("/payments")}
    className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
  >
    Cancel
  </button>

  <button
    type="submit"
    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
  >
    Update Payment
  </button>
</div>
      </form>
    </div>
  );
};

export default EditPayment;