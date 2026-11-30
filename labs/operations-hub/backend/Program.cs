using OperationsHub;

var builder = WebApplication.CreateBuilder(args);
// Local demo only: no identity provider or persisted database. Never deploy as production API.
builder.Services.AddCors(p => p.AddPolicy("local-demo", policy =>
    policy.WithOrigins("http://localhost:4200", "http://127.0.0.1:4200").AllowAnyHeader().AllowAnyMethod()));
var app = builder.Build();
app.UseCors("local-demo");
var orders = new List<WorkOrder>
{
    new(1, "Review synthetic inquiry", "new", "Avery"),
    new(2, "Validate example API", "in_progress", "Morgan")
};
object gate = new();
app.MapGet("/api/health", () => Results.Ok(new { ok = true, mode = "local-prototype" }));
app.MapGet("/api/orders", () => { lock (gate) return Results.Ok(orders.OrderBy(x => x.Id).ToArray()); });
app.MapPost("/api/orders", (NewWorkOrder input) =>
{
    lock (gate)
    {
        WorkOrder item;
        try { item = WorkOrderRules.Create(orders.Count == 0 ? 1 : orders.Max(x => x.Id) + 1, input); }
        catch (ArgumentException ex) { return Results.BadRequest(new { error = ex.Message }); }
        orders.Add(item);
        return Results.Created($"/api/orders/{item.Id}", item);
    }
});
app.MapPatch("/api/orders/{id:int}/status", (int id, UpdateStatus body) =>
{
    if (!WorkOrderRules.ValidStatus(body.Status)) return Results.BadRequest(new { error = "Invalid status" });
    lock (gate)
    {
        var index = orders.FindIndex(x => x.Id == id);
        if (index < 0) return Results.NotFound();
        orders[index] = orders[index] with { Status = body.Status! };
        return Results.Ok(orders[index]);
    }
});
app.Run();
public record UpdateStatus(string? Status);
