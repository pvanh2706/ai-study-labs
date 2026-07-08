// Mock data customer — dùng xuyên suốt các bài học.
// ⚠️ CHÚ Ý: một số field cố tình bị null/undefined/thiếu (email, phone, discountRate)
// để giống dữ liệu thật từ backend — phục vụ Bài 06 (null/undefined) và Bài 10-11.
// Đừng "sửa cho sạch" — dữ liệu bẩn chính là bài tập.

export const customers = [
  { id: 1, name: 'Nguyen Van An', email: 'an.nguyen@example.com', phone: '0901234567', status: 'active', city: 'Ha Noi', discountRate: 0.05, createdAt: '2026-01-15' },
  { id: 2, name: 'Tran Thi Binh', email: 'binh.tran@example.com', phone: '0902345678', status: 'active', city: 'Ho Chi Minh', discountRate: 0.1, createdAt: '2026-02-03' },
  { id: 3, name: 'Le Hoang Cuong', email: null, phone: '0903456789', status: 'inactive', city: 'Da Nang', discountRate: 0, createdAt: '2026-02-20' },
  { id: 4, name: 'Pham Thu Dung', email: 'dung.pham@example.com', phone: null, status: 'active', city: 'Ha Noi', createdAt: '2026-03-08' },
  { id: 5, name: 'Hoang Minh Duc', email: 'duc.hoang@example.com', phone: '0905678901', status: 'blocked', city: 'Can Tho', discountRate: 0.05, createdAt: '2026-03-25' },
  { id: 6, name: 'Vu Thi Giang', email: null, phone: null, status: 'inactive', city: 'Hai Phong', createdAt: '2026-04-11' },
  { id: 7, name: 'Dang Quoc Huy', email: 'huy.dang@example.com', phone: '0907890123', status: 'active', city: 'Ho Chi Minh', discountRate: 0.15, createdAt: '2026-05-02' },
  { id: 8, name: 'Bui Ngoc Lan', email: 'lan.bui@example.com', phone: '0908901234', status: 'active', city: 'Da Nang', discountRate: 0, createdAt: '2026-05-19' },
  { id: 9, name: 'Do Van Minh', email: 'minh.do@example.com', phone: '0909012345', status: 'inactive', city: 'Ha Noi', createdAt: '2026-06-06' },
  { id: 10, name: 'Ngo Thanh Nga', email: 'nga.ngo@example.com', phone: '0910123456', status: 'active', city: 'Ho Chi Minh', discountRate: 0.1, createdAt: '2026-06-28' },
]
