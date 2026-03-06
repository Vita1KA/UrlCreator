using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using TestInforce.Models;
using TestInforce.Models.DTOs;
using TestInforce.Services.Interfaces;

namespace TestInforce.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ShortUrlsController : ControllerBase
    {
        private readonly IShortUrlService _service;
        private readonly UserManager<ApplicationUser> _userManager;

        public ShortUrlsController(IShortUrlService service, UserManager<ApplicationUser> userManager)
        {
            _service = service;
            _userManager = userManager;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll() => Ok(await _service.GetAllAsync());

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateShortUrlDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            try
            {
                var userId = _userManager.GetUserId(User);
                var created = await _service.CreateAsync(dto.Url, userId);
                return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var url = await _service.GetByIdAsync(id);
            return url is null ? NotFound() : Ok(url);
        }

        [Authorize]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var url = await _service.GetByIdAsync(id);
            if (url == null) return NotFound();

            var userId = _userManager.GetUserId(User);
            var isAdmin = User.IsInRole("Admin");

            if (!isAdmin && url.CreatedByEmail != User.Identity?.Name)
                return Forbid();

            await _service.DeleteAsync(id);
            return NoContent();
        }
    }
}