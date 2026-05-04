import { MedicationState } from "./MedicationState";

export class PendingState extends MedicationState {
  constructor() {
    super(
      "Pendiente",
      { accent: "#f59e0b" },
      "Clock",
      "El medicamento esta para ser administrado",
      ["Administrado", "Omitido"]
    );
  }
  handle(context) {
    context.log(`[${context.medication}] Pendiente — Listo para ser administrado`);
    return new ActiveState();
  }
}

export class ActiveState extends MedicationState {
  constructor() {
    super(
      "Administrado",
      { accent: "#0d9488" },
      "CheckCircle2",
      "Medicamento administrado correctamente",
      ["Verificado", "Reaccion Adversa"]
    );
  }
  handle(context) {
    context.log(`[${context.medication}] Administrado — Verificacion de efectividad`);
    return new VerifiedState();
  }
}

export class VerifiedState extends MedicationState {
  constructor() {
    super(
      "Verificado",
      { accent: "#3b82f6" },
      "Activity",
      "Efectividad confirmada",
      ["Completado", "Pendiente"]
    );
  }
  handle(context) {
    context.log(`[${context.medication}] Verificado — ciclo completo`);
    return new PendingState();
  }
}

export class CompletedState extends MedicationState {
  constructor() {
    super(
      "Completado",
      { accent: "#6366f1" },
      "CheckCircle2",
      "Tratamiento completado exitosamente.",
      []
    );
  }
  handle(context) {
    context.log(`[${context.medication}] Tratamiento completado`);
    if (context._onComplete) context._onComplete(context);
    return this;
  }
}

export class AdverseState extends MedicationState {
  constructor() {
    super(
      "Reaccion Adversa",
      { accent: "#ef4444" },
      "AlertTriangle",
      "Reaccion adversa detectada",
      ["Suspendido", "Pendiente"]
    );
  }
  handle(context) {
    context.log(`[${context.medication}] Reaccion adversa — Suspension del tratamiento`);
    return new SuspendedState();
  }
}

export class SuspendedState extends MedicationState {
  constructor() {
    super(
      "Suspendido",
      { accent: "#94a3b8" },
      "XCircle",
      "Tratamiento suspendido.",
      ["Pendiente"]
    );
  }
  handle(context) {
    context.log(`[${context.medication}] Suspendido — Reinicio de tratamiento`);
    return new PendingState();
  }
}

export class SkippedState extends MedicationState {
  constructor() {
    super(
      "Omitido",
      { accent: "#8b5cf6" },
      "RefreshCw",
      "Dosis omitida",
      ["Pendiente"]
    );
  }
  handle(context) {
    context.log(`[${context.medication}] Omitido — Reprogramando dosis`);
    return new PendingState();
  }
}