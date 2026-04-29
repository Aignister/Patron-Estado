export default function Header() {
  return (
    <header style={{ background: "#fff", borderBottom: "1.5px solid #e2e8f0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Sistema de Medicamentos
          </span>
        </div>
      </div>
    </header>
  );
}