// الأدوار: ADMIN هو المدير (Manager) و TECH هو التقني
export enum Role {
  ADMIN = 'ADMIN',
  TECH = 'TECH',
}

// حالة الجهاز: في الانتظار / يتصلّح توّا / واجد
export enum DeviceStatus {
  PENDING = 'PENDING',
  REPAIRING = 'REPAIRING',
  READY = 'READY',
}

// الدرجة: A كيف الجديد، B حالة ممتازة، C حالة مقبولة، NONE ما فماش تقييم
export enum DeviceGrade {
  A = 'A',
  B = 'B',
  C = 'C',
  NONE = 'NONE',
}
