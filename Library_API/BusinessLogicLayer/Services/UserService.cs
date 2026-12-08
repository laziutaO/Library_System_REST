using BusinessLogicLayer.DTOs;
using BusinessLogicLayer.Interfaces;
using DataAccessLayer.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;


namespace BusinessLogicLayer.Services
{
    public class UserService: IUserService
    {
        private readonly UserManager<ApplicationUser> _userManager;
        public UserService(UserManager<ApplicationUser> userManager) 
        {
            _userManager = userManager;
        }

        public async Task<UserGetResponce> GetCurrentAsync(ClaimsPrincipal claims)
        {
            var user = await _userManager.GetUserAsync(claims);
            if (user == null)
            {
                throw new UnauthorizedAccessException();
            }
            var roles = await _userManager.GetRolesAsync(user);
            if(roles == null)
            {
                throw new Exception("User has no role");
            }
            return new(
                user.Id.ToString(),
                user.FirstName,
                user.LastName,
                user.UserName,
                user.Email,
                user.PhoneNumber,
                roles.FirstOrDefault(),
                user.IsBlocked
            );
        }

        public async Task<UserGetResponce?> DeleteUserAsync(Guid id)
        {
            var user = await _userManager.FindByIdAsync(id.ToString());
            if (user == null)
                return null;
            var roles = await _userManager.GetRolesAsync(user);
            if (roles == null)
            {
                throw new Exception("User has no role");
            }
            await _userManager.DeleteAsync(user);
            return new(
                user.Id.ToString(),
                user.FirstName,
                user.LastName,
                user.UserName,
                user.Email,
                user.PhoneNumber,
                roles.FirstOrDefault(),
                user.IsBlocked
            );
        }

        public async Task<IEnumerable<UserSimpleGetResponce>> GetAllUsersAsync()
        {
            var users = await _userManager.Users.ToListAsync();

            return users.Select(user => new UserSimpleGetResponce(
                user.Id.ToString(),
                user.FirstName,
                user.LastName,
                user.UserName,
                user.Email,
                user.PhoneNumber,
                user.IsBlocked
            ));
        }

        public async Task<UserGetResponce?> GetUserAsync(Guid id)
        {
            var user = await _userManager.FindByIdAsync(id.ToString());
            if (user == null)
                return null;
            var roles = await _userManager.GetRolesAsync(user);
            if (roles == null)
            {
                throw new Exception("User has no role");
            }
            return new(
                user.Id.ToString(),
                user.FirstName,
                user.LastName,
                user.UserName,
                user.Email,
                user.PhoneNumber,
                roles.FirstOrDefault(),
                user.IsBlocked
            );
        }

        public async Task<UserGetResponce?> UpdateUserAsync(Guid id, UserUpdateRequest request)
        {
            var user = await _userManager.FindByIdAsync(id.ToString());
            if (user == null)
                return null;
            user.IsBlocked = request.isBlocked;
            var result = await _userManager.UpdateAsync(user);
            var roles = await _userManager.GetRolesAsync(user);
            if (roles == null)
            {
                throw new Exception("User has no role");
            }
            if (result.Succeeded)
                return new(
                user.Id.ToString(),
                user.FirstName,
                user.LastName,
                user.UserName,
                user.Email,
                user.PhoneNumber,
                roles.FirstOrDefault(),
                request.isBlocked
                );
            throw new Exception(string.Join("; ", result.Errors.Select(e => e.Description)));
        }
    }
}
