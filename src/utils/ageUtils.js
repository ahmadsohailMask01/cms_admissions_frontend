/**
 * Parse a date string into a local Date (year, monthIndex, day) without UTC day-shift.
 */
export function parseLocalDate(dateString) {
  if (!dateString) return null;

  if (dateString instanceof Date) {
    if (Number.isNaN(dateString.getTime())) return null;
    return new Date(
      dateString.getFullYear(),
      dateString.getMonth(),
      dateString.getDate()
    );
  }

  const raw = String(dateString).trim().split("T")[0].split(" ")[0];
  if (!raw) return null;

  // YYYY-MM-DD or YYYY/MM/DD
  let match = raw.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const d = new Date(year, month - 1, day);
    if (
      d.getFullYear() === year &&
      d.getMonth() === month - 1 &&
      d.getDate() === day
    ) {
      return d;
    }
    return null;
  }

  // DD-MM-YYYY or DD/MM/YYYY
  match = raw.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (match) {
    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);
    const d = new Date(year, month - 1, day);
    if (
      d.getFullYear() === year &&
      d.getMonth() === month - 1 &&
      d.getDate() === day
    ) {
      return d;
    }
    return null;
  }

  const fallback = new Date(dateString);
  if (Number.isNaN(fallback.getTime())) return null;
  return new Date(
    fallback.getFullYear(),
    fallback.getMonth(),
    fallback.getDate()
  );
}

/**
 * Calculate exact calendar age in { years, months, days } from a date-of-birth string.
 * Returns null if dobString is missing, invalid, or in the future relative to referenceDate.
 */
export function calculateExactAge(dobString, referenceDate = new Date()) {
  const dob = parseLocalDate(dobString);
  if (!dob) return null;

  const ref = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  if (dob > ref) return null;

  let years = ref.getFullYear() - dob.getFullYear();
  let months = ref.getMonth() - dob.getMonth();
  let days = ref.getDate() - dob.getDate();

  if (days < 0) {
    const prevMonthDays = new Date(ref.getFullYear(), ref.getMonth(), 0).getDate();
    days += prevMonthDays;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return { years, months, days };
}

/**
 * Format exact age as "X Years, Y Months, Z Days".
 */
export function formatExactAge(dobString, referenceDate = new Date()) {
  const exact = calculateExactAge(dobString, referenceDate);
  if (!exact) return "";

  const unit = (val, singular) => `${val} ${val === 1 ? singular : `${singular}s`}`;
  return `${unit(exact.years, "Year")}, ${unit(exact.months, "Month")}, ${unit(exact.days, "Day")}`;
}
