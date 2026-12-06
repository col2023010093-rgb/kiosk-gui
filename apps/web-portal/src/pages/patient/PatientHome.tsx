import { Card, Navbar, getVitalStatus } from "@generick/shared";
import StatusBadge from "../../components/StatusBadge";
import { useMyRecords } from "../../hooks/useMyRecords";
import { dash, formatDateTime } from "../../lib/format";

export default function PatientHome() {
  const state = useMyRecords();

  if (state.status === "loading") {
    return <p className="text-sm text-muted">Loading your results...</p>;
  }
  if (state.status === "error") {
    return (
      <p role="alert" className="text-sm text-bad">
        {state.message}
      </p>
    );
  }
  if (state.status === "no-patient") {
    return (
      <>
        <Navbar eyebrow="Patient Portal" title="Welcome" />
        <Card>
          <p className="text-sm text-muted">
            No patient record is linked to your account yet. Please visit the clinic front desk.
          </p>
        </Card>
      </>
    );
  }

  const { patient, visits } = state;
  const latest = visits[0];

  const tiles = latest
    ? [
        { label: "Blood pressure", value: `${dash(latest.systolic)}/${dash(latest.diastolic)}`, unit: "mmHg" },
        { label: "Heart rate", value: dash(latest.heart_rate), unit: "bpm" },
        { label: "Oxygen saturation", value: dash(latest.spo2), unit: "%" },
        { label: "Temperature", value: latest.temperature != null ? latest.temperature.toFixed(1) : "-", unit: "\u00B0C" },
        { label: "BMI", value: dash(latest.bmi), unit: "" },
      ]
    : [];

  return (
    <>
      <Navbar
        eyebrow="Patient Portal"
        title={`Welcome, ${patient.first_name}`}
        subtitle={`${visits.length} screening${visits.length === 1 ? "" : "s"} on record`}
      />

      <Card title="Latest screening">
        {!latest && <p className="text-sm text-muted">No screenings recorded yet. Visit the kiosk to take your first one.</p>}
        {latest && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs text-muted">{formatDateTime(latest.measured_at)}</p>
              <StatusBadge status={getVitalStatus(latest)} />
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {tiles.map((tile) => (
                <div key={tile.label} className="rounded-xl border border-line bg-bg px-4 py-3">
                  <dt className="text-xs text-muted">{tile.label}</dt>
                  <dd className="mt-1 text-xl font-bold text-ink">
                    {tile.value}
                    {tile.unit && !tile.value.startsWith("-") && <span className="ml-1 text-xs font-medium text-muted">{tile.unit}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </>
        )}
        <p className="mt-6 border-t border-line pt-4 text-xs leading-5 text-muted">
          New kiosk results appear here after the kiosk syncs, which can take a little while. This information is for
          awareness only and is not a medical diagnosis. Please consult qualified healthcare personnel about any concern.
        </p>
      </Card>
    </>
  );
}
