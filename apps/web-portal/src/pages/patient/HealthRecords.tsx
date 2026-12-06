import { Card, Navbar, getVitalStatus, patientFullName } from "@generick/shared";
import StatusBadge from "../../components/StatusBadge";
import { useMyRecords } from "../../hooks/useMyRecords";
import { dash, formatDateTime } from "../../lib/format";

export default function HealthRecords() {
  const state = useMyRecords();

  return (
    <>
      <Navbar
        eyebrow="Records"
        title="Health Records"
        subtitle="Every screening you have completed at the kiosk."
        actions={
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[38px] cursor-pointer rounded-[10px] border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary-deep print:hidden"
          >
            Print
          </button>
        }
      />

      {state.status === "ready" && (
        <p className="mb-4 hidden text-sm font-semibold text-ink print:block">{patientFullName(state.patient)}</p>
      )}

      <Card>
        {state.status === "loading" && <p className="px-3 py-6 text-sm text-muted">Loading your records...</p>}
        {state.status === "error" && (
          <p role="alert" className="px-3 py-6 text-sm text-bad">
            {state.message}
          </p>
        )}
        {state.status === "no-patient" && (
          <p className="px-3 py-6 text-sm text-muted">No patient record is linked to your account yet.</p>
        )}
        {state.status === "ready" && state.visits.length === 0 && (
          <p className="px-3 py-6 text-sm text-muted">No screenings recorded yet.</p>
        )}
        {state.status === "ready" && state.visits.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
                  <th className="px-3 py-2 font-semibold">Recorded</th>
                  <th className="px-3 py-2 font-semibold">BP</th>
                  <th className="px-3 py-2 font-semibold">HR</th>
                  <th className="px-3 py-2 font-semibold">SpO&#8322;</th>
                  <th className="px-3 py-2 font-semibold">Temp</th>
                  <th className="px-3 py-2 font-semibold">Height</th>
                  <th className="px-3 py-2 font-semibold">Weight</th>
                  <th className="px-3 py-2 font-semibold">BMI</th>
                  <th className="px-3 py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {state.visits.map((r) => (
                  <tr key={r.record_id}>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-xs text-muted">{formatDateTime(r.measured_at)}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-ink">
                      {dash(r.systolic)}/{dash(r.diastolic)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-ink">{dash(r.heart_rate)}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-ink">{r.spo2 != null ? `${r.spo2}%` : "-"}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-ink">
                      {r.temperature != null ? `${r.temperature.toFixed(1)}\u00B0C` : "-"}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-ink">{r.height != null ? `${r.height} cm` : "-"}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-ink">{r.weight != null ? `${r.weight} kg` : "-"}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-ink">{dash(r.bmi)}</td>
                    <td className="whitespace-nowrap px-3 py-3">
                      <StatusBadge status={getVitalStatus(r)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <p className="mt-4 text-xs leading-5 text-muted">
        This information is for awareness only and is not a medical diagnosis. Please consult qualified healthcare
        personnel about any concern.
      </p>
    </>
  );
}
