// productionService.js
import { pool } from '../db.js';

export async function getShiftComparison(shift) {
  const res = await pool.query(`
    SELECT *
    FROM production_daily
    WHERE shift = $1
    ORDER BY production_date DESC
    LIMIT 2
  `, [shift]);

  if (res.rows.length < 2) return null;

  const [today, yesterday] = res.rows;

  return {
    shift,
    planned_today: today.planned_qty,
    actual_today: today.actual_qty,
    actual_yesterday: yesterday.actual_qty,
    downtime_today: today.machine_downtime_minutes,
    downtime_yesterday: yesterday.machine_downtime_minutes,
    absent_today: today.absent_workers,
    absent_yesterday: yesterday.absent_workers
  };
}
