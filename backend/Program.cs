using Malajo.Api.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
var connectionString = builder.Configuration.GetConnectionString("MalajoDb");
builder.Services.AddDbContext<MalajoDbContext>(options =>
    options.UseMySQL(connectionString!));

var app = builder.Build();

app.MapGet("/db-check", async (MalajoDbContext db) =>
    await db.Database.CanConnectAsync() ? "Conectado" : "Sin conexión");

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
