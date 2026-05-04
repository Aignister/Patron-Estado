import { Activity } from "lucide-react";

function dotColor(msg) {
  if (msg.includes("Pendiente")) return "#f59e0b";
  if (msg.includes("Administrado")) return "#0d9488";
  if (msg.includes("Verificado")) return "#3b82f6";
  if (msg.includes("adversa") || msg.includes("Suspendido")) return "#ef4444";
  if (msg.includes("Omitido")) return "#8b5cf6";
  if (msg.includes("Completado")) return "#6366f1";
  return "#94a3b8";
}

export default function ActivityLog({ logs }) {
  return (
    <div style={{
      background: "#fff",
      border: "1px solid #e2e8f0",
      borderRadius: 14,
      overflow: "hidden",
      boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
      display: "flex",
      flexDirection: "column",
      height: "100%",
    }}>
      <div style={{ padding: "14px 18px", borderBottom: "1px solid #f1f5f9", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: "#f0fdfa", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Activity size={14} color="#0d9488" strokeWidth={2} />
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: "#1e293b" }}>Registro de Transiciones</span>
        <span style={{ marginLeft: "auto", fontSize: 11, color: "#94a3b8", background: "#f1f5f9", borderRadius: 20, padding: "2px 8px" }}>
          {logs.length} eventos
        </span>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
        {logs.length === 0 ? (
          <div style={{ padding: "40px 20px", textAlign: "center", color: "#94a3b8", fontSize: 13 }}>
            <Activity size={28} color="#e2e8f0" style={{ display: "block", margin: "0 auto 10px" }} strokeWidth={1.5} />
            Interactúa con un medicamento para ver el registro.
          </div>
        ) : (
          logs.map((log, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "9px 18px", borderBottom: i < logs.length - 1 ? "1px solid #f8fafc" : "none" }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: dotColor(log.msg), flexShrink: 0, marginTop: 5 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 12, color: "#334155", lineHeight: 1.5 }}>{log.msg}</p>
                <span style={{ fontSize: 10, color: "#94a3b8", fontFamily: "monospace" }}>{log.time}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}