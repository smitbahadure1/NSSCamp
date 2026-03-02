export type UserRole = 'admin' | 'trainer' | 'cadet';

export interface Cadet {
  id: string;
  cadetId: string;
  name: string;
  enrollmentNo: string;
  unit: string;
  rank: string;
  bloodGroup: string;
  phone: string;
  email: string;
  address: string;
  joiningDate: string;
  medicalStatus: string;
  status: 'active' | 'inactive';
}

export interface AttendanceEntry {
  cadetId: string;
  present: boolean;
}

export interface AttendanceRecord {
  date: string;
  entries: AttendanceEntry[];
}

export interface Camp {
  id: string;
  name: string;
  type: 'ATC' | 'RDC' | 'TSC';
  location: string;
  startDate: string;
  endDate: string;
  incharge: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  assignedCadets: string[];
}

export interface InventoryItem {
  id: string;
  name: string;
  stockAvailable: number;
  totalStock: number;
  lowStockThreshold: number;
}

export interface IssueRecord {
  id: string;
  cadetId: string;
  cadetName: string;
  itemId: string;
  itemName: string;
  size: string;
  issueDate: string;
  returnDate: string;
}

export interface LeaveRequest {
  id: string;
  cadetId: string;
  cadetName: string;
  fromDate: string;
  toDate: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface PerformanceRecord {
  cadetId: string;
  cadetName: string;
  drillMarks: number;
  firingScore: number;
  physicalTest: number;
  examScore: number;
}
