import { Card, Navbar, calculateAge, patientFullName } from "@generick/shared";
import { useMyRecords } from "../../hooks/useMyRecords";

export default function Profile() {
  const state = useMyRecords();

  return (
    <>
      <Navbar eyebrow="Account" title="Profile" subtitle="Your personal details on file with the clinic." />

      {state.status === "loading" && <p className="text-sm text-muted">Loading your profile...</p>}
      {state.status === "error" && (
        <p role="alert" className="text-sm text-bad">
          {state.message}
        </p>
      )}
      {state.status === "no-patient" && (
        <Card>
          <p className="text-sm text-muted">No patient record is linked to your account yet. Please visit the clinic front desk.</p>
        </Card>
      )}
      {state.status === "ready" && (
        <Card title="Personal Information">
          <dl className="grid grid-cols-2 gap-y-5 text-sm">
            {(
              [
                ["Full name", patientFullName(state.patient)],
                ["Email", state.patient.email],
                ["Age", state.patient.birthdate ? String(calculateAge(state.patient.birthdate)) : "-"],
                ["Sex", state.patient.sex ?? "-"],
                ["Patient type", String(state.patient.patient_type)],
                ["ID number", state.patient.identification_number ?? "-"],
                ["Course", state.patient.course ?? "-"],
                ["Department", state.patient.department ?? "-"],
                ["Contact number", state.patient.contact_number ?? "-"],
              ] as Array<[string, string]>
            ).map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right capitalize text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 border-t border-line pt-4 text-xs text-muted">
            To update these details, please visit the clinic front desk.
          </p>
        </Card>
      )}
    </>
  );
}
