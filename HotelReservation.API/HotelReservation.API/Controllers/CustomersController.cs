using HotelReservation.API.Data;
using HotelReservation.API.Models;
using Microsoft.AspNetCore.Mvc;

namespace HotelReservation.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustomersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CustomersController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetCustomers()
        {
            return Ok(_context.Customers.ToList());
        }

        [HttpGet("{id}")]
        public IActionResult GetCustomerById(int id)
        {
            var customer = _context.Customers.Find(id);

            if (customer == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Customer not found"
                });
            }

            return Ok(customer);
        }

        [HttpPost]
        public IActionResult CreateCustomer(Customer customer)
        {
            try
            {
                _context.Customers.Add(customer);
                _context.SaveChanges();

                return Ok(new
                {
                    Success = true,
                    Message = "Customer registered successfully",
                    Data = customer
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
        public IActionResult UpdateCustomer(int id, Customer customer)
        {
            var existingCustomer = _context.Customers.Find(id);

            if (existingCustomer == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Customer not found"
                });
            }

            existingCustomer.FullName = customer.FullName;
            existingCustomer.Phone = customer.Phone;
            existingCustomer.Email = customer.Email;
            existingCustomer.Address = customer.Address;
            existingCustomer.Status = customer.Status;

            _context.SaveChanges();

            return Ok(new
            {
                Success = true,
                Message = "Customer updated successfully"
            });
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteCustomer(int id)
        {
            var customer = _context.Customers.Find(id);

            if (customer == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Customer not found"
                });
            }

            _context.Customers.Remove(customer);
            _context.SaveChanges();

            return Ok(new
            {
                Success = true,
                Message = "Customer deleted successfully"
            });
        }
    }
}