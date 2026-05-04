import { useState, useCallback } from "react";
import { Pill, Zap, ChevronRight, Calendar, Stethoscope, FlaskConical, Heart, Shield } from "lucide-react";
import { ICON_MAP, STATE_CLASS_MAP } from "../constants/StateMap";
import { CompletedState } from "../states/concreteStates";

const MED_META = {
  "Metformina 500mg": { category: "Antidiabético", Icon: FlaskConical, type: "Tableta" },
  "Atorvastatina 20mg": { category: "Hipolipemiante", Icon: Heart, type: "Cápsula" },
  "Losartán 50mg": { category: "Antihipertensivo", Icon: Shield, type: "Tableta" },
  "Omeprazol 20mg": { category: "Protector gástrico", Icon: Stethoscope, type: "Cápsula" },
};

export default function MedicationCard({ ctx, onUpdate, onRemove }) {
  const [localCtx, setLocalCtx] = useState(ctx);

  const handleUpdate = useCallback(() => {
    setLocalCtx({ ...ctx });
    onUpdate();
  }, [ctx, onUpdate]);

  ctx._onComplete = useCallback(() => {
    ctx.log(`[${ctx.medication}] Tratamiento completado y removido del sistema.`);
    onRemove(ctx.medication);
  }, [ctx, onRemove]);

  ctx._onStateChange = handleUpdate;

  const state = localCtx._state;
  const StatusIcon = ICON_MAP[state.icon] || Pill;
  const c = state.color;
  const meta = MED_META[ctx.medication] || { category: "Medicamento", Icon: Pill, type: "Tableta" };
  const MetaIcon = meta.Icon;

  const handleTransition = (StateCls) => {
    const instance = new StateCls();
    if (instance instanceof CompletedState) {
      ctx.log(`[${ctx.medication}] Transición manual — Completado.`);
      onRemove(ctx.medication);
      return;
    }
    ctx.transitionTo(StateCls);
    handleUpdate();
  };

  const handleAdvance = () => {
    const nextState = ctx._state.handle(ctx);
    if (nextState instanceof CompletedState) {
      onRemove(ctx.medication);
      return;
    }
    ctx._state = nextState;
    if (ctx._onStateChange) ctx._onStateChange(ctx);
  };

  return (
    <div style={{
      background: "#fff",
      borderRadius: 14,
      border: "1px solid #e2e8f0",
      overflow: "hidden",
      boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
    }}>
      <div style={{ background: c.accent, padding: "10px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <StatusIcon size={15} color="#fff" strokeWidth={2} />
          <span style={{ fontSize: 12, fontWeight: 600, color: "#fff", letterSpacing: "0.04em", textTransform: "uppercase" }}>
            {state.name}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.25)", borderRadius: 20, padding: "3px 10px" }}>
          <MetaIcon size={12} color="#fff" strokeWidth={2} />
          <span style={{ fontSize: 11, color: "#fff", fontWeight: 500 }}>{meta.category}</span>
        </div>
      </div>

      <div style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div>
            <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#1e293b" }}>{ctx.medication}</p>
            <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 500 }}>{meta.type} · {meta.category}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#94a3b8" }}>
            <Calendar size={12} />
            <span style={{ fontSize: 11 }}>{new Date().toLocaleDateString("es-MX")}</span>
          </div>
        </div>

        <p style={{ margin: 0, fontSize: 13, color: "#475569", lineHeight: 1.6, background: "#f8fafc", borderRadius: 8, padding: "10px 12px", borderLeft: `3px solid ${c.accent}` }}>
          {state.description}
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <button
            onClick={handleAdvance}
            style={{ display: "flex", alignItems: "center", gap: 6, background: c.accent, color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            <Zap size={13} />
            Avanzar
            <ChevronRight size={13} />
          </button>

          {state.nextStates.map((s) => (
            <button
              key={s}
              onClick={() => handleTransition(STATE_CLASS_MAP[s])}
              style={{
                background: s === "Completado" ? "#6366f1" : "#f1f5f9",
                color: s === "Completado" ? "#fff" : "#475569",
                border: s === "Completado" ? "none" : "1px solid #e2e8f0",
                borderRadius: 8, padding: "7px 12px",
                fontSize: 11, fontWeight: 600, cursor: "pointer",
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              {s === "Completado" ? "Completar tratamiento" : `Ir a ${s}`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}