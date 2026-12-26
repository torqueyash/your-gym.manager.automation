export interface Member {
  id: string;
  name: string;
  mobile: string;
  plan: string;
  joinDate: string;
  expiry: string;
  feeStatus: 'paid' | 'pending' | 'overdue';
  active: boolean;
  visitsThisMonth: number;
}

export const members: Member[] = [
  { id: 'GYM-1024', name: 'Alex Mercer', mobile: '+91 98450 11223', plan: 'With Cardio · 1 Month', joinDate: '12 Jan 2025', expiry: '31 Dec 2026', feeStatus: 'paid', active: true, visitsThisMonth: 18 },
  { id: 'GYM-1025', name: 'Priya Sharma', mobile: '+91 98111 45678', plan: 'With Cardio · 1 Month', joinDate: '03 Feb 2025', expiry: '28 Jan 2027', feeStatus: 'paid', active: true, visitsThisMonth: 22 },
  { id: 'GYM-1026', name: 'Rahul Verma', mobile: '+91 99001 23456', plan: 'Without Cardio · 3 Months', joinDate: '18 Mar 2025', expiry: '18 Mar 2027', feeStatus: 'pending', active: true, visitsThisMonth: 11 },
  { id: 'GYM-1027', name: 'Sana Iqbal', mobile: '+91 97654 98765', plan: 'With Cardio · 1 Year', joinDate: '27 Apr 2025', expiry: '27 Apr 2027', feeStatus: 'paid', active: true, visitsThisMonth: 25 },
  { id: 'GYM-1028', name: 'Vikram Singh', mobile: '+91 98222 33445', plan: 'Without Cardio · 1 Month', joinDate: '09 May 2025', expiry: '09 Dec 2026', feeStatus: 'overdue', active: false, visitsThisMonth: 2 },
  { id: 'GYM-1029', name: 'Meera Nair', mobile: '+91 97400 55667', plan: 'With Cardio · 1 Month', joinDate: '15 Jun 2025', expiry: '15 Jan 2027', feeStatus: 'paid', active: true, visitsThisMonth: 19 },
  { id: 'GYM-1030', name: 'Arjun Patel', mobile: '+91 96321 77889', plan: 'Without Cardio · 1 Month', joinDate: '02 Jul 2025', expiry: '02 Jan 2027', feeStatus: 'pending', active: true, visitsThisMonth: 14 },
  { id: 'GYM-1031', name: 'Divya Rao', mobile: '+91 95507 88990', plan: 'With Cardio · 3 Months', joinDate: '21 Aug 2025', expiry: '21 Feb 2027', feeStatus: 'paid', active: true, visitsThisMonth: 20 },
  { id: 'GYM-1032', name: 'Karan Malhotra', mobile: '+91 94455 66778', plan: 'Without Cardio · 1 Month', joinDate: '30 Sep 2025', expiry: '30 Dec 2026', feeStatus: 'overdue', active: false, visitsThisMonth: 4 },
  { id: 'GYM-1033', name: 'Ananya Das', mobile: '+91 93330 12309', plan: 'With Cardio · 1 Year', joinDate: '14 Oct 2025', expiry: '14 Oct 2027', feeStatus: 'paid', active: true, visitsThisMonth: 23 },
  { id: 'GYM-1034', name: 'Rohit Kulkarni', mobile: '+91 92224 45671', plan: 'Without Cardio · 3 Months', joinDate: '05 Nov 2025', expiry: '05 Mar 2027', feeStatus: 'pending', active: true, visitsThisMonth: 9 },
  { id: 'GYM-1035', name: 'Nisha Fernandes', mobile: '+91 91117 33458', plan: 'With Cardio · 1 Month', joinDate: '22 Nov 2025', expiry: '22 Jan 2027', feeStatus: 'paid', active: true, visitsThisMonth: 17 },
];

export interface PaymentRecord {
  month: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'overdue';
}

export const paymentHistory: PaymentRecord[] = [
  { month: 'December 2026', amount: 1500, date: '01 Dec 2026', status: 'paid' },
  { month: 'November 2026', amount: 1500, date: '01 Nov 2026', status: 'paid' },
  { month: 'October 2026', amount: 1500, date: '02 Oct 2026', status: 'paid' },
  { month: 'September 2026', amount: 1500, date: '—', status: 'pending' },
  { month: 'August 2026', amount: 1500, date: '01 Aug 2026', status: 'paid' },
  { month: 'July 2026', amount: 1500, date: '31 Jul 2026', status: 'paid' },
];

export interface AttendanceEntry {
  date: string;
  checkIn: string;
  session: string;
  status: 'present' | 'absent';
}

export const attendanceHistory: AttendanceEntry[] = [
  { date: '10 Dec 2026', checkIn: '6:30 AM', session: 'Morning Session', status: 'present' },
  { date: '09 Dec 2026', checkIn: '7:00 AM', session: 'Evening Session', status: 'present' },
  { date: '08 Dec 2026', checkIn: '6:45 AM', session: 'Morning Session', status: 'present' },
  { date: '07 Dec 2026', checkIn: '6:30 AM', session: 'Morning Session', status: 'present' },
  { date: '06 Dec 2026', checkIn: '7:15 AM', session: 'Evening Session', status: 'present' },
  { date: '05 Dec 2026', checkIn: '—', session: 'Rest Day', status: 'absent' },
  { date: '04 Dec 2026', checkIn: '6:30 AM', session: 'Morning Session', status: 'present' },
];

// Days of December 2026 the member checked in (1-indexed day numbers).
export const presentDays: number[] = [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 26];

export const revenueByMonth = [
  { month: 'Jul', revenue: 198000 },
  { month: 'Aug', revenue: 205000 },
  { month: 'Sep', revenue: 192000 },
  { month: 'Oct', revenue: 228000 },
  { month: 'Nov', revenue: 236000 },
  { month: 'Dec', revenue: 245000 },
];

export const attendanceTrend = [
  { day: 'Mon', checkins: 74 },
  { day: 'Tue', checkins: 81 },
  { day: 'Wed', checkins: 68 },
  { day: 'Thu', checkins: 90 },
  { day: 'Fri', checkins: 85 },
  { day: 'Sat', checkins: 62 },
  { day: 'Sun', checkins: 41 },
];

export const membershipGrowth = [
  { month: 'Jul', members: 198 },
  { month: 'Aug', members: 212 },
  { month: 'Sep', members: 221 },
  { month: 'Oct', members: 234 },
  { month: 'Nov', members: 244 },
  { month: 'Dec', members: 250 },
];

export const memberSplit = [
  { name: 'Active', value: 218 },
  { name: 'Inactive', value: 32 },
];

export const todayCheckins = [
  { name: 'Priya Sharma', id: 'GYM-1025', time: '6:02 AM', session: 'Morning' },
  { name: 'Alex Mercer', id: 'GYM-1024', time: '6:30 AM', session: 'Morning' },
  { name: 'Sana Iqbal', id: 'GYM-1027', time: '7:05 AM', session: 'Morning' },
  { name: 'Meera Nair', id: 'GYM-1029', time: '7:22 AM', session: 'Morning' },
  { name: 'Arjun Patel', id: 'GYM-1030', time: '5:41 PM', session: 'Evening' },
  { name: 'Divya Rao', id: 'GYM-1031', time: '6:10 PM', session: 'Evening' },
  { name: 'Ananya Das', id: 'GYM-1033', time: '6:48 PM', session: 'Evening' },
  { name: 'Nisha Fernandes', id: 'GYM-1035', time: '7:15 PM', session: 'Evening' },
];

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
