using HotelReservation.API.Data;
using Microsoft.AspNetCore.Mvc;

namespace HotelReservation.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DashboardController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("stats")]
        public IActionResult GetStats()
        {
            var totalRooms = _context.Rooms.Count();
            var totalCustomers = _context.Customers.Count();
            var totalReservations = _context.Reservations.Count();
            var totalRevenue = _context.Payments.Sum(p => p.Amount);

            return Ok(new
            {
                totalRooms,
                totalCustomers,
                totalReservations,
                totalRevenue
            });
        }
    }
}