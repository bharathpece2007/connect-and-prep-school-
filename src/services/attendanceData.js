/**
 * Attendance Data Service
 * ========================
 * SUPABASE-READY: All attendance data flows through this file.
 * When you integrate Supabase, replace the mock implementations below
 * with real Supabase queries. The component (Attendance.jsx) never
 * needs to change — it just calls these functions.
 *
 * Example Supabase swap:
 *   import { supabase } from './supabaseClient';
 *   export const getHolidays = async (year) => {
 *     const { data } = await supabase.from('holidays').select('*').eq('year', year);
 *     return data;
 *   };
 */

// ─── HOLIDAYS ──────────────────────────────────────────────
// True Indian school holidays for 2026 (national + common school holidays).
// Each entry: { date: 'YYYY-MM-DD', name: string, type: 'national' | 'school' | 'weekly' }
const HOLIDAYS_2026 = [
  // January
  { date: '2026-01-01', name: 'New Year\'s Day', type: 'national' },
  { date: '2026-01-26', name: 'Republic Day', type: 'national' },

  // March
  { date: '2026-03-10', name: 'Maha Shivaratri', type: 'national' },
  { date: '2026-03-17', name: 'Holi', type: 'national' },
  { date: '2026-03-31', name: 'Id-ul-Fitr (Eid)', type: 'national' },

  // April
  { date: '2026-04-02', name: 'Ram Navami', type: 'national' },
  { date: '2026-04-06', name: 'Mahavir Jayanti', type: 'national' },
  { date: '2026-04-14', name: 'Dr. Ambedkar Jayanti', type: 'national' },

  // May
  { date: '2026-05-01', name: 'May Day', type: 'national' },
  { date: '2026-05-07', name: 'Buddha Purnima', type: 'national' },
  { date: '2026-05-25', name: 'Summer Break Begins', type: 'school' },

  // June
  { date: '2026-06-07', name: 'Eid ul-Adha (Bakrid)', type: 'national' },
  { date: '2026-06-15', name: 'School Reopens', type: 'school' },

  // July
  { date: '2026-07-06', name: 'Muharram', type: 'national' },
  { date: '2026-07-17', name: 'Guru Purnima', type: 'school' },

  // August
  { date: '2026-08-15', name: 'Independence Day', type: 'national' },
  { date: '2026-08-22', name: 'Janmashtami', type: 'national' },

  // September
  { date: '2026-09-04', name: 'Milad-un-Nabi', type: 'national' },
  { date: '2026-09-05', name: 'Teachers\' Day', type: 'school' },

  // October
  { date: '2026-10-02', name: 'Gandhi Jayanti', type: 'national' },
  { date: '2026-10-12', name: 'Dussehra (Vijayadashami)', type: 'national' },
  { date: '2026-10-20', name: 'Diwali', type: 'national' },
  { date: '2026-10-21', name: 'Diwali Holiday', type: 'school' },
  { date: '2026-10-22', name: 'Govardhan Puja', type: 'school' },
  { date: '2026-10-23', name: 'Bhai Dooj', type: 'school' },

  // November
  { date: '2026-11-01', name: 'Kannada Rajyotsava', type: 'school' },
  { date: '2026-11-04', name: 'Guru Nanak Jayanti', type: 'national' },
  { date: '2026-11-14', name: 'Children\'s Day', type: 'school' },

  // December
  { date: '2026-12-25', name: 'Christmas', type: 'national' },
  { date: '2026-12-31', name: 'New Year\'s Eve (Half Day)', type: 'school' },
];

/**
 * Get all holidays for a given year.
 * SUPABASE: Replace with `supabase.from('holidays').select('*').eq('year', year)`
 */
export const getHolidays = async (year = 2026) => {
  // Simulate network delay (remove when using Supabase)
  // return await supabase.from('holidays').select('*').eq('year', year);
  return HOLIDAYS_2026.filter(h => h.date.startsWith(String(year)));
};

/**
 * Get holidays for a specific month (0-indexed month).
 * SUPABASE: You can filter server-side with date ranges.
 */
export const getHolidaysForMonth = async (year, month) => {
  const all = await getHolidays(year);
  const monthStr = String(month + 1).padStart(2, '0');
  return all.filter(h => h.date.startsWith(`${year}-${monthStr}`));
};

/**
 * Get upcoming holidays from today onwards.
 * SUPABASE: `.gte('date', new Date().toISOString().slice(0, 10)).order('date').limit(count)`
 */
export const getUpcomingHolidays = async (count = 6) => {
  const today = new Date();
  const todayStr = today.toISOString().slice(0, 10);
  const all = await getHolidays(today.getFullYear());
  
  // Also check next year if near end of year
  let nextYear = [];
  if (today.getMonth() >= 10) {
    nextYear = await getHolidays(today.getFullYear() + 1);
  }

  const combined = [...all, ...nextYear];
  return combined
    .filter(h => h.date >= todayStr)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, count);
};


// ─── ATTENDANCE RECORDS ────────────────────────────────────
/**
 * Generate mock attendance for a given month.
 * SUPABASE: Replace with real query:
 *   `supabase.from('attendance').select('*').eq('student_id', id).gte('date', startDate).lte('date', endDate)`
 *
 * Returns: { [day]: 'present' | 'absent' | 'holiday' }
 */
export const getAttendanceForMonth = async (year, month, holidays = []) => {
  const today = new Date();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const record = {};

  const holidayDatesSet = new Set(holidays.map(h => h.date));

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayOfWeek = date.getDay();
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    if (dayOfWeek === 0 || holidayDatesSet.has(dateStr)) {
      record[day] = 'holiday';
    } else {
      const isPast = date <= today;
      if (isPast) {
        // Mock: ~88% attendance. Replace with real data from Supabase.
        record[day] = Math.random() > 0.12 ? 'present' : 'absent';
      }
      // Future days stay undefined (no status)
    }
  }

  return record;
};

/**
 * Compute attendance stats from a record object.
 * This is pure computation — works the same with mock or real data.
 */
export const computeAttendanceStats = (record) => {
  const entries = Object.values(record);
  const totalWorking = entries.filter(v => v === 'present' || v === 'absent').length;
  const present = entries.filter(v => v === 'present').length;
  const absent = totalWorking - present;
  const percentage = totalWorking > 0 ? ((present / totalWorking) * 100).toFixed(1) : '0.0';
  return { totalWorking, present, absent, percentage };
};

/**
 * Get overall (yearly) attendance stats.
 * SUPABASE: Aggregate query across all months.
 */
export const getOverallAttendance = async (year) => {
  const today = new Date();
  let totalPresent = 0;
  let totalWorking = 0;

  const maxMonth = year < today.getFullYear() ? 11 : today.getMonth();

  for (let m = 0; m <= maxMonth; m++) {
    const holidays = await getHolidaysForMonth(year, m);
    const record = await getAttendanceForMonth(year, m, holidays);
    const stats = computeAttendanceStats(record);
    totalPresent += stats.present;
    totalWorking += stats.totalWorking;
  }

  const percentage = totalWorking > 0 ? ((totalPresent / totalWorking) * 100).toFixed(1) : '0.0';
  return { totalPresent, totalWorking, percentage };
};
