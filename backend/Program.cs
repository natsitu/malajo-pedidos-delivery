using Malajo.Api.Data;
using Malajo.Api.Repositories;
using Malajo.Api.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();

var connectionString = builder.Configuration.GetConnectionString("MalajoDb");
builder.Services.AddDbContext<MalajoDbContext>(options =>
    options.UseMySQL(connectionString!));

builder.Services.AddScoped<IPedidoRepository, PedidoRepository>();
builder.Services.AddScoped<IProductoRepository, ProductoRepository>();
builder.Services.AddScoped<IPedidoService, PedidoService>();

var app = builder.Build();

app.MapGet("/db-check", async (MalajoDbContext db) =>
    await db.Database.CanConnectAsync() ? "Conectado" : "Sin conexión");

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();