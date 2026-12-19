using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Entities
{
    public class Borrowing
    {
        [Key]
        public Guid Id { get; set; }
        public Guid UserId { get; set; }
        public Guid BookCopyId { get; set; }
        public Guid LibraryId { get; set; }
        public DateOnly BorrowedDate { get; set; } = DateOnly.FromDateTime(DateTime.UtcNow);
        public DateOnly DueDate { get; set; }
        public DateOnly? ReturnedAt { get; set; }
        public bool IsOverdue 
        { 
            get => !ReturnedAt.HasValue && DueDate < DateOnly.FromDateTime(DateTime.UtcNow); 
        }

     
        public BookCopy BookCopy { get; set; } = null!;
        public Library Library { get; set; } = null!;
        public ApplicationUser User { get; set; } = null!;

    }
}
