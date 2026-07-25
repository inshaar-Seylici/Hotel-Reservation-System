using System.ComponentModel.DataAnnotations;

namespace HotelReservation.API.Models
{
    public class Customer
    {
        public int CustomerId { get; set; }

        [Required(ErrorMessage = "Full Name is required")]
        [StringLength(100)]
        public string FullName { get; set; } = string.Empty;

        [Required(ErrorMessage = "Phone is required")]
        [Phone]
        public string Phone { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email is required")]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Address is required")]
        [StringLength(200)]
        public string Address { get; set; } = string.Empty;

        [Required]
        public string Status { get; set; } = "Active";

        public DateTime CreatedAt { get; set; }

        // Navigation Property
        public ICollection<Reservation>? Reservations { get; set; }
    }
}