import createContextHook from '@nkzw/create-context-hook';
import { useState, useCallback, useMemo } from 'react';
import {
  UserRole,
  Cadet,
  AttendanceRecord,
  Camp,
  InventoryItem,
  IssueRecord,
  LeaveRequest,
  PerformanceRecord,
} from '@/types';
import { mockCadets } from '@/mocks/cadets';
import { mockCamps } from '@/mocks/camps';
import { mockInventory, mockIssueRecords, mockLeaves, mockPerformance } from '@/mocks/inventory';

export const [AppProvider, useApp] = createContextHook(() => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [cadets, setCadets] = useState<Cadet[]>(mockCadets);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [camps, setCamps] = useState<Camp[]>(mockCamps);
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory);
  const [issueRecords, setIssueRecords] = useState<IssueRecord[]>(mockIssueRecords);
  const [leaves, setLeaves] = useState<LeaveRequest[]>(mockLeaves);
  const [performance] = useState<PerformanceRecord[]>(mockPerformance);

  const addCadet = useCallback((cadet: Cadet) => {
    setCadets(prev => [cadet, ...prev]);
    console.log('Cadet added:', cadet.name);
  }, []);

  const updateCadet = useCallback((updated: Cadet) => {
    setCadets(prev => prev.map(c => (c.id === updated.id ? updated : c)));
    console.log('Cadet updated:', updated.name);
  }, []);

  const saveAttendance = useCallback((record: AttendanceRecord) => {
    setAttendance(prev => {
      const existing = prev.findIndex(r => r.date === record.date);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = record;
        return updated;
      }
      return [record, ...prev];
    });
    console.log('Attendance saved for:', record.date);
  }, []);

  const getAttendanceForDate = useCallback(
    (date: string) => attendance.find(r => r.date === date),
    [attendance]
  );

  const getCadetAttendanceSummary = useCallback(
    (cadetId: string) => {
      let present = 0;
      let absent = 0;
      attendance.forEach(record => {
        const entry = record.entries.find(e => e.cadetId === cadetId);
        if (entry) {
          if (entry.present) present++;
          else absent++;
        }
      });
      const total = present + absent;
      const percentage = total > 0 ? Math.round((present / total) * 100) : 0;
      return { present, absent, total, percentage };
    },
    [attendance]
  );

  const addCamp = useCallback((camp: Camp) => {
    setCamps(prev => [camp, ...prev]);
    console.log('Camp added:', camp.name);
  }, []);

  const issueItem = useCallback((record: IssueRecord) => {
    setIssueRecords(prev => [record, ...prev]);
    setInventory(prev =>
      prev.map(item =>
        item.id === record.itemId
          ? { ...item, stockAvailable: Math.max(0, item.stockAvailable - 1) }
          : item
      )
    );
    console.log('Item issued:', record.itemName, 'to', record.cadetName);
  }, []);

  const addLeaveRequest = useCallback((leave: LeaveRequest) => {
    setLeaves(prev => [leave, ...prev]);
    console.log('Leave request added for:', leave.cadetName);
  }, []);

  const updateLeaveStatus = useCallback(
    (leaveId: string, status: 'approved' | 'rejected') => {
      setLeaves(prev => prev.map(l => (l.id === leaveId ? { ...l, status } : l)));
      console.log('Leave status updated:', leaveId, status);
    },
    []
  );

  const todayPresent = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todayRecord = attendance.find(r => r.date === today);
    if (!todayRecord) return 0;
    return todayRecord.entries.filter(e => e.present).length;
  }, [attendance]);

  const lowStockCount = useMemo(
    () => inventory.filter(i => i.stockAvailable <= i.lowStockThreshold).length,
    [inventory]
  );

  const upcomingCamps = useMemo(
    () => camps.filter(c => c.status === 'upcoming').length,
    [camps]
  );

  const activeCadets = useMemo(
    () => cadets.filter(c => c.status === 'active').length,
    [cadets]
  );

  return {
    role,
    setRole,
    cadets,
    addCadet,
    updateCadet,
    attendance,
    saveAttendance,
    getAttendanceForDate,
    getCadetAttendanceSummary,
    camps,
    addCamp,
    inventory,
    issueRecords,
    issueItem,
    leaves,
    addLeaveRequest,
    updateLeaveStatus,
    performance,
    todayPresent,
    lowStockCount,
    upcomingCamps,
    activeCadets,
  };
});
