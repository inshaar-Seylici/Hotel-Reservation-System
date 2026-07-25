import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getInvoice } from "../services/invoiceService";
import { FaPrint, FaArrowLeft } from "react-icons/fa";

const Invoice = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [invoice, setInvoice] = useState(null);

    useEffect(() => {
        loadInvoice();
    }, []);

    const loadInvoice = async () => {
        try {

            const response = await getInvoice(id);

            setInvoice(response.data);

        } catch (error) {

            console.log(error);

            toast.error("Failed to load invoice.");

            navigate("/payments");

        }
    };

        if (!invoice) {
        return (
            <div className="text-center mt-20 text-xl">
                Loading Invoice...
            </div>
        );
    }

        return (

        <div className="max-w-5xl mx-auto mt-10">

            <div className="bg-white shadow-xl rounded-xl p-10">

                <h1 className="text-4xl font-bold text-center text-blue-700">

                    HOTEL RESERVATION SYSTEM

                </h1>

                <h2 className="text-2xl text-center mt-2 font-semibold">

                    PAYMENT INVOICE

                </h2>

                <div className="flex justify-between mt-10">

    <div>

        <p>

            <strong>Invoice No:</strong>

            {invoice.invoiceNumber}

        </p>

    </div>

    <div>

        <p>

            <strong>Date:</strong>

            {new Date(invoice.paymentDate).toLocaleDateString()}

        </p>

    </div>

</div>

{/* 
Customer Information */}
<div className="mt-10">

<h3 className="text-xl font-bold border-b pb-2">

Customer Information

</h3>

<p><strong>Name:</strong> {invoice.customerName}</p>

<p><strong>Phone:</strong> {invoice.phone}</p>

<p><strong>Email:</strong> {invoice.email}</p>

</div>

{/* Room Information */}

<div className="mt-8">

<h3 className="text-xl font-bold border-b pb-2">

Room Information

</h3>

<p><strong>Room Number:</strong> {invoice.roomNumber}</p>

<p><strong>Room Type:</strong> {invoice.roomType}</p>

<p><strong>Floor:</strong> {invoice.floor}</p>

</div>

{/* Reservation */}

<div className="mt-8">

<h3 className="text-xl font-bold border-b pb-2">

Reservation

</h3>

<p>

<strong>Check In:</strong>

{new Date(invoice.checkInDate).toLocaleDateString()}

</p>

<p>

<strong>Check Out:</strong>

{new Date(invoice.checkOutDate).toLocaleDateString()}

</p>

</div>

{/* Payment */}

<div className="mt-8">

<h3 className="text-xl font-bold border-b pb-2">

Payment

</h3>

<p>

<strong>Method:</strong>

{invoice.paymentMethod}

</p>

<p>

<strong>Status:</strong>

{invoice.paymentStatus}

</p>

<p>

<strong>Total Amount:</strong>

${invoice.amount}

</p>

</div>

{/* Footer */}

<div className="text-center mt-12">

<h2 className="text-green-600 text-2xl font-bold">

THANK YOU FOR CHOOSING US

</h2>

</div>

<div className="flex justify-center gap-5 mt-10">

    <button
        onClick={() => window.print()}
        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center gap-2"
    >
        <FaPrint />

        Print Invoice

    </button>

    <button
        onClick={() => navigate("/payments")}
        className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg flex items-center gap-2"
    >
        <FaArrowLeft />

        Back

    </button>

</div>

</div>

</div>

    );

};

export default Invoice;

