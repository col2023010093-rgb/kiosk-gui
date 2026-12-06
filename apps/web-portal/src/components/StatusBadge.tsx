import type { VitalStatus } from "@generick/shared";

const STYLES: Record<VitalStatus, string> = {
  normal: "bg-good-tint text-good",
  monitor: "bg-warn-tint text-warn",
  attention: "bg-bad-tint text-bad",
};

const LABELS: Record<VitalStatus, string> = {
  normal: "Normal",
  monitor: "Monitor",
  attention: "Needs attention",
};

export default function StatusBadge({ status }: { status: VitalStatus }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${STYLES[status]}`}>
      {LABELS[status]}
    </span>
  );
}
