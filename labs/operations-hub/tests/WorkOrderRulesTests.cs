using OperationsHub;
using Xunit;

public class WorkOrderRulesTests
{
    [Theory]
    [InlineData("")]
    [InlineData("x")]
    [InlineData(null)]
    public void Invalid_titles_rejected(string? title) => Assert.False(WorkOrderRules.ValidTitle(title));

    [Fact]
    public void Creates_new_order_with_trimmed_values()
    {
        var order = WorkOrderRules.Create(42, new NewWorkOrder("  Review request  ", "  Avery  "));
        Assert.Equal(42, order.Id);
        Assert.Equal("Review request", order.Title);
        Assert.Equal("Avery", order.Assignee);
        Assert.Equal("new", order.Status);
    }

    [Fact]
    public void Status_is_allowlisted()
    {
        Assert.True(WorkOrderRules.ValidStatus("completed"));
        Assert.False(WorkOrderRules.ValidStatus("deleted"));
    }

    [Fact]
    public void Very_long_assignee_rejected()
    {
        Assert.Throws<ArgumentException>(() => WorkOrderRules.Create(1, new NewWorkOrder("Valid title", new string('x', 101))));
    }
}
