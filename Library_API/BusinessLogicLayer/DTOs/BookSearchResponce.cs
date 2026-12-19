using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessLogicLayer.DTOs
{
    public record BookSearchResponse(
    Guid Id,
    string Title
);
}
