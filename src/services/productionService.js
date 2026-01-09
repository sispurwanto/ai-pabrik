export async function getProductionSummary (shift, dateRange) {
  return {
    shift,
    downtime_today: 120,
    downtime_yesterday: 30,
    most_problematic_machine: 'M-03'
  };
}
