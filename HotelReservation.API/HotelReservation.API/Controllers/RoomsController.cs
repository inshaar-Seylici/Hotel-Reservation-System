using HotelReservation.API.Data;
using HotelReservation.API.Models;
using Microsoft.AspNetCore.Mvc;

namespace HotelReservation.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RoomsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public RoomsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetRooms()
        {
            return Ok(_context.Rooms.ToList());
        }

        // Get only available rooms
        [HttpGet("available")]
        public IActionResult GetAvailableRooms()
        {
            var rooms = _context.Rooms
                .Where(r => r.Status == "Available")
                .ToList();

            return Ok(rooms);
        }

        [HttpGet("{id}")]
        public IActionResult GetRoomById(int id)
        {
            var room = _context.Rooms.Find(id);

            if (room == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Room not found"
                });
            }

            return Ok(room);
        }

        [HttpPost]
        public IActionResult CreateRoom(Room room)
        {
            try

            {

                // Check if room number already exists
                var roomExists = _context.Rooms.Any(r => r.RoomNumber == room.RoomNumber);

                if (roomExists)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = $"Room {room.RoomNumber} already exists."
                    });
                }

                _context.Rooms.Add(room);
                _context.SaveChanges();

                return Ok(new
                {
                    Success = true,
                    Message = "Room registered successfully",
                    Data = room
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

        [HttpPut("{id}")]
        public IActionResult UpdateRoom(int id, Room room)
        {
            var existingRoom = _context.Rooms.Find(id);

            // Check duplicate room number (exclude current room)
            var roomExists = _context.Rooms.Any(r =>
                r.RoomNumber == room.RoomNumber &&
                r.RoomId != id);

            if (roomExists)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = $"Room {room.RoomNumber} already exists."
                });
            }


            if (existingRoom == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Room not found"
                });
            }

            existingRoom.RoomNumber = room.RoomNumber;
            existingRoom.RoomType = room.RoomType;
            existingRoom.Floor = room.Floor;
            existingRoom.PricePerNight = room.PricePerNight;
            existingRoom.Status = room.Status;

            _context.SaveChanges();

            return Ok(new
            {
                Success = true,
                Message = "Room updated successfully"
            });
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteRoom(int id)
        {
            var room = _context.Rooms.Find(id);

            if (room == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Room not found"
                });
            }

            _context.Rooms.Remove(room);
            _context.SaveChanges();

            return Ok(new
            {
                Success = true,
                Message = "Room deleted successfully"
            });
        }
    }
}