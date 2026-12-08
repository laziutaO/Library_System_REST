using Azure.Core;
using BusinessLogicLayer.DTOs;
using BusinessLogicLayer.Interfaces;
using DataAccessLayer.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using System.Security.Claims;

namespace Library_API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class UsersController : Controller
    {
        private readonly IUserService _userService;
        private readonly UserManager<ApplicationUser> _userManager;
        public UsersController(IUserService userService, UserManager<ApplicationUser> userManager)
        {
            _userService = userService;
            _userManager = userManager;
        }
        [HttpGet]
        [Route("current")]
        public async Task<IActionResult> GetMe()
        {
            var user = await _userService.GetCurrentAsync(User);
            return Ok(new Dictionary<string, UserGetResponce>()
            {
                ["user"] = user
            });
        }
        
        [Authorize(Roles = "Admin")]
        [HttpGet]
        [Route("{id:Guid}")]
        public async Task<IActionResult> GetUser([FromRoute] Guid id)
        {
            var user = await _userService.GetUserAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(new Dictionary<string, UserGetResponce>()
            {
                ["user"] = user
            });
        }
        
        [Authorize(Roles = "Admin")]
        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _userService.GetAllUsersAsync();
            return Ok(new Dictionary<string, IEnumerable<UserSimpleGetResponce>>()
            {
                ["users"] = users
            });

        }
        
        [Authorize(Roles = "Admin")]
        [HttpPut]
        [Route("{id:Guid}")]
        public async Task<IActionResult> UpdateUser([FromRoute] Guid id, [FromBody] UserUpdateRequest request)
        {
            var user = await _userService.UpdateUserAsync(id, request);
            if (user == null)
                return NotFound();

            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete]
        [Route("{id:Guid}")]
        public async Task<IActionResult> DeleteUser([FromRoute] Guid id)
        {
            var user = await _userService.DeleteUserAsync(id);
            if (user == null)
                return NotFound();

            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpPatch]
        [Route("{id:Guid}")]
        public async Task ChangeRole([FromRoute] Guid id, [FromBody] RoleRequest request)
        {
            var user = await _userManager.FindByIdAsync(id.ToString());
            if (user == null)
                throw new Exception("No user found");
            var roles = await _userManager.GetRolesAsync(user);
            if (roles.Any())
            {
                var old_role_remove = await _userManager.RemoveFromRoleAsync(user, roles.FirstOrDefault());
                var new_role_add = await _userManager.AddToRoleAsync(user, request.role);
                if (!new_role_add.Succeeded)
                {
                    throw new Exception("Failed to add new role");
                }
            }
        }
    }
}
