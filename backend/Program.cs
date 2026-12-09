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

// Permite que el frontend se comunique con la api desde su origen local, ya que usan puertos diferentes. 
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy => // crea politica, sirve para identificarlo cuando se lo activa
    {
        policy.WithOrigins("http://localhost:5173") // la politica indica solicitudes desde ese origen. debe coincidir con esa direccion real, donde se abre react
              .AllowAnyHeader() // permite las cabeceras en el JSON frontend
              .AllowAnyMethod(); // permite los metodos HTTP para los pedidos
    });
});


var app = builder.Build();

app.MapGet("/db-check", async (MalajoDbContext db) =>
    await db.Database.CanConnectAsync() ? "Conectado" : "Sin conexión");

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseCors("Frontend"); // se indica que la aplicacion aplique esa politica a las solicitudes 

app.UseAuthorization();

app.MapControllers();

app.Run();