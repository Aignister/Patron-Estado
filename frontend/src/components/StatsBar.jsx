import { Clock, CheckCircle2, TrendingUp, AlertTriangle } from "lucide-react";

export default function StatsBar({ stats }) {
  const items = [
    { label: "Pendientes", val: stats.pending, color: "#f59e0b", bg: "#fffbeb", Icon: Clock },
    { label: "Administrados", val: stats.active, color: "#0d9488", bg: "#f0fdfa", Icon: CheckCircle2 },
    { label: "Verificados", val: stats.verified, color: "#3b82f6", bg: "#eff6ff", Icon: TrendingUp },
    { label: "Alertas", val: stats.adverse, color: "#ef4444", bg: "#fef2f2", Icon: AlertTriangle },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
      {items.map(({ label, val, color, bg, Icon }) => (
        <div key={label} style={{ background: bg, border: `1px solid ${color}22`, borderRadius: 12, padding: "16px 20px", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon size={18} color={color} strokeWidth={1.8} />
          </div>
          <div>
            <p style={{ fontSize: 26, fontWeight: 700, color, lineHeight: 1, margin: 0 }}>{val}</p>
            <p style={{ fontSize: 12, color: "#64748b", margin: 0, marginTop: 2 }}>{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}