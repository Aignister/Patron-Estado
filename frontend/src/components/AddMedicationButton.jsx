import { useState } from "react";
import { Plus, X, Pill } from "lucide-react";

export default function AddMedicationButton({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [dose, setDose] = useState("");
  const [unit, setUnit] = useState("mg");
  const [type, setType] = useState("Tableta");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!name.trim()) { setError("El nombre es requerido."); return; }
    if (!dose || isNaN(dose) || Number(dose) <= 0) { setError("Ingresa una dosis válida."); return; }
    onAdd({ name: name.trim(), dose: Number(dose), unit, type });
    setName(""); setDose(""); setUnit("mg"); setType("Tableta"); setError("");
    setOpen(false);
  };

  const inputStyle = {
    width: "100%", boxSizing: "border-box",
    border: "1px solid #e2e8f0", borderRadius: 8,
    padding: "9px 12px", fontSize: 13, color: "#1e293b",
    outline: "none", background: "#f8fafc",
  };

  const labelStyle = { fontSize: 11, fontWeight: 600, color: "#64748b", letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 5 };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          background: "#fff", border: "1.5px dashed #cbd5e1", borderRadius: 14,
          padding: "18px 0", cursor: "pointer", color: "#94a3b8",
          fontSize: 13, fontWeight: 600, transition: "all 0.15s",
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = "#0d9488"; e.currentTarget.style.color = "#0d9488"; e.currentTarget.style.background = "#f0fdfa"; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = "#cbd5e1"; e.currentTarget.style.color = "#94a3b8"; e.currentTarget.style.background = "#fff"; }}
      >
        <div style={{ width: 26, height: 26, borderRadius: "50%", background: "currentColor", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.15, position: "absolute" }} />
        <Plus size={18} strokeWidth={2.2} />
        Agregar medicamento
      </button>
    );
  }

  return (
    <div style={{
      background: "#fff", borderRadius: 14, border: "1.5px solid #0d9488",
      overflow: "hidden", boxShadow: "0 4px 20px rgba(13,148,136,0.1)",
    }}>
      <div style={{ background: "#0d9488", padding: "10px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Pill size={15} color="#fff" strokeWidth={2} />
          <span style={{ fontSize: 12, fontWeight: 600, color: "#fff", letterSpacing: "0.04em", textTransform: "uppercase" }}>
            Nuevo Medicamento
          </span>
        </div>
        <button onClick={() => { setOpen(false); setError(""); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", opacity: 0.8, display: "flex" }}>
          <X size={16} />
        </button>
      </div>

      <div style={{ padding: "18px", display: "flex", flexDirection: "column", gap: 14 }}>
        <div>
          <label style={labelStyle}>Nombre del medicamento</label>
          <input
            style={inputStyle}
            placeholder="Ej: Ibuprofeno"
            value={name}
            onChange={e => { setName(e.target.value); setError(""); }}
            onFocus={e => e.currentTarget.style.borderColor = "#0d9488"}
            onBlur={e => e.currentTarget.style.borderColor = "#e2e8f0"}
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 100px 120px", gap: 10 }}>
          <div>
            <label style={labelStyle}>Dosis</label>
            <input
              style={inputStyle}
              type="number"
              min="0"
              placeholder="Ej: 500"
              value={dose}
              onChange={e => { setDose(e.target.value); setError(""); }}
              onFocus={e => e.currentTarget.style.borderColor = "#0d9488"}
              onBlur={e => e.currentTarget.style.borderColor = "#e2e8f0"}
            />
          </div>
          <div>
            <label style={labelStyle}>Unidad</label>
            <select
              style={{ ...inputStyle, cursor: "pointer" }}
              value={unit}
              onChange={e => setUnit(e.target.value)}
            >
              <option>mg</option>
              <option>ml</option>
              <option>mcg</option>
              <option>g</option>
              <option>UI</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Presentación</label>
            <select
              style={{ ...inputStyle, cursor: "pointer" }}
              value={type}
              onChange={e => setType(e.target.value)}
            >
              <option>Tableta</option>
              <option>Capsula</option>
              <option>Jarabe</option>
              <option>Inyectable</option>
              <option>Gotas</option>
              <option>Parche</option>
            </select>
          </div>
        </div>

        {error && <p style={{ margin: 0, fontSize: 12, color: "#ef4444", fontWeight: 500 }}>{error}</p>}

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button
            onClick={() => { setOpen(false); setError(""); }}
            style={{ background: "#f1f5f9", color: "#64748b", border: "1px solid #e2e8f0", borderRadius: 8, padding: "8px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            style={{ background: "#0d9488", color: "#fff", border: "none", borderRadius: 8, padding: "8px 20px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.88"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
}