import { useState, useCallback, useReducer } from "react";
import Header from "../components/Header";
import StatsBar from "../components/StatsBar";
import MedicationCard from "../components/MedicationCard";
import ActivityLog from "../components/ActivityLog";
import AddMedicationButton from "../components/AddMedicationButton";
import { MedicationContext } from "../context/MedicationContext";
import {
  PendingState, ActiveState, VerifiedState, AdverseState,
} from "../states/concreteStates";

const MAX_MEDICATIONS = 3;

const globalLogs = { entries: [] };

function pushLog(msg) {
  const entry = { msg, time: new Date().toLocaleTimeString("es-MX") };
  globalLogs.entries = [entry, ...globalLogs.entries].slice(0, 30);
}

export default function MedicationSystem() {
  const [renderCount, forceUpdate] = useReducer((n) => n + 1, 0);

  const [contexts, setContexts] = useState(() => {
    const initial = [
      new MedicationContext("Metformina 500mg",   new PendingState(),  null),
      new MedicationContext("Atorvastatina 20mg", new ActiveState(),   null),
      new MedicationContext("Losartán 50mg",      new VerifiedState(), null),
    ];
    initial.forEach(ctx => { ctx.log = (msg) => pushLog(msg); });
    return initial;
  });

  const handleRemove = useCallback((medicationName) => {
    pushLog(`[${medicationName}] Tratamiento completado — removido del sistema.`);
    setContexts(prev => prev.filter(c => c.medication !== medicationName));
    forceUpdate();
  }, []);

  const handleAdd = useCallback(({ name, dose, unit, type }) => {
    const label = `${name} ${dose}${unit}`;
    if (contexts.find(c => c.medication === label)) return;
    const ctx = new MedicationContext(label, new PendingState(), null);
    ctx.log = (msg) => pushLog(msg);
    ctx._meta = { category: type, type };
    pushLog(`[${label}] Nuevo medicamento agregado al sistema.`);
    setContexts(prev => [...prev, ctx]);
    forceUpdate();
  }, [contexts]);

  const allLogs = [...globalLogs.entries];

  const stats = {
    pending: contexts.filter((c) => c._state instanceof PendingState).length,
    active: contexts.filter((c) => c._state instanceof ActiveState).length,
    verified: contexts.filter((c) => c._state instanceof VerifiedState).length,
    adverse: contexts.filter((c) => c._state instanceof AdverseState).length,
  };

  const canAdd = contexts.length < MAX_MEDICATIONS;

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>
      <Header />

      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 2rem" }}>
        <StatsBar stats={stats} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 24, alignItems: "start" }}>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }} data-render={renderCount}>
            <h2 style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.07em", textTransform: "uppercase" }}>
              Medicamentos activos — {contexts.length} / {MAX_MEDICATIONS}
            </h2>

            {contexts.length === 0 && (
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: "40px 24px", textAlign: "center", color: "#94a3b8", fontSize: 13 }}>
                No hay medicamentos activos. Agrega uno usando el botón inferior.
              </div>
            )}

            {contexts.map((ctx) => (
              <MedicationCard
                key={ctx.medication}
                ctx={ctx}
                onUpdate={forceUpdate}
                onRemove={handleRemove}
              />
            ))}

            {canAdd && (
              <AddMedicationButton onAdd={handleAdd} />
            )}

            {!canAdd && (
              <p style={{ textAlign: "center", fontSize: 12, color: "#cbd5e1", margin: "4px 0 0" }}>
                Límite de {MAX_MEDICATIONS} medicamentos alcanzado. Completa uno para agregar otro.
              </p>
            )}
          </div>

          <div style={{ position: "sticky", top: 24, maxHeight: "calc(100vh - 120px)", display: "flex", flexDirection: "column" }}>
            <h2 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.07em", textTransform: "uppercase" }}>
              Registro de actividad
            </h2>
            <ActivityLog logs={allLogs} />
          </div>
        </div>
      </main>
    </div>
  );
}