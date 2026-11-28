import { GraduationCap } from "lucide-react";

export default function Brand({ light = false, compact = false }) {
  return (
    <div className={`brand ${light ? "brand-light" : ""}`}>
      <span className="brand-mark">
        <GraduationCap size={compact ? 20 : 26} />
      </span>
      <span>
        <strong>SMA NEGERI 1 GERUNG</strong>
        {!compact && <small>Sistem Informasi Akademik</small>}
      </span>
    </div>
  );
}
