using HotelReservation.API.Data;
using HotelReservation.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HotelReservation.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReservationsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ReservationsController(AppDbContext context)
        {
            _context = context;
        }

        // ======================================
        // GET ALL RESERVATIONS
        // ======================================

        [HttpGet]
        public IActionResult GetReservations()
        {
            var reservations = _context.Reservations
                .Include(r => r.Customer)
                .Include(r => r.Room)
                .ToList();

            return Ok(reservations);
        }

        // ======================================
        // GET UNPAID RESERVATIONS
        // ======================================

        [HttpGet("unpaid")]
        public IActionResult GetUnpaidReservations()
        {
            var reservations = _context.Reservations
                .Include(r => r.Customer)
                .Include(r => r.Room)
                .Where(r => !_context.Payments.Any(p =>
                    p.ReservationId == r.ReservationId))
                .ToList();

            return Ok(reservations);
        }

        // ======================================
        // GET RESERVATION BY ID
        // ======================================

        [HttpGet("{id}")]
        public IActionResult GetReservationById(int id)
        {
            var reservation = _context.Reservations
                .Include(r => r.Customer)
                .Include(r => r.Room)
                .FirstOrDefault(r =>
                    r.ReservationId == id);

            if (reservation == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Reservation not found"
                });
            }

            return Ok(reservation);
        }

        // ======================================
        // CREATE RESERVATION
        // ======================================

        [HttpPost]
        public IActionResult CreateReservation(Reservation reservation)
        {
            try


            {
                if (reservation.CheckOutDate <= reservation.CheckInDate)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Check-Out Date must be after Check-In Date."
                    });
                }

                var room = _context.Rooms.Find(reservation.RoomId);

                if (room == null)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Room not found"
                    });
                }

                // Check if this room already has a reservation during the selected dates
                var existingReservation = _context.Reservations.Any(r =>
                    r.RoomId == reservation.RoomId &&
                    r.Status != "Checked-Out" &&
                    reservation.CheckInDate < r.CheckOutDate &&
                    reservation.CheckOutDate > r.CheckInDate);

                if (existingReservation)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "This room is already reserved for the selected dates."
                    });
                }





                reservation.Status = "Booked";
                reservation.PaymentStatus = "Unpaid";
                reservation.CreatedAt = DateTime.Now;

                _context.Reservations.Add(reservation);

                _context.SaveChanges();

                return Ok(new
                {
                    Success = true,
                    Message = "Reservation created successfully",
                    Data = reservation
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Server Error",
                    Error = ex.Message
                });
            }
        }

        // ======================================
        // CHECK IN
        // ======================================

        [HttpPut("checkin/{id}")]
        public IActionResult CheckIn(int id)
        {
            var reservation = _context.Reservations.Find(id);

            if (reservation == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Reservation not found"
                });
            }

            if (reservation.PaymentStatus == "Unpaid")
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Please complete the payment before Check-In."
                });
            }


            if (reservation.Status != "Booked")
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Only booked reservations can be checked in."
                });
            }

            // Cannot check in before check-in date
            if (DateTime.Today < reservation.CheckInDate.Date)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Cannot check in before the reservation check-in date."
                });
            }

            // Cannot check in after reservation expired
            if (DateTime.Today > reservation.CheckOutDate.Date)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Cannot check in. This reservation has already expired."
                });
            }

            var room = _context.Rooms.Find(reservation.RoomId);

            if (room == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Room not found"
                });
            }

            var today = DateTime.Today;

            if (today < reservation.CheckInDate.Date)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Guest cannot check in before the reservation date."
                });
            }

            if (today >= reservation.CheckOutDate.Date)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "This reservation has already expired."
                });
            }


            reservation.Status = "Checked-In";
            room.Status = "Occupied";

            _context.SaveChanges();

            return Ok(new
            {
                Success = true,
                Message = "Guest checked in successfully."
            });
        }
        // ======================================
        // CHECK OUT
        // ======================================

        [HttpPut("checkout/{id}")]
        public IActionResult CheckOut(int id)
        {
            var reservation = _context.Reservations.Find(id);

            if (reservation == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Reservation not found"
                });
            }

            if (reservation.Status != "Checked-In")
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Guest must be checked in first."
                });
            }

            var room = _context.Rooms.Find(reservation.RoomId);

            if (room == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Room not found"
                });
            }

            // Payment must exist before checkout
            var payment = _context.Payments
                .FirstOrDefault(p => p.ReservationId == reservation.ReservationId);

            if (payment == null)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Payment is required before check out."
                });
            }

            reservation.Status = "Checked-Out";

            // Cannot check out before check-in date
            if (DateTime.Today < reservation.CheckInDate.Date)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Cannot check out before the reservation check-in date."
                });
            }
            room.Status = "Available";

            _context.SaveChanges();

            return Ok(new
            {
                Success = true,
                Message = "Guest checked out successfully."
            });
        }

        // ======================================
        // UPDATE RESERVATION
        // ======================================

        [HttpPut("{id}")]
        public IActionResult UpdateReservation(int id, Reservation reservation)
        {
            var existingReservation = _context.Reservations.Find(id);

            if (existingReservation == null)

            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Reservation not found"
                });
            }
            
            if (reservation.CheckOutDate <= reservation.CheckInDate)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Check-Out Date must be after Check-In Date."
                });
            }

            // Haddii aad rabto:
            if (existingReservation.Status != "Booked")
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Only booked reservations can be edited."
                });
            }


            existingReservation.CustomerId = reservation.CustomerId;
            existingReservation.RoomId = reservation.RoomId;
            existingReservation.CheckInDate = reservation.CheckInDate;
            existingReservation.CheckOutDate = reservation.CheckOutDate;
            existingReservation.Status = reservation.Status;

            _context.SaveChanges();

            return Ok(new
            {
                Success = true,
                Message = "Reservation updated successfully"
            });
        }

        // ======================================
        // DELETE RESERVATION
        // ======================================

        [HttpDelete("{id}")]
        public IActionResult DeleteReservation(int id)
        {
            var reservation = _context.Reservations.Find(id);

            if (reservation == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Reservation not found"
                });
            }

            var room = _context.Rooms.Find(reservation.RoomId);

            if (room != null)
            {
                room.Status = "Available";
            }

            _context.Reservations.Remove(reservation);

            _context.SaveChanges();

            return Ok(new
            {
                Success = true,
                Message = "Reservation deleted successfully"
            });
        }
    }
}