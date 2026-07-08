// Mock data invoice — dùng cho bài tính tổng tiền, group theo customer/transaction.
// ⚠️ CHÚ Ý: `discount` cố tình lúc có lúc không (undefined) — phục vụ Bài 06.
// `items` là nested array — phục vụ Bài 11 (transform nested data, flatMap).

export const invoices = [
  {
    id: 1001,
    code: 'INV-2026-001',
    customerId: 1,
    date: '2026-06-01',
    status: 'paid',
    discount: 500000,
    items: [
      { productId: 101, productName: 'Laptop Dell XPS 13', quantity: 1, unitPrice: 32000000 },
      { productId: 107, productName: 'Logitech MX Master 4', quantity: 1, unitPrice: 2790000 },
    ],
  },
  {
    id: 1002,
    code: 'INV-2026-002',
    customerId: 2,
    date: '2026-06-03',
    status: 'paid',
    items: [
      { productId: 103, productName: 'iPhone 17 Pro', quantity: 2, unitPrice: 34990000 },
    ],
  },
  {
    id: 1003,
    code: 'INV-2026-003',
    customerId: 1,
    date: '2026-06-10',
    status: 'pending',
    discount: 200000,
    items: [
      { productId: 106, productName: 'AirPods Pro 3', quantity: 2, unitPrice: 6490000 },
      { productId: 110, productName: 'Anker PowerBank 20K', quantity: 3, unitPrice: 990000 },
    ],
  },
  {
    id: 1004,
    code: 'INV-2026-004',
    customerId: 7,
    date: '2026-06-15',
    status: 'paid',
    items: [
      { productId: 104, productName: 'Samsung Galaxy S26', quantity: 1, unitPrice: 26990000 },
      { productId: 106, productName: 'AirPods Pro 3', quantity: 1, unitPrice: 6490000 },
    ],
  },
  {
    id: 1005,
    code: 'INV-2026-005',
    customerId: 4,
    date: '2026-06-21',
    status: 'cancelled',
    items: [
      { productId: 108, productName: 'Dell UltraSharp 27', quantity: 2, unitPrice: 12500000 },
    ],
  },
  {
    id: 1006,
    code: 'INV-2026-006',
    customerId: 7,
    date: '2026-07-02',
    status: 'pending',
    discount: 1000000,
    items: [
      { productId: 109, productName: 'LG Gram 16', quantity: 1, unitPrice: 29900000 },
      { productId: 107, productName: 'Logitech MX Master 4', quantity: 2, unitPrice: 2790000 },
      { productId: 110, productName: 'Anker PowerBank 20K', quantity: 1, unitPrice: 990000 },
    ],
  },
  {
    id: 1007,
    code: 'INV-2026-007',
    customerId: 10,
    date: '2026-07-05',
    status: 'paid',
    items: [
      { productId: 103, productName: 'iPhone 17 Pro', quantity: 1, unitPrice: 34990000 },
    ],
  },
]
