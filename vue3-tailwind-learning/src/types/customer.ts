// Type cho dữ liệu mẫu — dùng xuyên suốt các bài thực hành.
// Project này tập trung vào Tailwind nên type được cho sẵn, không phải bài tập.

export type CustomerStatus = 'active' | 'inactive'

export interface Customer {
  id: number
  name: string
  email: string
  phone: string
  company: string
  status: CustomerStatus
  createdAt: string
}
