export type Role = "Admin" | "Account";
export type PaymentStatus = "Paid" | "Due";
export type TdsType = "percent" | "amount";
export type PaymentMethod = "GPay" | "Account Transfer" | "Cheque" | "Cash" | "Other";

export interface AppUser {
  id: number;
  username: string;
  displayName: string;
  role: Role;
  active: boolean;
}

export interface Bill {
  id: number;
  serialNumber: string;
  date: string;
  billNumber: string;
  partyName: string;
  gstNumber: string;
  majorItem: string;
  category: string;
  area: string;
  stateCode: string;
  basePrice: number;
  gstPercent: number;
  gstAmount: number;
  tdsType: TdsType;
  tdsInput: number;
  tdsAmount: number;
  finalAmount: number;
  paidAmount: number;
  status: PaymentStatus;
  paymentMethod: PaymentMethod;
  paymentMethodOther: string;
  chequeNumber: string;
  chequeDate: string;
  prNumber: string;
  notes: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: number;
  username: string;
  role: Role;
  action: string;
  entityType: string;
  entityId: string;
  details: string;
  previousHash: string;
  hash: string;
  createdAt: string;
}

export interface PaymentHistory {
  id: number;
  billId: number;
  serialNumber: string;
  billNumber: string;
  partyName: string;
  majorItem: string;
  amount: number;
  totalPaidAfter: number;
  balanceAfter: number;
  paymentMethod: PaymentMethod;
  paymentMethodOther: string;
  chequeNumber: string;
  paymentDate: string;
  recordedBy: string;
  createdAt: string;
}

export interface DashboardPayload {
  user: AppUser;
  bills: Bill[];
  paymentHistory: PaymentHistory[];
  audit: AuditLog[];
  users: AppUser[];
  nextSerial: string;
}
