using System.ComponentModel.DataAnnotations;

namespace HotelReservation.API.Models
{
    public class Payment
    {
        public int PaymentId { get; set; }

        [Required(ErrorMessage = "Reservation is required")]
        public int ReservationId { get; set; }

        // Amount waxaa xisaabinaya backend-ka
        public decimal Amount { get; set; }

        [Required(ErrorMessage = "Payment Method is required")]
        [StringLength(50)]
        public string PaymentMethod { get; set; } = string.Empty;

        [Required(ErrorMessage = "Payment Date is required")]
        [DataType(DataType.Date)]
        public DateTime PaymentDate { get; set; }

        // NEW
        [Required]
        [StringLength(20)]
        public string PaymentStatus { get; set; } = "Unpaid";

        public DateTime CreatedAt { get; set; }

        public Reservation? Reservation { get; set; }
    }
}