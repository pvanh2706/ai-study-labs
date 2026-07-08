namespace DotnetLearning.Domain.Entities;

public class InvoiceItem
{
    public int Id { get; set; }
    public int InvoiceId { get; set; }
    public int ProductId { get; set; }
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }

    // LineTotal = Quantity * UnitPrice — ai chịu trách nhiệm tính giá trị này?
    // Câu hỏi này sẽ trả lời ở Giai đoạn 4 (Business Logic).
    public decimal LineTotal { get; set; }
}
