// Mock data product — dùng cho bài tập filter/group/sort.
// stock = 0 cố tình có mặt để làm bài "kiểm tra có product hết hàng không" (Bài 05).

export const products = [
  { id: 101, name: 'Laptop Dell XPS 13', category: 'laptop', price: 32000000, stock: 5, status: 'available' },
  { id: 102, name: 'MacBook Air M3', category: 'laptop', price: 28500000, stock: 0, status: 'out-of-stock' },
  { id: 103, name: 'iPhone 17 Pro', category: 'phone', price: 34990000, stock: 12, status: 'available' },
  { id: 104, name: 'Samsung Galaxy S26', category: 'phone', price: 26990000, stock: 8, status: 'available' },
  { id: 105, name: 'iPad Pro 13', category: 'tablet', price: 31990000, stock: 0, status: 'out-of-stock' },
  { id: 106, name: 'AirPods Pro 3', category: 'accessory', price: 6490000, stock: 30, status: 'available' },
  { id: 107, name: 'Logitech MX Master 4', category: 'accessory', price: 2790000, stock: 15, status: 'available' },
  { id: 108, name: 'Dell UltraSharp 27', category: 'monitor', price: 12500000, stock: 3, status: 'available' },
  { id: 109, name: 'LG Gram 16', category: 'laptop', price: 29900000, stock: 4, status: 'available' },
  { id: 110, name: 'Anker PowerBank 20K', category: 'accessory', price: 990000, stock: 50, status: 'available' },
]
