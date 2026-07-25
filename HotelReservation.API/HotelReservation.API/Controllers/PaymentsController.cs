using HotelReservation.API.Data;
using HotelReservation.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HotelReservation.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PaymentsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PaymentsController(AppDbContext context)
        {
            _context = context;
        }

        
        // GET ALL PAYMENTS
        
        [HttpGet]
        public IActionResult GetPayments()
        {
            var payments = _context.Payments
                .Include(p => p.Reservation)
                    .ThenInclude(r => r.Customer)
                .Include(p => p.Reservation)
                    .ThenInclude(r => r.Room)
                .ToList();

            return Ok(payments);
        }

        // =========================================
        // GET PAYMENT BY ID
        // =========================================
        [HttpGet("{id}")]
        public IActionResult GetPaymentById(int id)
        {
            var payment = _context.Payments
                .Include(p => p.Reservation)
                    .ThenInclude(r => r.Customer)
                .Include(p => p.Reservation)
                    .ThenInclude(r => r.Room)
                .FirstOrDefault(p => p.PaymentId == id);

            if (payment == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Payment not found"
                });
            }

            return Ok(payment);
        }

        // =========================================
        // CREATE PAYMENT
        // =========================================
        [HttpPost]
        public IActionResult CreatePayment(Payment payment)
        {
            try
            {
                var reservation = _context.Reservations
                    .Include(r => r.Room)
                    .FirstOrDefault(r => r.ReservationId == payment.ReservationId);

                if (reservation == null)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Reservation not found"
                    });
                }

                if (reservation.Room == null)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Room not found for this reservation"
                    });
                }

                var existingPayment = _context.Payments
                    .FirstOrDefault(p =>
                        p.ReservationId == payment.ReservationId);

                if (existingPayment != null)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Payment already exists for this reservation."
                    });
                }

                int days =
                    (reservation.CheckOutDate -
                     reservation.CheckInDate).Days;

                if (days <= 0)
                    days = 1;

                payment.Amount =
                    days * reservation.Room.PricePerNight;

                if (string.IsNullOrWhiteSpace(payment.PaymentStatus))
                {
                    payment.PaymentStatus = "Pending";
                }

                _context.Payments.Add(payment);

                // Marka lacagta la bixiyo Reservation-ka wuxuu noqonayaa Paid
                reservation.PaymentStatus = payment.PaymentStatus;

                _context.SaveChanges();

                return Ok(new
                {
                    Success = true,
                    Message = "Payment registered successfully",
                    AmountCalculated = payment.Amount,
                    Data = payment
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = ex.Message,
                    InnerError = ex.InnerException?.Message
                });
            }
        }

        // GET: api/payments/invoice/5
        [HttpGet("invoice/{id}")]
        public IActionResult GetInvoice(int id)
        {
            var payment = _context.Payments
                .Include(p => p.Reservation)
                    .ThenInclude(r => r.Customer)
                .Include(p => p.Reservation)
                    .ThenInclude(r => r.Room)
                .FirstOrDefault(p => p.PaymentId == id);

            if (payment == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Invoice not found"
                });
            }

            return Ok(new
            {
                PaymentId = payment.PaymentId,
                InvoiceNumber = $"INV-{payment.PaymentId:D4}",

                CustomerName = payment.Reservation.Customer.FullName,
                Phone = payment.Reservation.Customer.Phone,
                Email = payment.Reservation.Customer.Email,

                RoomNumber = payment.Reservation.Room.RoomNumber,
                RoomType = payment.Reservation.Room.RoomType,
                Floor = payment.Reservation.Room.Floor,

                CheckInDate = payment.Reservation.CheckInDate,
                CheckOutDate = payment.Reservation.CheckOutDate,

                PaymentMethod = payment.PaymentMethod,
                PaymentStatus = payment.PaymentStatus,
                Amount = payment.Amount,
                PaymentDate = payment.PaymentDate
            });
        }


        // =========================================
        // UPDATE PAYMENT
        // =========================================
        [HttpPut("{id}")]
        public IActionResult UpdatePayment(int id, Payment payment)
        {
            try
            {
           

                var existingPayment = _context.Payments
   .Include(p => p.Reservation)
   .ThenInclude(r => r.Room)
   .FirstOrDefault(p => p.PaymentId == id);

                if (existingPayment == null)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Payment not found"
                    });
                }

                if (existingPayment.Reservation == null)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Reservation not found"
                    });
                }

                if (existingPayment.Reservation.Room == null)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Room not found"
                    });
                }


                int days =
         (existingPayment.Reservation.CheckOutDate -
     existingPayment.Reservation.CheckInDate).Days;

                if (days <= 0)
                    days = 1;

                 
                existingPayment.PaymentMethod = payment.PaymentMethod;
                existingPayment.PaymentDate = payment.PaymentDate;
                existingPayment.PaymentStatus = payment.PaymentStatus;

                if (payment.PaymentStatus == "Paid")
                {
                    existingPayment.Reservation.PaymentStatus = "Paid";
                }
                else
                {
                    existingPayment.Reservation.PaymentStatus = "Unpaid";
                }

                existingPayment.Amount =
    days * existingPayment.Reservation.Room.PricePerNight;

                _context.SaveChanges();

                return Ok(new
                {
                    Success = true,
                    Message = "Payment updated successfully",
                    AmountCalculated = existingPayment.Amount
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = ex.Message,
                    InnerError = ex.InnerException?.Message
                });
            }
        }
        // =========================================
        // DELETE PAYMENT
        // =========================================
        [HttpDelete("{id}")]
        public IActionResult DeletePayment(int id)
        {
            var payment = _context.Payments
                .Include(p => p.Reservation)
                .FirstOrDefault(p => p.PaymentId == id);

            if (payment == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Payment not found"
                });
            }


            // Reservation dib ugu celi Unpaid
            if (payment.Reservation != null)
            {
                payment.Reservation.PaymentStatus = "Unpaid";
            }


            _context.Payments.Remove(payment);

            _context.SaveChanges();


            return Ok(new
            {
                Success = true,
                Message = "Payment deleted successfully and reservation changed to Unpaid"
            });
        }
    }
}