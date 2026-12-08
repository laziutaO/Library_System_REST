using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessLogicLayer.DTOs
{
    public record UserSimpleGetResponce(
    string id,
    string firstName,
    string lastName,
    string userName,
    string email,
    string phone,
    bool isBlocked);
}
