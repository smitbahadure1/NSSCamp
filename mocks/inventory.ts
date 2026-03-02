import { InventoryItem, IssueRecord, LeaveRequest, PerformanceRecord } from '@/types';

export const mockInventory: InventoryItem[] = [
  { id: '1', name: 'Uniform Set', stockAvailable: 25, totalStock: 100, lowStockThreshold: 15 },
  { id: '2', name: 'Beret', stockAvailable: 40, totalStock: 100, lowStockThreshold: 20 },
  { id: '3', name: 'Belt', stockAvailable: 12, totalStock: 80, lowStockThreshold: 15 },
  { id: '4', name: 'Shoes', stockAvailable: 8, totalStock: 60, lowStockThreshold: 10 },
  { id: '5', name: 'Lanyard', stockAvailable: 55, totalStock: 100, lowStockThreshold: 20 },
  { id: '6', name: 'Badge', stockAvailable: 70, totalStock: 120, lowStockThreshold: 25 },
];

export const mockIssueRecords: IssueRecord[] = [
  {
    id: '1',
    cadetId: '1',
    cadetName: 'Arjun Sharma',
    itemId: '1',
    itemName: 'Uniform Set',
    size: 'M',
    issueDate: '2026-01-15',
    returnDate: '2026-06-15',
  },
  {
    id: '2',
    cadetId: '2',
    cadetName: 'Priya Patel',
    itemId: '2',
    itemName: 'Beret',
    size: 'S',
    issueDate: '2026-01-20',
    returnDate: '2026-06-20',
  },
  {
    id: '3',
    cadetId: '5',
    cadetName: 'Amit Jadhav',
    itemId: '4',
    itemName: 'Shoes',
    size: '9',
    issueDate: '2026-02-01',
    returnDate: '2026-07-01',
  },
];

export const mockLeaves: LeaveRequest[] = [
  {
    id: '1',
    cadetId: '3',
    cadetName: 'Rohit Deshmukh',
    fromDate: '2026-03-05',
    toDate: '2026-03-08',
    reason: 'Family function',
    status: 'approved',
  },
  {
    id: '2',
    cadetId: '4',
    cadetName: 'Sneha Kulkarni',
    fromDate: '2026-03-10',
    toDate: '2026-03-12',
    reason: 'Medical appointment',
    status: 'pending',
  },
  {
    id: '3',
    cadetId: '6',
    cadetName: 'Kavita More',
    fromDate: '2026-02-20',
    toDate: '2026-02-22',
    reason: 'Personal emergency',
    status: 'rejected',
  },
];

export const mockPerformance: PerformanceRecord[] = [
  { cadetId: '1', cadetName: 'Arjun Sharma', drillMarks: 88, firingScore: 92, physicalTest: 85, examScore: 90 },
  { cadetId: '2', cadetName: 'Priya Patel', drillMarks: 78, firingScore: 74, physicalTest: 82, examScore: 80 },
  { cadetId: '3', cadetName: 'Rohit Deshmukh', drillMarks: 65, firingScore: 60, physicalTest: 70, examScore: 68 },
  { cadetId: '5', cadetName: 'Amit Jadhav', drillMarks: 92, firingScore: 95, physicalTest: 88, examScore: 94 },
  { cadetId: '7', cadetName: 'Vikram Singh', drillMarks: 96, firingScore: 98, physicalTest: 94, examScore: 97 },
  { cadetId: '4', cadetName: 'Sneha Kulkarni', drillMarks: 72, firingScore: 68, physicalTest: 75, examScore: 70 },
  { cadetId: '6', cadetName: 'Kavita More', drillMarks: 80, firingScore: 76, physicalTest: 78, examScore: 82 },
];

export const uniformSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
export const shoeSizes = ['6', '7', '8', '9', '10', '11', '12'];
