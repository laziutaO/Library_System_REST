using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessLogicLayer.DTOs
{
    public record BorrowingGetRequest(
        Guid BookId,
        string BookTitle,
        Guid LibraryId,
        string LibraryName,
        Guid UserId,
        string UserName,
        DateOnly BorrowedDate,
        DateOnly DueDate,
        DateOnly? ReturnedAt,
        bool IsOverdue);
}
