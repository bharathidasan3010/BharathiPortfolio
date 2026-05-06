using Microsoft.EntityFrameworkCore;
using Portfolio.API.Data;
using Portfolio.API.Services;
using Portfolio.API.Middleware;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Database
builder.Services.AddDbContext<PortfolioDbContext>(opts =>
    opts.UseSqlServer(builder.Configuration.GetConnectionString("Default")));

// Services
builder.Services.AddScoped<IProjectService, ProjectService>();
builder.Services.AddScoped<IContactService, ContactService>();
builder.Services.AddScoped<ITestimonialService, TestimonialService>();

// CORS for Angular
builder.Services.AddCors(opts => opts.AddPolicy("Angular", policy =>
    policy.WithOrigins("http://localhost:4200", "https://your-domain.com")
          .AllowAnyHeader().AllowAnyMethod()));

// Email (optional)
builder.Services.Configure<EmailSettings>(builder.Configuration.GetSection("Email"));

var app = builder.Build();

if (app.Environment.IsDevelopment()) { app.UseSwagger(); app.UseSwaggerUI(); }

app.UseHttpsRedirection();
app.UseCors("Angular");
app.UseMiddleware<ExceptionMiddleware>();
app.MapControllers();
app.Run();
