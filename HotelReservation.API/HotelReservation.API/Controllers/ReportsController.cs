using HotelReservation.API.Data;
using Microsoft.AspNetCore.Mvc;

namespace HotelReservation.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReportsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ReportsController(AppDbContext context)
        {
            _context = context;
        }

        // ============================================
        // DASHBOARD REPORT
        // ============================================
        [HttpGet("dashboard")]
        public IActionResult GetDashboardReport()
        {
            try
            {
                var totalUsers =
                    _context.Users.Count();

                var totalCustomers =
                    _context.Customers.Count();

                var totalRooms =
                    _context.Rooms.Count();

                var availableRooms =
                    _context.Rooms.Count(r =>
                        r.Status == "Available");

                var bookedRooms =
                    _context.Rooms.Count(r =>
                        r.Status == "Booked");

                var occupiedRooms =
                    _context.Rooms.Count(r =>
                        r.Status == "Occupied");
                var maintenanceRooms =
                    _context.Rooms.Count(r =>
                     r.Status == "Maintenance");

                var totalReservations =
                    _context.Reservations.Count();

                var bookedReservations =
                    _context.Reservations.Count(r =>
                        r.Status == "Booked");

                var checkedInGuests =
                    _context.Reservations.Count(r =>
                        r.Status == "Checked-In");

                var checkedOutGuests =
                    _context.Reservations.Count(r =>
                        r.Status == "Checked-Out");

                var cancelledReservations =
                    _context.Reservations.Count(r =>
                        r.Status == "Cancelled");

                var totalPayments =
                    _context.Payments.Count();

                var totalRevenue =
                    _context.Payments.Sum(p => p.Amount);
                return Ok(new
                {
                    TotalUsers = totalUsers,
                    TotalCustomers = totalCustomers,

                    TotalRooms = totalRooms,
                    AvailableRooms = availableRooms,
                    BookedRooms = bookedRooms,
                    OccupiedRooms = occupiedRooms,
                    MaintenanceRooms = maintenanceRooms,

                    TotalReservations = totalReservations,
                    BookedReservations = bookedReservations,
                    CheckedInGuests = checkedInGuests,
                    CheckedOutGuests = checkedOutGuests,
                    CancelledReservations = cancelledReservations,

                    TotalPayments = totalPayments,
                    TotalRevenue = totalRevenue
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Failed to generate report.",
                    Error = ex.Message
                });
            }
        }
    }
}