using Microsoft.EntityFrameworkCore;
using Portfolio.API.Data;
using Portfolio.API.DTOs;
using Portfolio.API.Models;
using System.Text.Json;

namespace Portfolio.API.Services;

public class ProjectService(PortfolioDbContext db) : IProjectService
{
    public async Task<IEnumerable<ProjectDto>> GetAllAsync(string? category)
    {
        var q = db.Projects.OrderBy(p => p.SortOrder).AsQueryable();
        if (!string.IsNullOrEmpty(category)) q = q.Where(p => p.Category == category);
        return await q.Select(p => ToDto(p)).ToListAsync();
    }

    public async Task<ProjectDto?> GetByIdAsync(int id) =>
        await db.Projects.Where(p => p.Id == id).Select(p => ToDto(p)).FirstOrDefaultAsync();

    public async Task<ProjectDto> CreateAsync(CreateProjectDto dto)
    {
        var p = new Project
        {
            Title = dto.Title, Description = dto.Description, Category = dto.Category,
            TechStack = JsonSerializer.Serialize(dto.TechStack),
            ImageUrl = dto.ImageUrl, LiveUrl = dto.LiveUrl, GithubUrl = dto.GithubUrl,
            IsFeatured = dto.IsFeatured
        };
        db.Projects.Add(p);
        await db.SaveChangesAsync();
        return ToDto(p);
    }

    public async Task<bool> UpdateAsync(int id, CreateProjectDto dto)
    {
        var p = await db.Projects.FindAsync(id);
        if (p is null) return false;
        p.Title = dto.Title; p.Description = dto.Description;
        p.Category = dto.Category; p.TechStack = JsonSerializer.Serialize(dto.TechStack);
        p.ImageUrl = dto.ImageUrl; p.LiveUrl = dto.LiveUrl; p.GithubUrl = dto.GithubUrl;
        await db.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var p = await db.Projects.FindAsync(id);
        if (p is null) return false;
        db.Projects.Remove(p);
        await db.SaveChangesAsync();
        return true;
    }

    private static ProjectDto ToDto(Project p) => new(
        p.Id, p.Title, p.Description, p.Category,
        p.TechStack is not null ? JsonSerializer.Deserialize<string[]>(p.TechStack) ?? [] : [],
        p.ImageUrl, p.LiveUrl, p.GithubUrl, p.IsFeatured);
}

public class ContactService(PortfolioDbContext db) : IContactService
{
    public async Task SubmitAsync(ContactDto dto)
    {
        db.Contacts.Add(new Contact
        {
            Name = dto.Name, Email = dto.Email,
            Subject = dto.Subject, Message = dto.Message
        });
        await db.SaveChangesAsync();
        // TODO: Send email notification via IEmailService
    }

    public async Task<IEnumerable<Contact>> GetAllAsync() =>
        await db.Contacts.OrderByDescending(c => c.CreatedAt).ToListAsync();
}

public class TestimonialService(PortfolioDbContext db) : ITestimonialService
{
    public async Task<IEnumerable<TestimonialDto>> GetActiveAsync() =>
        await db.Testimonials
            .Where(t => t.IsActive)
            .Select(t => new TestimonialDto(t.Id, t.Name, t.Role, t.Company, t.Text, t.AvatarUrl, t.Rating))
            .ToListAsync();
}

// ============ Exception Middleware ============
namespace Portfolio.API.Middleware;

public class ExceptionMiddleware(RequestDelegate next, ILogger<ExceptionMiddleware> logger)
{
    public async Task InvokeAsync(HttpContext ctx)
    {
        try { await next(ctx); }
        catch (Exception ex)
        {
            logger.LogError(ex, "Unhandled exception");
            ctx.Response.StatusCode = 500;
            await ctx.Response.WriteAsJsonAsync(new { error = "Internal server error" });
        }
    }
}

public class EmailSettings
{
    public string Host { get; set; } = string.Empty;
    public int Port { get; set; }
    public string User { get; set; } = string.Empty;
    public string Pass { get; set; } = string.Empty;
    public string To { get; set; } = string.Empty;
}
