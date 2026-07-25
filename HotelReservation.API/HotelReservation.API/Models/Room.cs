    using System.ComponentModel.DataAnnotations;

    namespace HotelReservation.API.Models
    {
        public class Room
        {
            public int RoomId { get; set; }

            [Required(ErrorMessage = "Room Number is required")]
            public string RoomNumber { get; set; } = string.Empty;

            [Required(ErrorMessage = "Room Type is required")]
            public string RoomType { get; set; } = string.Empty;

            [Required]
            [Range(1, 100)]
            public int Floor { get; set; }

            [Required]
            [Range(1, 100000)]
            public decimal PricePerNight { get; set; }

            [Required]
            public string Status { get; set; } = string.Empty;

            public DateTime CreatedAt { get; set; }

            // Navigation Property
            public ICollection<Reservation>? Reservations { get; set; }
        }
    }