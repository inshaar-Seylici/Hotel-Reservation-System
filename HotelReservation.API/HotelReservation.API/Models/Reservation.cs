using System.ComponentModel.DataAnnotations;

namespace HotelReservation.API.Models
{
    public class Reservation
    {
        public int ReservationId { get; set; }

        [Required(ErrorMessage = "Customer is required")]
        public int CustomerId { get; set; }

        [Required(ErrorMessage = "Room is required")]
        public int RoomId { get; set; }

        [Required(ErrorMessage = "Check In Date is required")]
        [DataType(DataType.Date)]
        public DateTime CheckInDate { get; set; }

        [Required(ErrorMessage = "Check Out Date is required")]
        [DataType(DataType.Date)]
        public DateTime CheckOutDate { get; set; }

        [Required(ErrorMessage = "Status is required")]
        public string Status { get; set; } = string.Empty;

        public string PaymentStatus { get; set; } = "Unpaid";

        public DateTime CreatedAt { get; set; }

        // Navigation Properties
        public Customer? Customer { get; set; }

        public Room? Room { get; set; }

        public ICollection<Payment>? Payments { get; set; }
    }
}