using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TestInforce.Data;

namespace TestInforce.Controllers;

[ApiController]
[Route("{shortCode}")]
public class RedirectController : ControllerBase
{
    private readonly AppDbContext _context;

    public RedirectController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> RedirectToOriginal(string shortCode)
    {
        var url = await _context.ShortUrls.FirstOrDefaultAsync(s => s.ShortCode == shortCode);
        if (url == null) return NotFound();

        return Redirect(url.OriginalUrl);
    }
}