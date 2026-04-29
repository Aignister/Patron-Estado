import { useState, useCallback } from "react";
import Header from "../components/Header";
import StatsBar from "../components/StatsBar";
import MedicationCard from "../components/MedicationCard";
import ActivityLog from "../components/ActivityLog";
import { MedicationContext } from "../context/MedicationContext";
import { PendingState, ActiveState, VerifiedState, AdverseState } from "../states/concreteStates";

export default function MedicationSystem() {
  const [tick, setTick] = useState(0);
  const forceUpdate = useCallback(() => setTick((t) => t + 1), []);

  const [contexts] = useState(() => [
    new MedicationContext("Metformina 500mg",    new PendingState(),  null),
    new MedicationContext("Atorvastatina 20mg",  new ActiveState(),   null),
    new MedicationContext("Losartán 50mg",       new VerifiedState(), null),
    new MedicationContext("Omeprazol 20mg",      new AdverseState(),  null),
  ]);

  const allLogs = contexts
    .flatMap((c) => c.logs)
    .sort((a, b) => b.time.localeCompare(a.time))
    .slice(0, 20);

  const stats = {
    pending:  contexts.filter((c) => c._state instanceof PendingState).length,
    active:   contexts.filter((c) => c._state instanceof ActiveState).length,
    verified: contexts.filter((c) => c._state instanceof VerifiedState).length,
    adverse:  contexts.filter((c) => c._state instanceof AdverseState).length,
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>
      <Header />

      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 2rem" }}>
        <StatsBar stats={stats} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 24, alignItems: "start" }}>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h2 style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.07em", textTransform: "uppercase" }}>
              Medicamentos activos — {contexts.length}
            </h2>
            {contexts.map((ctx) => (
              <MedicationCard key={ctx.medication} ctx={ctx} onUpdate={forceUpdate} />
            ))}
          </div>

          <div style={{ position: "sticky", top: 24, maxHeight: "calc(100vh - 120px)", display: "flex", flexDirection: "column" }}>
            <h2 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.07em", textTransform: "uppercase" }}>
              Registro de actividad
            </h2>
          </div>
        </div>
      </main>
    </div>
  );
}