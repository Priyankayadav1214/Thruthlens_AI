import { CheckCircle2, XCircle, HelpCircle } from "lucide-react";

export const STATUS_INFO = {
  SUPPORTED: {
    label: "SUPPORTED BY EVIDENCE",
    meaning: "Available reliable evidence supports the claim.",
    cls: "status-green",
    Icon: CheckCircle2,
  },
  CONTRADICTED: {
    label: "CONTRADICTED BY EVIDENCE",
    meaning: "Available reliable evidence contradicts the claim.",
    cls: "status-red",
    Icon: XCircle,
  },
  UNVERIFIED: {
    label: "UNVERIFIED / INSUFFICIENT EVIDENCE",
    meaning: "There is not enough reliable evidence to reach a conclusion.",
    cls: "status-amber",
    Icon: HelpCircle,
  },
};

export function getStatus(status) {
  return STATUS_INFO[status] || STATUS_INFO.UNVERIFIED;
}

export default function StatusBadge({ status, small = false }) {
  const s = getStatus(status);
  return (
    <span className={`badge ${s.cls} ${small ? "badge-sm" : ""}`}>
      <s.Icon size={small ? 14 : 18} /> {s.label}
    </span>
  );
}
