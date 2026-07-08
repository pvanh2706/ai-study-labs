namespace DotnetLearning.Domain.Entities;

// Luồng tính tiền (sẽ tự implement ở Giai đoạn 4 — Business Logic):
// SubTotal (tiền hàng) -> DiscountAmount (giảm giá) -> ServiceCharge (phí dịch vụ)
// -> TaxAmount (thuế) -> TotalAmount (tổng cộng)
public class Invoice
{
    public int Id { get; set; }
    public string InvoiceNo { get; set; } = string.Empty;
    public int CustomerId { get; set; }
    public DateTime InvoiceDate { get; set; }

    public decimal SubTotal { get; set; }
    public decimal DiscountAmount { get; set; }
    public decimal ServiceCharge { get; set; }
    public decimal TaxAmount { get; set; }
    public decimal TotalAmount { get; set; }
}
