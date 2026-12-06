import { useEffect, useState } from "react";
import { getPatientByProfileId, listHealthRecordsForPatient, useAuth } from "@generick/shared";
import type { HealthRecord, Patient } from "@generick/shared";
import { groupVisits } from "../lib/visits";

export type MyRecordsState =
  | { status: "loading" }
  | { status: "no-patient" }
  | { status: "error"; message: string }
  | { status: "ready"; patient: Patient; records: HealthRecord[]; visits: HealthRecord[] };

/** Loads the signed-in patient's own profile and screening records (newest first). */
export function useMyRecords(): MyRecordsState {
  const { user } = useAuth();
  const userId = user?.id;
  const [state, setState] = useState<MyRecordsState>({ status: "loading" });

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    void (async () => {
      try {
        const patient = await getPatientByProfileId(userId);
        if (!patient) {
          if (!cancelled) setState({ status: "no-patient" });
          return;
        }
        const rows = await listHealthRecordsForPatient(patient.patient_id, 100);
        const records = [...rows].sort((a, b) => Date.parse(b.measured_at) - Date.parse(a.measured_at));
        if (!cancelled) setState({ status: "ready", patient, records, visits: groupVisits(records) });
      } catch (err) {
        if (!cancelled) {
          setState({ status: "error", message: err instanceof Error ? err.message : "Could not load your records." });
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  return state;
}
