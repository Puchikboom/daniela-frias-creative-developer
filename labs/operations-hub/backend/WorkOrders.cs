namespace OperationsHub;

public record WorkOrder(int Id, string Title, string Status, string Assignee);
public record NewWorkOrder(string? Title, string? Assignee);
public static class WorkOrderRules
{
    public static readonly string[] ValidStatuses = ["new", "in_progress", "completed"];
    public static bool ValidTitle(string? title) => !string.IsNullOrWhiteSpace(title) && title.Trim().Length is >= 3 and <= 120;
    public static bool ValidStatus(string? status) => status is not null && ValidStatuses.Contains(status);
    public static WorkOrder Create(int id, NewWorkOrder input)
    {
        if (!ValidTitle(input.Title)) throw new ArgumentException("Title must have 3–120 characters.");
        var assignee = string.IsNullOrWhiteSpace(input.Assignee) ? "Unassigned" : input.Assignee.Trim();
        if (assignee.Length > 100) throw new ArgumentException("Assignee is too long.");
        return new WorkOrder(id, input.Title!.Trim(), "new", assignee);
    }
}
