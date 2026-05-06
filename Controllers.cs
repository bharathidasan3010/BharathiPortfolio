using Microsoft.AspNetCore.Mvc;
using Portfolio.API.DTOs;
using Portfolio.API.Services;

namespace Portfolio.API.Controllers;

[ApiController, Route("api/[controller]")]
public class ProjectsController(IProjectService svc) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? category) =>
        Ok(await svc.GetAllAsync(category));

    [HttpGet("{id}")]
    public async Task<IActionResult> Get(int id) =>
        await svc.GetByIdAsync(id) is {} p ? Ok(p) : NotFound();

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateProjectDto dto)
    {
        var project = await svc.CreateAsync(dto);
        return CreatedAtAction(nameof(Get), new { id = project.Id }, project);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] CreateProjectDto dto) =>
        await svc.UpdateAsync(id, dto) ? NoContent() : NotFound();

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id) =>
        await svc.DeleteAsync(id) ? NoContent() : NotFound();
}

[ApiController, Route("api/[controller]")]
public class ContactController(IContactService svc) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Submit([FromBody] ContactDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);
        await svc.SubmitAsync(dto);
        return Ok(new { message = "Message sent successfully!" });
    }

    [HttpGet]
    public async Task<IActionResult> GetAll() => Ok(await svc.GetAllAsync());
}

[ApiController, Route("api/[controller]")]
public class TestimonialsController(ITestimonialService svc) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetActive() => Ok(await svc.GetActiveAsync());
}

// Services interfaces
namespace Portfolio.API.Services;

public interface IProjectService
{
    Task<IEnumerable<ProjectDto>> GetAllAsync(string? category);
    Task<ProjectDto?> GetByIdAsync(int id);
    Task<ProjectDto> CreateAsync(CreateProjectDto dto);
    Task<bool> UpdateAsync(int id, CreateProjectDto dto);
    Task<bool> DeleteAsync(int id);
}

public interface IContactService
{
    Task SubmitAsync(ContactDto dto);
    Task<IEnumerable<Contact>> GetAllAsync();
}

public interface ITestimonialService
{
    Task<IEnumerable<TestimonialDto>> GetActiveAsync();
}
