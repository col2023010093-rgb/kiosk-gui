import type { HealthRecord } from "@generick/shared";

// The kiosk can save one visit as several rows a few minutes apart (e.g. heart rate and SpO2 first,
// height and weight later). Rows closer together than this are treated as one visit.
const VISIT_GAP_MS = 20 * 60 * 1000;

const FIELDS = ["systolic", "diastolic", "heart_rate", "temperature", "spo2", "height", "weight", "bmi"] as const;

/** Takes records newest first; returns one merged record per visit, newest first. */
export function groupVisits(records: HealthRecord[]): HealthRecord[] {
  const visits: HealthRecord[] = [];
  let previousTime = 0;
  for (const record of records) {
    const time = Date.parse(record.measured_at);
    const current = visits[visits.length - 1];
    if (current && previousTime - time <= VISIT_GAP_MS) {
      for (const field of FIELDS) {
        if (current[field] == null && record[field] != null) {
          Object.assign(current, { [field]: record[field] });
        }
      }
    } else {
      visits.push({ ...record });
    }
    previousTime = time;
  }
  return visits;
}
