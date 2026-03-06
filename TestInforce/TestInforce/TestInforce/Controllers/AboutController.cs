using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using TestInforce.Services.Interfaces;

namespace TestInforce.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AboutController : ControllerBase
    {
        private readonly IAboutService _service;

        public AboutController(IAboutService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var description = await _service.GetDescriptionAsync();
            return Ok(new { description });
        }

        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> Update([FromBody] string description)
        {
            if (string.IsNullOrWhiteSpace(description))
                return BadRequest("Description cannot be empty.");

            await _service.UpdateDescriptionAsync(description);
            return Ok(new { description });
        }
    }
}