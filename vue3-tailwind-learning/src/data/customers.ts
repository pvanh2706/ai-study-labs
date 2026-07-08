// Dữ liệu mẫu cho các bài thực hành — không cần API thật.
// Được cho sẵn để bạn tập trung vào UI, không mất thời gian tạo data.

import type { Customer } from '@/types/customer'

export const customers: Customer[] = [
  { id: 1, name: 'Nguyen Van An', email: 'an.nguyen@example.com', phone: '0901 234 567', company: 'FPT Software', status: 'active', createdAt: '2026-01-15' },
  { id: 2, name: 'Tran Thi Binh', email: 'binh.tran@example.com', phone: '0902 345 678', company: 'VNG Corporation', status: 'active', createdAt: '2026-02-03' },
  { id: 3, name: 'Le Hoang Cuong', email: 'cuong.le@example.com', phone: '0903 456 789', company: 'Tiki', status: 'inactive', createdAt: '2026-02-20' },
  { id: 4, name: 'Pham Thu Dung', email: 'dung.pham@example.com', phone: '0904 567 890', company: 'Shopee VN', status: 'active', createdAt: '2026-03-08' },
  { id: 5, name: 'Hoang Minh Duc', email: 'duc.hoang@example.com', phone: '0905 678 901', company: 'MoMo', status: 'inactive', createdAt: '2026-03-25' },
  { id: 6, name: 'Vu Thi Giang', email: 'giang.vu@example.com', phone: '0906 789 012', company: 'Viettel Solutions', status: 'active', createdAt: '2026-04-11' },
  { id: 7, name: 'Dang Quoc Huy', email: 'huy.dang@example.com', phone: '0907 890 123', company: 'Zalo', status: 'active', createdAt: '2026-05-02' },
  { id: 8, name: 'Bui Ngoc Lan', email: 'lan.bui@example.com', phone: '0908 901 234', company: 'Haravan', status: 'inactive', createdAt: '2026-05-19' },
  { id: 9, name: 'Do Van Minh', email: 'minh.do@example.com', phone: '0909 012 345', company: 'KMS Technology', status: 'active', createdAt: '2026-06-06' },
  { id: 10, name: 'Ngo Thanh Nga', email: 'nga.ngo@example.com', phone: '0910 123 456', company: 'NashTech', status: 'active', createdAt: '2026-06-28' },
]
