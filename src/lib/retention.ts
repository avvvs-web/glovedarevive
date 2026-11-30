/** Retention settings shared by the daily purge job and its tests. */

/** Audit rows are kept at least this long, whatever the setting (DPDP Rules expect logs kept for a year). */
export const MIN_AUDIT_MONTHS = 12;

/** Months to keep audit-log rows, or null to keep them (the business has not chosen a period). */
export function auditRetentionMonths(value = process.env.AUDIT_LOG_RETENTION_MONTHS) {
  const n = Number.parseInt(value ?? "", 10);
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.max(n, MIN_AUDIT_MONTHS);
}
