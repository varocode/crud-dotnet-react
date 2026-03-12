using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddCors(options =>
{
    options.AddPolicy("frontend", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    dbContext.Database.EnsureCreated();

    if (!dbContext.Products.Any())
    {
        dbContext.Products.AddRange(
            new Product
            {
                Name = "Coca-Cola",
                Category = "Refrescos",
                Price = 50.00m,
                Stock = 100,
                Description = "Bebida refrescante clasica.",
                CreatedAt = DateTime.UtcNow.AddMinutes(-8)
            },
            new Product
            {
                Name = "Pepsi",
                Category = "Refrescos",
                Price = 48.00m,
                Stock = 90,
                Description = "Refresco carbonatado de cola.",
                CreatedAt = DateTime.UtcNow.AddMinutes(-7)
            },
            new Product
            {
                Name = "Agua Dasani",
                Category = "Agua",
                Price = 25.00m,
                Stock = 150,
                Description = "Botella de agua purificada.",
                CreatedAt = DateTime.UtcNow.AddMinutes(-6)
            },
            new Product
            {
                Name = "Jugo de Naranja",
                Category = "Jugos",
                Price = 65.00m,
                Stock = 60,
                Description = "Jugo natural listo para tomar.",
                CreatedAt = DateTime.UtcNow.AddMinutes(-5)
            },
            new Product
            {
                Name = "Papas Lays",
                Category = "Snacks",
                Price = 35.00m,
                Stock = 120,
                Description = "Papas fritas crujientes sabor clasico.",
                CreatedAt = DateTime.UtcNow.AddMinutes(-4)
            },
            new Product
            {
                Name = "Galletas Oreo",
                Category = "Galletas",
                Price = 40.00m,
                Stock = 85,
                Description = "Galletas de chocolate con crema.",
                CreatedAt = DateTime.UtcNow.AddMinutes(-3)
            },
            new Product
            {
                Name = "Chocolate Milka",
                Category = "Dulces",
                Price = 70.00m,
                Stock = 55,
                Description = "Barra de chocolate con leche.",
                CreatedAt = DateTime.UtcNow.AddMinutes(-2)
            },
            new Product
            {
                Name = "Cafe Santo Domingo",
                Category = "Cafe",
                Price = 180.00m,
                Stock = 40,
                Description = "Cafe molido premium dominicano.",
                CreatedAt = DateTime.UtcNow.AddMinutes(-1)
            }
        );

        dbContext.SaveChanges();
    }
}

app.UseCors("frontend");
app.UseAuthorization();
app.MapControllers();
app.Run();

public partial class Program { }
