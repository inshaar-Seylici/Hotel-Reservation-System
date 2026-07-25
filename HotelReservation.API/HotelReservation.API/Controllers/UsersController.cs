
using HotelReservation.API.Models;
using HotelReservation.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace HotelReservation.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;

        public UsersController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpGet]
        public IActionResult GetUsers()
        {
            return Ok(_userService.GetAllUsers());
        }

        [HttpGet("{id}")]
        public IActionResult GetUserById(int id)
        {
            var user = _userService.GetUserById(id);

            if (user == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "User not found"
                });
            }

            return Ok(user);
        }

        [HttpPost]
        public IActionResult CreateUser(User user)
        {
            try
            {
                _userService.AddUser(user);

                return Ok(new
                {
                    Success = true,
                    Message = "User registered successfully",
                    Data = user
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
        public IActionResult UpdateUser(int id, User user)
        {
            var existingUser = _userService.GetUserById(id);

            if (existingUser == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "User not found"
                });
            }

            existingUser.FullName = user.FullName;
            existingUser.Username = user.Username;
            existingUser.PasswordHash = user.PasswordHash;
            existingUser.Role = user.Role;
            existingUser.Status = user.Status;

            _userService.UpdateUser(existingUser);

            return Ok(new
            {
                Success = true,
                Message = "User updated successfully"
            });
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteUser(int id)
        {
            var user = _userService.GetUserById(id);

            if (user == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "User not found"
                });
            }

            _userService.DeleteUser(user);

            return Ok(new
            {
                Success = true,
                Message = "User deleted successfully"
            });
        }
    }
}

